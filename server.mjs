import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const generatedDir = join(root, "assets", "generated");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

const labelMaps = {
  hairStyle: { bob: "soft short bob", wave: "layered wavy shoulder-length hair", long: "long flowing hair", bun: "neat bun hairstyle", cap: "casual campus cap with visible hair", tuft: "short hair with a playful cowlick" },
  hairColor: { black: "black tea brown hair", brown: "deep brown hair", ash: "ash beige hair", pink: "pink brown hair", blueblack: "blue black hair", silver: "silver gray hair" },
  highlightStyle: { none: "no hair highlights", front: "natural front hair streaks", tips: "subtle highlighted hair tips", side: "subtle highlights on both sides" },
  highlightColor: { cream: "cream gold", rose: "sakura pink", aqua: "lake blue", mint: "mint green", violet: "violet gray" },
  glasses: { none: "no glasses", round: "round glasses", square: "square glasses", thin: "thin-frame glasses" },
  earring: { none: "no earrings", stud: "small symmetrical studs", hoop: "small symmetrical hoop earrings" },
  necklace: { none: "no necklace", chain: "a delicate chain necklace", star: "a small star pendant necklace" },
  collar: { round: "round-neck campus top", v: "V-neck campus top", camisole: "camisole layered with campus outerwear", henley: "henley collar top", shirt: "shirt collar top" },
  outfitColor: { red: "maple red", blue: "lake blue", green: "grass green", gold: "apricot yellow", mono: "black and white", lavender: "lavender purple" }
};

function jsonResponse(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(body));
}

function readBody(request) {
  return new Promise((resolveBody, rejectBody) => {
    let raw = "";
    request.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 100_000) {
        request.destroy();
        rejectBody(new Error("Request body too large"));
      }
    });
    request.on("end", () => resolveBody(raw));
    request.on("error", rejectBody);
  });
}

function label(group, value) {
  return labelMaps[group]?.[value] || value || "not specified";
}

function buildAvatarPrompt({ avatar, profile }) {
  return [
    "Create one polished chibi / Chinese otome visual novel style university freshman avatar portrait.",
    "Half-body, front-facing, charming but not over-childish, clean facial features, clear eyes, natural smile, proportional neck and shoulders.",
    "Use one coherent illustration. Do not overlay accessories as stickers; draw all selected details naturally and symmetrically.",
    `Character vibe: ${profile?.personality || "curious freshman"}, ${profile?.gender || "student"}, ${profile?.zodiac || "zodiac not emphasized"}.`,
    `Hair: ${label("hairStyle", avatar.hairStyle)}, ${label("hairColor", avatar.hairColor)}, ${label("highlightStyle", avatar.highlightStyle)} in ${label("highlightColor", avatar.highlightColor)}.`,
    `Accessories: ${label("glasses", avatar.glasses)}, ${label("earring", avatar.earring)}, ${label("necklace", avatar.necklace)}.`,
    `Outfit: modern campus outfit, ${label("collar", avatar.collar)}, main color ${label("outfitColor", avatar.outfitColor)}.`,
    "Light warm plain background, suitable for a web profile card.",
    "No text, no watermark, no logo, no extra people, no photorealism, no uncanny look, no duplicated face, no asymmetrical pasted accessories."
  ].join("\n");
}

async function handleAvatarGeneration(request, response) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    jsonResponse(response, 503, {
      error: "missing_api_key",
      message: "Set OPENAI_API_KEY before starting server.mjs to enable live avatar generation."
    });
    return;
  }

  let payload;
  try {
    payload = JSON.parse(await readBody(request));
  } catch {
    jsonResponse(response, 400, { error: "bad_request", message: "Invalid JSON payload." });
    return;
  }

  const avatar = payload.avatar || {};
  const profile = payload.profile || {};
  const prompt = buildAvatarPrompt({ avatar, profile });
  const signature = createHash("sha256").update(JSON.stringify({ avatar, profile: { gender: profile.gender, zodiac: profile.zodiac, personality: profile.personality }, prompt })).digest("hex").slice(0, 24);
  const filename = `avatar-${signature}.png`;
  const filePath = join(generatedDir, filename);
  const imageUrl = `/assets/generated/${filename}`;

  try {
    await stat(filePath);
    jsonResponse(response, 200, { imageUrl, cached: true });
    return;
  } catch {
    // Not cached yet.
  }

  try {
    const apiResponse = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_IMAGE_MODEL || "gpt-image-1",
        prompt,
        size: "1024x1024",
        quality: process.env.OPENAI_IMAGE_QUALITY || "low",
        n: 1
      })
    });
    const data = await apiResponse.json();
    if (!apiResponse.ok) {
      jsonResponse(response, apiResponse.status, {
        error: "openai_error",
        message: data.error?.message || "OpenAI image generation failed."
      });
      return;
    }

    const imageBase64 = data.data?.[0]?.b64_json;
    if (!imageBase64) {
      jsonResponse(response, 502, { error: "empty_image", message: "OpenAI response did not include image data." });
      return;
    }

    await mkdir(generatedDir, { recursive: true });
    await writeFile(filePath, Buffer.from(imageBase64, "base64"));
    jsonResponse(response, 200, { imageUrl, cached: false });
  } catch (error) {
    jsonResponse(response, 500, {
      error: "generation_failed",
      message: error.message || "Avatar generation failed."
    });
  }
}

function textSchema(name, properties, required) {
  return {
    type: "json_schema",
    name,
    strict: true,
    schema: {
      type: "object",
      additionalProperties: false,
      properties,
      required
    }
  };
}

function extractOutputText(data) {
  if (typeof data.output_text === "string") return data.output_text;
  return (data.output || [])
    .flatMap((item) => item.content || [])
    .map((part) => part.text || "")
    .join("")
    .trim();
}

async function requestOpenAIJson({ prompt, schema }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    const error = new Error("Set OPENAI_API_KEY before starting server.mjs to enable live AI analysis.");
    error.status = 503;
    error.code = "missing_api_key";
    throw error;
  }

  const apiResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENAI_TEXT_MODEL || "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text: "你是《人生未定：华狮大学》的 AI Tutor。你必须根据玩家实际专业、兴趣、职业方向、数值和日志分析，不能套用固定化学/产品路线。语气温柔、具体、有现实感，不把人生简单分成成功或失败。"
            }
          ]
        },
        {
          role: "user",
          content: [{ type: "input_text", text: prompt }]
        }
      ],
      text: { format: schema }
    })
  });

  const data = await apiResponse.json().catch(() => ({}));
  if (!apiResponse.ok) {
    const error = new Error(data.error?.message || "OpenAI text generation failed.");
    error.status = apiResponse.status;
    error.code = "openai_error";
    throw error;
  }

  const output = extractOutputText(data);
  try {
    return JSON.parse(output);
  } catch {
    const error = new Error("OpenAI response was not valid JSON.");
    error.status = 502;
    error.code = "bad_ai_json";
    throw error;
  }
}

async function handleSkillAnalysis(request, response) {
  let payload;
  try {
    payload = JSON.parse(await readBody(request));
  } catch {
    jsonResponse(response, 400, { error: "bad_request", message: "Invalid JSON payload." });
    return;
  }

  try {
    const result = await requestOpenAIJson({
      prompt: [
        "请分析玩家自填技能，并返回 JSON。",
        "要求：effects 只允许包含 study/practice/social/creativity/wealth/happiness/romance/boundary/pressure，整数范围 -12 到 14。riskLevel 必须是 safe/caution/danger。",
        "危险或违法/高风险行为要明确提高压力、降低学业或财富，并给出安全边界提醒。",
        `玩家资料：${JSON.stringify(payload.profile || {})}`,
        `当前数值：${JSON.stringify(payload.stats || {})}`,
        `本阶段行动：${JSON.stringify(payload.action || {})}`,
        `技能：${payload.skill || ""}`,
        `近期客观日志：${JSON.stringify((payload.objectiveLog || []).slice(-8))}`
      ].join("\n"),
      schema: textSchema("skill_analysis", {
        note: { type: "string" },
        riskLevel: { type: "string", enum: ["safe", "caution", "danger"] },
        tags: { type: "array", items: { type: "string" }, maxItems: 4 },
        effects: {
          type: "object",
          additionalProperties: false,
          properties: {
            study: { type: "integer" },
            practice: { type: "integer" },
            social: { type: "integer" },
            creativity: { type: "integer" },
            wealth: { type: "integer" },
            happiness: { type: "integer" },
            romance: { type: "integer" },
            boundary: { type: "integer" },
            pressure: { type: "integer" }
          },
          required: ["study", "practice", "social", "creativity", "wealth", "happiness", "romance", "boundary", "pressure"]
        }
      }, ["note", "riskLevel", "tags", "effects"])
    });
    jsonResponse(response, 200, result);
  } catch (error) {
    jsonResponse(response, error.status || 500, {
      error: error.code || "analysis_failed",
      message: error.message || "AI analysis failed."
    });
  }
}

async function handleReportGeneration(request, response) {
  let payload;
  try {
    payload = JSON.parse(await readBody(request));
  } catch {
    jsonResponse(response, 400, { error: "bad_request", message: "Invalid JSON payload." });
    return;
  }

  try {
    const result = await requestOpenAIJson({
      prompt: [
        "请根据玩家四年客观日志与主观 Tutor 复盘生成毕业档案 JSON。",
        "硬性要求：只能提到玩家资料、日志和标签中真实出现过的专业/方向。比如玩家是会计金融，就不要写放弃化学，除非日志或资料真的包含化学。",
        "不要把结局写成成功/失败二分；要体现客观记录与主观复盘的对比。",
        `玩家资料：${JSON.stringify(payload.profile || {})}`,
        `最终数值：${JSON.stringify(payload.stats || {})}`,
        `路线标签：${JSON.stringify(payload.routeTags || [])}`,
        `客观日志：${JSON.stringify(payload.objectiveLog || [])}`,
        `Tutor 复盘：${JSON.stringify(payload.tutorJournal || [])}`
      ].join("\n"),
      schema: textSchema("graduation_report", {
        routeTitle: { type: "string" },
        intro: { type: "string" },
        objective: { type: "string" },
        subjective: { type: "string" },
        aiReview: { type: "string" }
      }, ["routeTitle", "intro", "objective", "subjective", "aiReview"])
    });
    jsonResponse(response, 200, result);
  } catch (error) {
    jsonResponse(response, error.status || 500, {
      error: error.code || "report_failed",
      message: error.message || "AI report generation failed."
    });
  }
}

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = decodeURIComponent(url.pathname);
  const requestedPath = pathname === "/" ? "index.html" : pathname.slice(1);
  const filePath = resolve(root, requestedPath);
  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) throw new Error("Not a file");
    response.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath)] || "application/octet-stream",
      "Cache-Control": pathname.startsWith("/assets/generated/") ? "public, max-age=31536000, immutable" : "no-cache"
    });
    createReadStream(filePath).pipe(response);
  } catch {
    const index = await readFile(join(root, "index.html"));
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(index);
  }
}

createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  if (request.method === "GET" && url.pathname === "/healthz") {
    jsonResponse(response, 200, { ok: true });
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/generate-avatar") {
    await handleAvatarGeneration(request, response);
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/analyze-skill") {
    await handleSkillAnalysis(request, response);
    return;
  }
  if (request.method === "POST" && url.pathname === "/api/generate-report") {
    await handleReportGeneration(request, response);
    return;
  }
  if (request.method === "GET" || request.method === "HEAD") {
    await serveStatic(request, response);
    return;
  }
  response.writeHead(405);
  response.end("Method Not Allowed");
}).listen(port, host, () => {
  console.log(`Huashi University prototype running at http://127.0.0.1:${port}/`);
});

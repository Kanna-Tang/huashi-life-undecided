# 《人生未定：华狮大学》部署说明

这个项目现在是一个 Node Web 服务：

- 静态页面：`index.html`、`styles.css`、`script.js`
- 本地图片资源：`assets/`
- AI 头像生成接口：`POST /api/generate-avatar`
- 健康检查：`GET /healthz`

## 本地运行

```bash
npm start
```

打开：

```text
http://127.0.0.1:4173/
```

如果要启用 AI 实时生成头像，启动前需要设置：

```bash
export OPENAI_API_KEY="你的 OpenAI API Key"
npm start
```

没有 `OPENAI_API_KEY` 时，网站仍然可以玩，但头像生成会退回默认图。

## 推荐正式部署：Render

适合现在这个 demo，因为它需要一个后端接口来保护 API Key。

1. 把整个项目上传到 GitHub。
2. 打开 Render，选择 **New +** -> **Blueprint**。
3. 连接这个 GitHub 仓库。
4. Render 会读取 `render.yaml`。
5. 在环境变量里填写：

```text
OPENAI_API_KEY=你的 OpenAI API Key
```

6. 部署成功后，Render 会给你一个公网网址，例如：

```text
https://huashi-life-undecided.onrender.com
```

这个网址就可以直接发给所有朋友试玩。

## 也可以用 Docker 部署

如果平台支持 Docker：

```bash
docker build -t huashi-life-undecided .
docker run -p 4173:4173 -e OPENAI_API_KEY="你的 OpenAI API Key" huashi-life-undecided
```

## 注意

- AI 头像生成会消耗 API 额度。
- 云平台免费实例可能会休眠，第一次打开会慢一点。
- 生成图片会缓存到 `assets/generated/`，本地会保留；部分云平台的免费实例重启后缓存可能会消失，但不影响功能。

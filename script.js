const INTERESTS = [
  "唱歌", "写作", "摄影", "跳舞", "乐队", "戏剧", "绘画", "手作",
  "视频剪辑", "播客", "游戏", "桌游", "动漫", "阅读", "电影",
  "旅行", "露营", "运动", "夜跑", "美食", "咖啡", "穿搭",
  "心理学", "公益", "辩论", "演讲", "语言学习", "数据分析",
  "AI", "科研", "化学实验", "产品设计", "内容创作", "创业",
  "投资", "校园媒体", "音乐制作", "编程"
];

const CAREER_DIRECTIONS = [
  "产品经理", "腾讯/互联网", "AI 产品", "游戏策划", "用户研究", "交互设计",
  "数据分析", "投行/券商", "咨询", "审计/财务", "创业", "市场营销",
  "品牌公关", "内容创作者", "音乐/演艺", "科研读研", "药企研发", "材料/化工",
  "教师/教育", "公务/公共服务", "心理咨询", "国际组织", "留学申请", "自由职业"
];

const PRESET_AVATARS = [
  {
    name: "短发校园款",
    src: "assets/avatar-base.png",
    match: { hairStyle: ["bob", "tuft"], hairColor: ["black", "brown"], highlightStyle: ["none"], glasses: ["none"], outfitColor: ["red", "mono"] }
  },
  {
    name: "亚麻挑染款",
    src: "assets/presets/avatar-preset-ash-pink.png",
    match: { hairStyle: ["wave", "bob"], hairColor: ["ash", "brown"], highlightColor: ["rose", "cream"], glasses: ["round"], earring: ["stud"], outfitColor: ["green", "red"] }
  },
  {
    name: "蓝黑长发款",
    src: "assets/presets/avatar-preset-blueblack.png",
    match: { hairStyle: ["long"], hairColor: ["blueblack", "silver"], highlightColor: ["aqua", "violet"], glasses: ["thin", "round"], necklace: ["star"], outfitColor: ["blue"] }
  },
  {
    name: "粉棕丸子款",
    src: "assets/presets/avatar-preset-pink-bun.png",
    match: { hairStyle: ["bun"], hairColor: ["pink", "ash"], glasses: ["none"], earring: ["hoop"], collar: ["henley", "round"], outfitColor: ["lavender", "gold"] }
  }
];

const TERMS = [
  "大一上 · 前半学期", "大一上 · 后半学期", "大一下 · 前半学期", "大一下 · 后半学期",
  "大二上 · 前半学期", "大二上 · 后半学期", "大二下 · 前半学期", "大二下 · 后半学期",
  "大三上 · 前半学期", "大三上 · 后半学期", "大三下 · 前半学期", "大三下 · 后半学期",
  "大四上 · 前半学期", "大四上 · 后半学期", "大四下 · 前半学期", "大四下 · 后半学期"
];

const FIXED_LOCATIONS = [
  { name: "孟宪承书院寝楼", shortName: "书院寝楼", x: 20, y: 68, actionId: "rest", desc: "回寝室补觉、洗衣服，顺便躲开半天消息。" },
  { name: "樱桃河图书馆", shortName: "图书馆", x: 49, y: 20, actionId: "study", desc: "刷题、查资料，或者假装自己很会规划人生。" },
  { name: "第一教学楼", shortName: "一教", x: 24, y: 31, actionId: "study", desc: "认真上课，补专业基础，顺便观察谁又坐了固定座位。" },
  { name: "实验教学中心", shortName: "实验中心", x: 52, y: 67, actionId: "lab", desc: "做实验、问师兄师姐，也可能把专业问题讲成产品问题。" },
  { name: "共青田径场", shortName: "田径场", x: 83, y: 70, actionId: "fitness", desc: "夜跑、拉伸、健身，把压力先从身体里放出来。" },
  { name: "夏雨厅食堂", shortName: "夏雨厅", x: 72, y: 28, actionId: "meal", desc: "吃饭、偶遇、听八卦。食堂永远是信息集散地。" },
  { name: "大夏活动中心", shortName: "活动中心", x: 78, y: 46, actionId: "social", desc: "社团招新、排练、开会，大学里的支线剧情高发区。" },
  { name: "东川路口袋街", shortName: "口袋街", x: 15, y: 49, actionId: "practice", desc: "咖啡店、打印店、兼职和校外项目都在这里冒头。" }
];

const REGULAR_ACTIONS = [
  { id: "study", title: "认真学习", desc: "去一教或图书馆补上专业基础。", cost: 1, effects: { study: 9, pressure: 4, happiness: -1 } },
  { id: "rest", title: "好好休息", desc: "回书院寝楼把状态拉回来。", cost: 1, effects: { energy: 1, pressure: -10, happiness: 5 } },
  { id: "social", title: "见朋友", desc: "去活动中心、食堂或河边随便聊聊。", cost: 1, effects: { social: 7, happiness: 4, pressure: -3 } },
  { id: "practice", title: "投递/实践", desc: "做项目、写简历、找校外机会。", cost: 1, effects: { practice: 8, wealth: 2, pressure: 4 } },
  { id: "lab", title: "泡实验中心", desc: "补实验、问方向，积累一点硬核经历。", cost: 1, effects: { study: 6, practice: 5, pressure: 5 } },
  { id: "fitness", title: "操场健身", desc: "夜跑或力量训练，压力会降，但会累。", cost: 1, effects: { pressure: -8, happiness: 4, social: 2, energy: -1 } },
  { id: "meal", title: "食堂补给", desc: "认真吃饭，也认真听身边的校园情报。", cost: 1, effects: { happiness: 5, pressure: -4, social: 3, wealth: -1 } },
  { id: "create", title: "练一个技能", desc: "自填技能，AI 会评估现实风险。", cost: 1, effects: { creativity: 8, happiness: 2, pressure: 2 } }
];

const STAT_LABELS = {
  study: "学业",
  practice: "实践",
  social: "社交",
  creativity: "创造",
  wealth: "财富",
  happiness: "幸福感",
  romance: "心动",
  boundary: "边界感",
  pressure: "压力"
};

const EFFECT_KEYS = Object.keys(STAT_LABELS);

const EVENT_POOL = [
  event("library-crush", "图书馆借书偶遇", "图书馆", ["阅读", "心理学", "科研", "恋爱"], "normal", { social: 5, happiness: 6, romance: 8, pressure: 2 }, "你伸手去拿同一本书，旁边的人先笑了一下，说这本好像总是在等人错过。", ["把书让给对方", "提议一起看目录", "记下对方推荐的书"]),
  event("club-supper", "社团排练后的夜宵", "社团中心", ["唱歌", "戏剧", "社团", "恋爱"], "rare", { social: 8, happiness: 8, romance: 10, pressure: 3 }, "活动结束后大家去吃夜宵，有个人坐到你旁边，认真问你今晚为什么突然安静。", ["坦白自己有点紧张", "把话题岔到活动复盘", "反问对方怎么发现的"]),
  event("coffee-date", "校外咖啡店二人桌", "校外街区", ["咖啡", "内容创作", "恋爱"], "rare", { social: 6, happiness: 7, romance: 12, wealth: -3, boundary: 4 }, "小桌子刚好只坐两个人，窗外的风把话题推得比你预想中更近。", ["聊未来计划", "聊彼此的边界", "把这次当作普通朋友见面"]),
  event("exam-cold", "期末前的冷淡期", "宿舍", ["恋爱", "学习"], "normal", { study: 5, pressure: 7, romance: -6, boundary: 5 }, "消息停在昨晚，对方也很忙。你突然意识到，关系不是只靠心动维持。", ["先专心复习，考完再聊", "发一条坦诚消息", "把不安写进复盘"]),
  event("chem-product", "AI 制药产品挑战摊", "实验楼", ["化学", "产品设计", "AI", "互联网"], "rare", { study: 5, practice: 12, creativity: 6, pressure: 8 }, "一位活动负责人正在找懂一点化学、又愿意画产品流程图的人。", ["接下挑战，做一个药物发现产品原型", "只旁听路演，记下几个关键词", "帮同学改一版展示 PPT"]),
  event("lab-mentor", "实验室边边创新摊", "实验楼", ["化学", "科研", "AI"], "normal", { study: 10, practice: 5, pressure: 6 }, "实验楼门口摆出一张临时桌牌，上面写着：招募能把实验讲给普通人听的人。", ["报名成为项目助理", "问问老师跨学科项目怎么进", "拍下海报，先回去想想"]),
  event("tencent-alumni", "腾讯校友分享会", "图书馆", ["互联网", "产品设计", "AI", "金融"], "rare", { practice: 10, social: 6, pressure: 4 }, "讲座标题有点朴素，但最后一行写着：欢迎所有想转向产品的同学。", ["留下来提问", "会后加校友联系方式", "把分享整理成一篇笔记"]),
  event("singer", "狮子山脚歌手棚", "操场", ["唱歌", "内容创作", "社团"], "rare", { creativity: 12, social: 5, pressure: 7, happiness: 8 }, "操场边多了一个临时棚，音响试麦声从树影里飘出来。", ["报名海选", "帮朋友做和声", "录一段练习视频"]),
  event("student-union", "社团中心招新摊", "社团中心", ["社团", "社交", "金融"], "normal", { social: 10, practice: 4, pressure: 5 }, "负责人把报名表压在奶茶下面，看起来已经连续讲解三个小时。", ["加入活动策划组", "只留联系方式", "帮他们拍一张宣传照"]),
  event("brand-video", "品牌短视频共创项目", "校外街区", ["内容创作", "金融", "互联网", "唱歌"], "rare", { creativity: 10, practice: 8, wealth: 5, pressure: 7 }, "校外咖啡店贴出一张临时招募：会讲故事的同学优先。", ["接下脚本任务", "负责出镜试拍", "做预算和报价"]),
  event("finance-case", "商赛夜航教室", "教学楼", ["金融", "产品设计", "社团"], "normal", { practice: 9, study: 5, pressure: 8 }, "教学楼某间教室灯还亮着，白板上全是行业规模和增长率。", ["加入案例队", "负责财务模型", "只听一次训练"]),
  event("library-night", "图书馆二楼夜谈角", "图书馆", ["科研", "旅行", "内容创作"], "normal", { study: 5, social: 5, happiness: 4, pressure: -2 }, "几个同学围在角落，聊论文、Gap Year 和一些没有标准答案的东西。", ["坐下来聊一会儿", "把他们推荐的书记下", "分享自己的迷茫"]),
  event("travel-zine", "假期旅行小报社", "校外街区", ["旅行", "内容创作", "唱歌"], "normal", { creativity: 8, happiness: 9, wealth: -3 }, "一家打印店外贴着征稿启事：用一页纸写下你的远方。", ["投稿旅行路线", "做一版排版", "采访刚回来的学长"]),
  event("game-jam", "校园游戏 Jam", "社团中心", ["游戏", "AI", "产品设计", "互联网"], "rare", { creativity: 12, practice: 10, pressure: 10 }, "公告栏突然出现 48 小时游戏 Jam，题目只有四个字：人生未定。", ["组队参赛", "做策划和关卡", "围观并写体验反馈"]),
  event("startup-roadshow", "创新创业路演台", "教学楼", ["金融", "产品设计", "互联网", "AI"], "rare", { practice: 12, social: 6, pressure: 9 }, "楼下临时搭了一个小台子，项目名一个比一个像未来。", ["上台讲自己的想法", "给项目做商业分析", "投票给最想加入的团队"]),
  event("old-building", "老楼天台入口", "宿舍", ["内容创作", "旅行", "唱歌"], "hidden", { creativity: 8, happiness: 6, pressure: -4 }, "室友说老楼上面能看到很远的灯，你突然很想确认一下。", ["去天台吹风", "写下一段歌词", "拍一张夜景"]),
  event("research-poster", "本科生科研海报墙", "实验楼", ["科研", "化学", "AI"], "normal", { study: 9, practice: 5, pressure: 5 }, "海报墙挤满了标题，其中一个方向和你的专业奇妙重合。", ["联系海报作者", "报名科研训练", "把感兴趣的方向拍下来"]),
  event("mock-interview", "食堂门口求职墙", "食堂", ["互联网", "金融", "产品设计"], "normal", { practice: 8, pressure: 6, wealth: 2 }, "午饭队伍旁边居然有人在做模拟面试，紧张得像开盲盒。", ["试一次产品面试", "改一版简历", "只听别人复盘"]),
  event("choir", "晚风合唱排练室", "教学楼", ["唱歌", "社团"], "normal", { creativity: 7, social: 6, happiness: 6 }, "走廊尽头传来和声，负责人问你要不要进来试试。", ["加入排练", "试唱主旋律", "帮忙做招新海报"]),
  event("ai-reading", "AI 论文共读角", "图书馆", ["AI", "科研", "互联网"], "normal", { study: 8, practice: 4, pressure: 5 }, "几个人把一篇看不懂的论文拆成了三份，邀请你负责最短那段。", ["加入共读", "负责做图解", "问一个很基础的问题"]),
  event("product-cafe", "产品经理咖啡桌", "校外街区", ["产品设计", "互联网"], "rare", { practice: 10, social: 5, wealth: -2 }, "咖啡桌上摊着便利贴，旁边的人说他们在做用户访谈。", ["参与访谈", "画用户旅程", "提出一个需求假设"]),
  event("volunteer-class", "支教报名小站", "社团中心", ["社团", "旅行", "内容创作"], "normal", { social: 7, happiness: 6, pressure: 3 }, "摊位很小，照片很多，每张照片里都有一块黑板。", ["报名暑期支教", "负责拍摄记录", "帮忙整理物资"]),
  event("debate-night", "辩论队试炼场", "教学楼", ["社团", "金融", "产品设计"], "normal", { social: 7, practice: 5, pressure: 6 }, "门口写着今晚辩题：稳定人生是不是一种冒险。", ["上场打一轮", "做一辩稿", "坐后排观察"]),
  event("mini-concert", "草坪快闪音乐会", "操场", ["唱歌", "社团", "内容创作"], "rare", { creativity: 10, social: 8, happiness: 10, pressure: 4 }, "草坪上突然多了几盏灯，歌声把晚自习的路截了一下。", ["临时上台", "帮忙直播", "留下来听完"]),
  event("data-club", "数据社入门夜", "图书馆", ["AI", "金融", "科研", "互联网"], "normal", { study: 6, practice: 8, pressure: 5 }, "社团负责人说今晚不卷，只教大家把表格看明白。", ["学一节数据分析", "把专业问题转成数据题", "约一个后续项目"]),
  event("city-intern", "校外实习情报站", "校外街区", ["互联网", "金融", "产品设计"], "normal", { practice: 9, wealth: 5, pressure: 8 }, "便利店旁的海报写着：短期项目，能学到东西，也会很累。", ["投递一个岗位", "问清工作内容", "帮朋友内推材料"]),
  event("chem-demo", "化学魔法公开课", "实验楼", ["化学", "内容创作", "科研"], "rare", { study: 7, creativity: 8, social: 5 }, "实验台上摆了彩色溶液，负责人想把它讲得像魔法一样好懂。", ["设计演示环节", "担任讲解员", "拍成科普视频"]),
  event("poetry-wall", "诗墙临时投递箱", "图书馆", ["内容创作", "旅行"], "normal", { creativity: 7, happiness: 5, pressure: -2 }, "投递箱旁边贴着一句话：写给没发生的那条人生。", ["投一首短诗", "读完墙上的便签", "把一句话拍给朋友"]),
  event("mentor-lunch", "导师午餐桌", "食堂", ["科研", "产品设计", "金融"], "rare", { social: 8, study: 5, pressure: -1 }, "几位老师拼了一张长桌，说欢迎来问笨问题。", ["问跨专业问题", "聊研究方向", "认真听别人提问"]),
  event("fitness-pact", "操场夜跑契约", "操场", ["旅行", "社团"], "normal", { happiness: 6, pressure: -8, social: 4 }, "有人在操场边发起夜跑打卡，规则是跑慢也算。", ["加入打卡", "陪朋友跑两圈", "坐在看台休息"]),
  event("poster-design", "文创楼快闪工坊", "社团中心", ["产品设计", "内容创作", "唱歌"], "normal", { creativity: 9, practice: 5, pressure: 4 }, "桌上放着贴纸、马克笔和一堆没来得及命名的活动。", ["设计活动海报", "做视觉志愿者", "提出一个活动名"]),
  event("scholarship", "奖学金材料急救站", "教学楼", ["科研", "金融", "社团"], "normal", { study: 6, wealth: 5, pressure: 6 }, "学长学姐在帮人改材料，空气里有打印机和焦虑的味道。", ["整理自己的材料", "帮同学校对", "问清评审标准"]),
  event("hackathon", "腾讯云黑客松报名处", "社团中心", ["AI", "游戏", "互联网", "产品设计"], "hidden", { practice: 12, creativity: 10, social: 6, pressure: 10 }, "横幅上写着 AI 游戏开发挑战赛。你突然觉得，这可能就是一个入口。", ["组队报名", "负责游戏策划", "先做一个可玩原型"]),
  event("market-day", "校园二手市集", "食堂", ["金融", "社团", "内容创作"], "normal", { wealth: 6, social: 5, creativity: 3 }, "摊位上从课本到小台灯都有，价格写得很认真。", ["摆摊试试", "帮忙拍宣传", "研究大家买什么"]),
  event("language-corner", "外语角野餐垫", "操场", ["旅行", "社团", "互联网"], "normal", { social: 7, happiness: 4, pressure: 2 }, "草地上铺了几块野餐垫，聊天从天气开始，最后绕到人生。", ["加入聊天", "练一次英文表达", "问交换项目"]),
  event("drama-prop", "戏剧社道具间", "社团中心", ["唱歌", "内容创作", "产品设计"], "normal", { creativity: 8, social: 5, pressure: 4 }, "门缝里露出一顶皇冠和一堆泡沫板，社长说缺一个靠谱的人。", ["帮忙做道具", "试一段台词", "改一版舞台流程"]),
  event("startup-fail", "失败创业复盘局", "校外街区", ["金融", "互联网", "产品设计"], "rare", { practice: 8, social: 6, pressure: -2 }, "没有聚光灯，只有几杯冷掉的咖啡和很诚实的复盘。", ["留下来听完", "问最大错误", "写一份复盘笔记"]),
  event("chem-sing", "烧杯合唱实验", "实验楼", ["化学", "唱歌", "内容创作"], "hidden", { creativity: 11, study: 5, happiness: 8 }, "有人想用玻璃器皿录一段声音实验，听起来离谱但很迷人。", ["参与录音", "设计安全流程", "剪成短视频"]),
  event("finance-art", "财报与海报工作坊", "教学楼", ["金融", "产品设计", "内容创作"], "rare", { practice: 8, creativity: 8, study: 4 }, "这场活动试图证明，财报也可以被讲得像一张好海报。", ["做一页可视化", "解释一家公司的故事", "负责排版"]),
  event("quiet-room", "安静房间预约牌", "图书馆", ["科研", "AI"], "normal", { study: 6, pressure: -7, happiness: 3 }, "角落新挂了预约牌，规则只有一条：进来之后先喘口气。", ["预约一小时", "补一篇文献", "什么也不做"]),
  event("mentor-mail", "老师邮件门诊", "教学楼", ["科研", "产品设计", "互联网"], "normal", { practice: 6, social: 4, pressure: -1 }, "学姐说很多机会不是没有，是邮件写得太像群发。", ["改一封套磁邮件", "写项目申请", "请学姐点评"]),
  event("club-conflict", "社团危机圆桌", "社团中心", ["社团", "产品设计"], "normal", { social: 8, practice: 4, pressure: 6 }, "活动临近，但分工表看起来像一场小型风暴。", ["协调分工", "承担临时负责人", "提出砍需求"]),
  event("intern-rejection", "拒信互助角", "食堂", ["互联网", "金融", "产品设计"], "normal", { practice: 5, happiness: 3, pressure: -6 }, "几个人把拒信打印出来贴在一起，竟然有点励志。", ["一起复盘", "改投递策略", "把拒信做成梗图"]),
  event("library-product", "图书馆借阅数据挑战", "图书馆", ["AI", "产品设计", "科研"], "rare", { study: 6, practice: 10, creativity: 5 }, "管理员想知道，为什么有些书永远被错过。", ["设计推荐功能", "分析借阅数据", "做用户访谈"]),
  event("city-stage", "校外小剧场开放麦", "校外街区", ["唱歌", "内容创作", "旅行"], "rare", { creativity: 10, social: 5, happiness: 7, pressure: 5 }, "小剧场门口写着：今晚每个人都可以有三分钟。", ["上台唱一首", "讲一个校园故事", "帮朋友拍视频"]),
  event("cloud-demo", "云开发体验车", "社团中心", ["AI", "互联网", "游戏"], "rare", { practice: 10, study: 4, pressure: 5 }, "一辆临时展车停在路边，屏幕上循环播放着几行看不太懂但很酷的代码。", ["做一个云端 Demo", "问部署问题", "记下比赛链接"]),
  event("roommate-talk", "宿舍深夜摊牌局", "宿舍", ["社团", "旅行", "唱歌"], "normal", { social: 8, happiness: 5, pressure: -4 }, "室友突然说：我们是不是该认真聊聊这学期到底怎么过的。", ["聊到很晚", "承认自己的焦虑", "一起订一个小目标"]),
  event("study-abroad", "交换项目说明牌", "教学楼", ["旅行", "金融", "科研"], "rare", { study: 6, practice: 5, pressure: 5, wealth: -4 }, "海报上的城市名字看起来都很远，远到像另一条人生。", ["了解申请条件", "问奖学金", "把它加入未来清单"]),
  event("public-account", "校园公众号编辑部", "图书馆", ["内容创作", "社团", "产品设计"], "normal", { creativity: 8, practice: 5, social: 4 }, "编辑部缺一篇写给新生的文章，题目还没定。", ["写一篇稿子", "做一期排版", "采访三位同学"]),
  event("math-rescue", "期中互助小教室", "教学楼", ["科研", "金融", "AI"], "normal", { study: 9, social: 3, pressure: 4 }, "黑板上写着：不会很正常，先坐下。", ["留下刷题", "教别人一题", "承认自己需要帮助"]),
  event("food-review", "食堂新品评审团", "食堂", ["内容创作", "金融", "社团"], "normal", { happiness: 6, social: 5, creativity: 3 }, "阿姨说这不是试吃，这是严肃的用户调研。", ["认真打分", "写一份反馈", "拍成探店视频"]),
  event("ai-ethics", "AI 伦理圆桌", "图书馆", ["AI", "科研", "产品设计"], "normal", { study: 7, social: 5, pressure: 3 }, "讨论从大模型开始，最后落到每个人会不会被替代。", ["提出自己的担心", "做会议记录", "问产品责任边界"]),
  event("grad-shadow", "毕业生影子计划", "校外街区", ["互联网", "金融", "科研"], "rare", { practice: 10, social: 6, pressure: 5 }, "你可以跟着一位毕业生过一天，看看未来是不是真的长那样。", ["选择产品经理路线", "选择研究员路线", "选择咨询路线"]),
  event("lost-and-found", "失物招领故事柜", "宿舍", ["内容创作", "社团"], "normal", { social: 4, creativity: 5, happiness: 3 }, "柜子里除了校园卡，还有没人认领的手写便签。", ["帮忙整理", "写下物品背后的故事", "认领一段巧合"]),
  event("major-switch", "转专业经验茶话会", "教学楼", ["产品设计", "AI", "科研", "互联网"], "rare", { practice: 7, social: 6, pressure: -2 }, "来的人都很小声，但每个人的问题都很重。", ["问清流程", "听失败经验", "写下自己的理由"]),
  event("capstone", "毕业作品预告墙", "实验楼", ["科研", "产品设计", "内容创作", "AI"], "hidden", { practice: 12, creativity: 8, pressure: 8 }, "墙上贴着往届毕业作品，其中一个像是在向你招手。", ["定一个跨界题目", "找指导老师", "组建小队"]),
  event("ordinary-day", "普通日子保存站", "操场", ["旅行", "内容创作"], "normal", { happiness: 8, pressure: -5, creativity: 3 }, "没有比赛，没有招募，只有一张长椅和刚好的风。", ["坐十分钟", "给未来的自己留言", "把今天记下来"])
];

function event(id, title, location, tags, rarity, effects, description, choices) {
  return { id, title, location, tags, rarity, effects, description, choices };
}

const state = {
  profile: null,
  termIndex: 0,
  stats: {},
  energy: 5,
  spawnedEvents: [],
  handledThisTerm: new Set(),
  regularActionsUsed: [],
  crisisFlags: 0,
  relationships: [],
  objectiveLog: [],
  tutorJournal: [],
  routeTags: []
};

let currentAvatarImage = "assets/avatar-base.png";
let avatarGenerationTimer = null;
let avatarGenerationRequest = 0;
let lastAvatarSignature = "";
let remoteAvatarDisabledReason = "";

const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const profileForm = document.getElementById("profile-form");
const interestGrid = document.getElementById("interest-grid");
const careerGrid = document.getElementById("career-grid");
const customInterest = document.getElementById("custom-interest");
const addInterest = document.getElementById("add-interest");
const customCareer = document.getElementById("custom-career");
const addCareer = document.getElementById("add-career");
const avatarPreview = document.getElementById("avatar-preview");
const avatarHairStyle = document.getElementById("avatar-hair-style");
const avatarHairColor = document.getElementById("avatar-hair-color");
const avatarHighlightStyle = document.getElementById("avatar-highlight-style");
const avatarHighlightColor = document.getElementById("avatar-highlight-color");
const avatarGlasses = document.getElementById("avatar-glasses");
const avatarEarring = document.getElementById("avatar-earring");
const avatarNecklace = document.getElementById("avatar-necklace");
const avatarCollar = document.getElementById("avatar-collar");
const avatarOutfitColor = document.getElementById("avatar-outfit-color");
const avatarSummary = document.getElementById("avatar-summary");
const avatarBaseImage = document.getElementById("avatar-base-image");
const generateAvatarButton = document.getElementById("generate-avatar-button");
const avatarAiStatus = document.getElementById("avatar-ai-status");
const goalInput = document.getElementById("goal-input");
const goalCounter = document.getElementById("goal-counter");
const fixedLocations = document.getElementById("fixed-locations");
const eventLayer = document.getElementById("event-layer");
const termTitle = document.getElementById("term-title");
const profileSummary = document.getElementById("profile-summary");
const profileAvatarImage = document.getElementById("profile-avatar-image");
const profileAvatarStatus = document.getElementById("profile-avatar-status");
const regenerateProfileAvatar = document.getElementById("regenerate-profile-avatar");
const statsList = document.getElementById("stats-list");
const regularActions = document.getElementById("regular-actions");
const logList = document.getElementById("log-list");
const spawnSummary = document.getElementById("spawn-summary");
const advanceButton = document.getElementById("advance-button");
const tutorButton = document.getElementById("tutor-button");
const restartButton = document.getElementById("restart-button");
const eventModal = document.getElementById("event-modal");
const tutorModal = document.getElementById("tutor-modal");
const reportModal = document.getElementById("report-modal");

function init() {
  renderInterestChips();
  renderCareerChips();
  renderFixedLocations();
  profileForm.addEventListener("submit", startGame);
  addInterest.addEventListener("click", () => addCustomTag(customInterest, "interests", interestGrid));
  addCareer.addEventListener("click", () => addCustomTag(customCareer, "careers", careerGrid));
  [
    avatarHairStyle,
    avatarHairColor,
    avatarHighlightStyle,
    avatarHighlightColor,
    avatarGlasses,
    avatarEarring,
    avatarNecklace,
    avatarCollar,
    avatarOutfitColor
  ].forEach((control) => {
    control.addEventListener("change", () => {
      updateAvatarPreview();
      scheduleAvatarGeneration();
    });
  });
  generateAvatarButton.addEventListener("click", () => requestAvatarGeneration({ force: true, source: "setup" }));
  regenerateProfileAvatar.addEventListener("click", () => requestAvatarGeneration({ force: true, source: "profile" }));
  goalInput.addEventListener("input", updateGoalCounter);
  advanceButton.addEventListener("click", advanceTerm);
  tutorButton.addEventListener("click", openTutor);
  restartButton.addEventListener("click", () => window.location.reload());
  updateAvatarPreview();
  updateGoalCounter();
}

function renderInterestChips() {
  interestGrid.innerHTML = INTERESTS.map((interest) => `
    <label class="chip">
      <input type="checkbox" name="interests" value="${interest}" ${["AI", "科研", "化学实验", "产品设计"].includes(interest) ? "checked" : ""} />
      ${interest}
    </label>
  `).join("");
}

function renderCareerChips() {
  careerGrid.innerHTML = CAREER_DIRECTIONS.map((career) => `
    <label class="chip">
      <input type="checkbox" name="careers" value="${career}" ${["产品经理", "腾讯/互联网", "AI 产品"].includes(career) ? "checked" : ""} />
      ${career}
    </label>
  `).join("");
}

function addCustomTag(input, name, container) {
  const value = input.value.trim();
  if (!value) return;
  const exists = [...container.querySelectorAll("input")].some((item) => item.value === value);
  if (exists) {
    input.value = "";
    return;
  }
  container.insertAdjacentHTML("beforeend", `
    <label class="chip custom-chip">
      <input type="checkbox" name="${name}" value="${escapeHtml(value)}" checked />
      ${escapeHtml(value)}
    </label>
  `);
  input.value = "";
}

function updateAvatarPreview() {
  const value = (control, fallback) => control.value || fallback;
  const selectedText = (control, fallback) => {
    if (!control.value) return fallback;
    return control.options[control.selectedIndex]?.textContent || fallback;
  };
  avatarPreview.className = [
    "avatar-preview",
    `avatar-hair-${value(avatarHairStyle, "bob")}`,
    `avatar-hair-color-${value(avatarHairColor, "black")}`,
    `avatar-highlight-${value(avatarHighlightStyle, "none")}`,
    `avatar-highlight-color-${value(avatarHighlightColor, "cream")}`,
    `avatar-glasses-${value(avatarGlasses, "none")}`,
    `avatar-earring-${value(avatarEarring, "none")}`,
    `avatar-necklace-${value(avatarNecklace, "none")}`,
    `avatar-collar-${value(avatarCollar, "round")}`,
    `avatar-outfit-color-${value(avatarOutfitColor, "red")}`
  ].join(" ");
  avatarSummary.textContent = [
    selectedText(avatarHairStyle, "发型待选"),
    selectedText(avatarHairColor, "发色待选"),
    selectedText(avatarGlasses, "眼镜待选"),
    selectedText(avatarCollar, "领口待选")
  ].join(" · ");
}

function selectedAvatarConfig() {
  return {
    hairStyle: avatarHairStyle.value,
    hairColor: avatarHairColor.value,
    highlightStyle: avatarHighlightStyle.value,
    highlightColor: avatarHighlightColor.value,
    glasses: avatarGlasses.value,
    earring: avatarEarring.value,
    necklace: avatarNecklace.value,
    collar: avatarCollar.value,
    outfitColor: avatarOutfitColor.value
  };
}

function partialProfileFromForm() {
  return {
    name: profileForm.elements.name?.value || "新生",
    major: profileForm.elements.major?.value || "未定专业",
    gender: profileForm.elements.gender?.value || "",
    zodiac: profileForm.elements.zodiac?.value || "",
    personality: profileForm.elements.personality?.value || "",
    goal: goalInput.value || ""
  };
}

function avatarConfigComplete(config) {
  return Object.values(config).every(Boolean);
}

function scheduleAvatarGeneration() {
  const config = selectedAvatarConfig();
  if (!avatarConfigComplete(config)) {
    setAvatarStatus("选择完整外观后可生成角色图");
    return;
  }
  clearTimeout(avatarGenerationTimer);
  setAvatarStatus("外观已更新，准备生成新的 Q 版形象...");
  avatarGenerationTimer = setTimeout(() => requestAvatarGeneration({ source: "setup" }), 900);
}

async function requestAvatarGeneration({ force = false, source = "setup" } = {}) {
  if (location.protocol === "file:") {
    setAvatarStatus("当前是直接打开 HTML 文件，AI 生成需要从 http://127.0.0.1:4173/ 进入。");
    return;
  }
  const avatar = source === "profile" && state.profile ? state.profile.avatar : selectedAvatarConfig();
  if (!avatarConfigComplete(avatar)) {
    setAvatarStatus("还缺少外观选项，先选完整再生成");
    return;
  }
  if (remoteAvatarDisabledReason) {
    useFallbackAvatar(avatar, remoteAvatarDisabledReason);
    return;
  }
  const profile = state.profile || partialProfileFromForm();
  const signature = JSON.stringify({ avatar, profile: { gender: profile.gender, personality: profile.personality, zodiac: profile.zodiac } });
  if (!force && signature === lastAvatarSignature) return;
  lastAvatarSignature = signature;

  const requestId = ++avatarGenerationRequest;
  setAvatarBusy(true, "AI 正在生成新的 Q 版形象...");
  try {
    const response = await fetch("/api/generate-avatar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ avatar, profile })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data.error === "missing_api_key"
        ? "未配置 OPENAI_API_KEY，已保留本地默认图。"
        : (data.message || "AI 生成暂时失败，已保留当前形象。");
      throw Object.assign(new Error(message), { remoteFailed: true });
    }
    if (requestId !== avatarGenerationRequest) return;
    if (data.imageUrl) {
      setAvatarImage(data.imageUrl);
      setAvatarStatus(data.cached ? "已使用缓存形象，选择变化后会重新生成。" : "AI 形象已生成，并同步到档案。");
    }
  } catch (error) {
    if (requestId !== avatarGenerationRequest) return;
    const message = error.message === "Failed to fetch"
      ? "没有连到头像生成服务，请从 http://127.0.0.1:4173/ 打开网站。"
      : (error.message || "AI 生成暂时不可用，已保留当前形象。");
    if (error.remoteFailed || /Billing|limit|quota|API Key|OPENAI_API_KEY|生成暂时失败/i.test(message)) {
      remoteAvatarDisabledReason = "AI 额度或接口暂时不可用";
      useFallbackAvatar(avatar, remoteAvatarDisabledReason);
    } else {
      setAvatarStatus(message);
    }
  } finally {
    if (requestId === avatarGenerationRequest) setAvatarBusy(false);
  }
}

function pickFallbackAvatar(avatar) {
  const scorePreset = (preset) => Object.entries(preset.match).reduce((score, [key, values]) => (
    score + (values.includes(avatar[key]) ? 1 : 0)
  ), 0);
  return PRESET_AVATARS
    .map((preset) => ({ ...preset, score: scorePreset(preset) }))
    .sort((a, b) => b.score - a.score)[0] || PRESET_AVATARS[0];
}

function useFallbackAvatar(avatar, reason) {
  const preset = pickFallbackAvatar(avatar);
  setAvatarImage(preset.src);
  setAvatarStatus(`${reason}，已切换为本地预设「${preset.name}」。`);
}

function setAvatarImage(src) {
  currentAvatarImage = src;
  avatarBaseImage.src = src;
  profileAvatarImage.src = src;
  if (state.profile) state.profile.avatarImage = src;
}

function setAvatarStatus(message) {
  avatarAiStatus.textContent = message;
  profileAvatarStatus.textContent = message;
}

function setAvatarBusy(isBusy, message = "") {
  generateAvatarButton.disabled = isBusy;
  regenerateProfileAvatar.disabled = isBusy;
  if (message) setAvatarStatus(message);
}

function updateGoalCounter() {
  goalCounter.textContent = `${goalInput.value.length} / 150`;
}

function renderFixedLocations() {
  fixedLocations.innerHTML = FIXED_LOCATIONS.map((loc) => `
    <button class="fixed-location location-${loc.actionId}" type="button" data-action="${loc.actionId}" style="left:${loc.x}%;top:${loc.y}%" ${regularActionDisabled(loc.actionId) ? "disabled" : ""} aria-label="${loc.name}：${loc.desc}">
      <span>${loc.shortName || loc.name}</span>
      <small>${fixedLocationActionLabel(loc.actionId)}</small>
    </button>
  `).join("");
  fixedLocations.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => applyRegularAction(button.dataset.action, { source: "map" }));
  });
}

function startGame(event) {
  event.preventDefault();
  const form = new FormData(profileForm);
  const interests = form.getAll("interests");
  const careers = form.getAll("careers");
  state.profile = {
    name: form.get("name") || "新生",
    major: form.get("major") || "未定专业",
    personality: form.get("personality"),
    gender: form.get("gender"),
    zodiac: form.get("zodiac"),
    interests,
    careers,
    avatar: {
      hairStyle: form.get("avatarHairStyle"),
      hairColor: form.get("avatarHairColor"),
      highlightStyle: form.get("avatarHighlightStyle"),
      highlightColor: form.get("avatarHighlightColor"),
      glasses: form.get("avatarGlasses"),
      earring: form.get("avatarEarring"),
      necklace: form.get("avatarNecklace"),
      collar: form.get("avatarCollar"),
      outfitColor: form.get("avatarOutfitColor")
    },
    avatarImage: currentAvatarImage,
    goal: form.get("goal") || "想看看自己能走到哪里"
  };
  state.termIndex = 0;
  state.stats = { study: 46, practice: 36, social: 38, creativity: 40, wealth: 28, happiness: 54, romance: 0, boundary: 50, pressure: 26 };
  state.energy = 5;
  state.regularActionsUsed = [];
  state.crisisFlags = 0;
  state.relationships = [];
  state.objectiveLog = [`入学华狮大学，主修${state.profile.major}，带着“${state.profile.goal}”开始探索。`];
  state.tutorJournal = [];
  state.routeTags = [];
  setupScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  spawnEvents();
  render();
  if (currentAvatarImage === "assets/avatar-base.png") {
    requestAvatarGeneration({ force: true, source: "profile" });
  }
}

function render() {
  termTitle.textContent = TERMS[state.termIndex] || "毕业季";
  profileAvatarImage.src = state.profile.avatarImage || currentAvatarImage;
  profileSummary.innerHTML = `
    <div><strong>${state.profile.name}</strong> · ${state.profile.major}</div>
    <div>${state.profile.gender} · ${state.profile.personality} · ${state.profile.zodiac}</div>
    <div>兴趣：${state.profile.interests.join(" / ") || "暂未选择"}</div>
    <div>方向：${state.profile.careers.join(" / ") || "暂未选择"}</div>
    <div>目标：${state.profile.goal}</div>
  `;
  renderStats();
  renderFixedLocations();
  renderActions();
  renderEvents();
  renderLog();
  const activeCount = state.spawnedEvents.filter((item) => !state.handledThisTerm.has(item.instanceId)).length;
  const slots = Math.max(0, 2 - state.regularActionsUsed.length);
  spawnSummary.textContent = `本阶段地图长出了 ${activeCount} 个临时活动建筑 · 常规行动还可选 ${slots} 项`;
  advanceButton.disabled = state.regularActionsUsed.length < 1 && state.termIndex < TERMS.length;
}

function renderStats() {
  const labels = {
    energy: "精力",
    pressure: "压力",
    study: "学业",
    practice: "实践",
    social: "社交",
    creativity: "创造",
    wealth: "财富",
    happiness: "幸福感",
    romance: "心动",
    boundary: "边界感"
  };
  const rows = [{ key: "energy", value: state.energy * 20 }, ...Object.entries(state.stats).map(([key, value]) => ({ key, value }))];
  statsList.innerHTML = rows.map(({ key, value }) => `
    <div class="stat-row">
      <div class="stat-head"><span>${labels[key]}</span><span>${Math.round(value)}</span></div>
      <div class="bar ${key === "pressure" ? "pressure" : ""}"><span style="width:${clamp(value, 0, 100)}%"></span></div>
    </div>
  `).join("");
}

function renderActions() {
  regularActions.innerHTML = REGULAR_ACTIONS.map((action) => `
    <button class="action-btn" type="button" data-action="${action.id}" ${regularActionDisabled(action.id) ? "disabled" : ""}>
      <strong>${action.title}</strong>
      <span>${action.desc} 消耗 ${action.cost} 精力 · 本阶段最多 2 项</span>
    </button>
  `).join("");
  regularActions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => applyRegularAction(button.dataset.action));
  });
}

function regularActionDisabled(actionId) {
  const action = REGULAR_ACTIONS.find((item) => item.id === actionId);
  return !action || state.regularActionsUsed.length >= 2 || state.regularActionsUsed.includes(action.id) || state.energy < action.cost;
}

function renderEvents() {
  eventLayer.innerHTML = state.spawnedEvents.map((item) => {
    const handled = state.handledThisTerm.has(item.instanceId);
    const point = positionForLocation(item.location, item.instanceId);
    const visual = eventVisual(item);
    return `
      <div class="event-building rarity-${item.rarity} visual-${visual}" style="left:${point.x}%;top:${point.y}%;${handled ? "opacity:.42;filter:grayscale(.7)" : ""}">
        <button class="event-marker" type="button" data-event="${item.instanceId}" ${handled || state.energy <= 0 ? "disabled" : ""} aria-label="进入${item.title}">
          <span class="event-visual" aria-hidden="true">
            <span class="event-roof"></span>
            <span class="event-base"></span>
            <span class="event-sign"></span>
          </span>
          <span class="event-name">${item.title}</span>
        </button>
        <div class="event-tooltip">
          <strong>${item.location} · ${rarityLabel(item.rarity)}</strong>
          <p>${item.description}</p>
        </div>
      </div>
    `;
  }).join("");
  eventLayer.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => openEvent(button.dataset.event));
  });
}

function fixedLocationActionLabel(actionId) {
  const action = REGULAR_ACTIONS.find((item) => item.id === actionId);
  return action ? action.title : "进入";
}

function eventVisual(item) {
  if (/偶遇|夜宵|二人桌|冷淡期/.test(item.title)) return "date";
  if (/歌手|音乐|合唱|开放麦|舞台|小剧场/.test(item.title)) return "stage";
  if (/招聘|求职|实习|分享会|说明牌|校友/.test(item.title)) return "booth";
  if (/云开发|体验车/.test(item.title)) return "truck";
  if (/墙|海报|投递箱|预约牌|公告|报名处/.test(item.title)) return "board";
  if (/市集|摊|工坊|招新|路演|挑战/.test(item.title)) return "stall";
  if (/天台|老楼|房间|道具间/.test(item.title)) return "room";
  return "stall";
}

function renderLog() {
  const recent = state.objectiveLog.slice(-6).reverse();
  logList.innerHTML = recent.map((item) => `<div class="log-entry">${item}</div>`).join("");
}

function applyRegularAction(actionId, options = {}) {
  const action = REGULAR_ACTIONS.find((item) => item.id === actionId);
  if (!action || state.regularActionsUsed.length >= 2 || state.regularActionsUsed.includes(action.id) || state.energy < action.cost) return;
  if (action.id === "create") {
    openSkillModal(action);
    return;
  }
  state.energy -= action.cost;
  applyEffects(action.effects);
  state.regularActionsUsed.push(action.id);
  const location = options.source === "map" ? FIXED_LOCATIONS.find((loc) => loc.actionId === action.id) : null;
  state.objectiveLog.push(`${TERMS[state.termIndex]}：${location ? `在「${location.name}」` : ""}选择常规行动「${action.title}」。`);
  render();
}

function openSkillModal(action) {
  tutorModal.innerHTML = `
    <form method="dialog" class="modal-body" id="skill-form">
      <div class="modal-kicker">自定义技能</div>
      <h2>这阶段想练什么？</h2>
      <p>它可以很正经，也可以很生活。AI 会结合你的专业、方向、压力和最近日志分析现实影响；接口不可用时会使用本地动态判断。</p>
      <label>
        技能名称
        <input name="skill" maxlength="18" placeholder="比如：做饭、蹦迪、剪视频、调酒" />
      </label>
      <div class="ai-inline-status" id="skill-ai-status">等待输入技能</div>
      <div class="modal-actions">
        <button class="ghost-btn" value="cancel">先不练</button>
        <button class="primary-btn" type="submit" id="skill-submit">确认练习</button>
      </div>
    </form>
  `;
  tutorModal.showModal();
  tutorModal.querySelector("#skill-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const skill = (form.get("skill") || "未命名技能").toString().trim().slice(0, 18) || "未命名技能";
    const submit = tutorModal.querySelector("#skill-submit");
    const status = tutorModal.querySelector("#skill-ai-status");
    submit.disabled = true;
    status.textContent = "AI Tutor 正在分析这个技能对你当前路线的影响...";
    const assessment = await analyzeSkill(skill, action);
    state.energy -= action.cost;
    applyEffects(combineEffects(action.effects, assessment.effects));
    state.regularActionsUsed.push(action.id);
    if (!state.profile.interests.includes(skill)) state.profile.interests.push(skill);
    (assessment.tags || []).forEach((tag) => {
      if (tag && !state.routeTags.includes(tag)) state.routeTags.push(tag);
    });
    if (assessment.riskLevel === "danger" || assessment.risky) {
      state.crisisFlags += 1;
      if (!state.routeTags.includes("风险选择")) state.routeTags.push("风险选择");
    }
    state.objectiveLog.push(`${TERMS[state.termIndex]}：练习技能「${skill}」。${assessment.note} 影响：${effectSummary(assessment.effects)}。`);
    tutorModal.close();
    render();
  });
}

async function analyzeSkill(skill, action) {
  const local = localSkillAssessment(skill, action);
  if (location.protocol === "file:") return local;
  try {
    const response = await fetch("/api/analyze-skill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        skill,
        action,
        profile: state.profile,
        stats: state.stats,
        objectiveLog: state.objectiveLog
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "AI analysis unavailable");
    return normalizeSkillAssessment(data, local);
  } catch {
    return local;
  }
}

function normalizeSkillAssessment(data, fallback) {
  const riskLevel = ["safe", "caution", "danger"].includes(data.riskLevel) ? data.riskLevel : fallback.riskLevel;
  return {
    note: (data.note || fallback.note).slice(0, 140),
    riskLevel,
    risky: riskLevel === "danger",
    tags: Array.isArray(data.tags) ? data.tags.slice(0, 4) : fallback.tags,
    effects: normalizeEffects(data.effects, fallback.effects)
  };
}

function normalizeEffects(effects, fallback = {}) {
  const normalized = {};
  EFFECT_KEYS.forEach((key) => {
    const value = Number(effects?.[key]);
    if (Number.isFinite(value) && value !== 0) normalized[key] = clamp(Math.round(value), -12, 14);
  });
  return Object.keys(normalized).length ? normalized : fallback;
}

function localSkillAssessment(skill, action) {
  const text = `${skill} ${state.profile.major} ${state.profile.goal} ${state.profile.interests.join(" ")} ${state.profile.careers.join(" ")}`;
  const isDanger = /赌博|飙车|打架|网贷|借贷|危险|违法|毒|药物滥用|酒驾/.test(text);
  const isCaution = /逃课|熬夜|通宵|蹦迪|酒吧|喝酒|夜店|旷课|摆烂/.test(text);
  const isAcademic = /编程|数据|英语|语言|阅读|写作|论文|建模|会计|金融|财报|审计|投资|科研|实验|化学|数学/.test(text);
  const isCreative = /唱歌|跳舞|摄影|剪辑|视频|画画|设计|穿搭|播客|音乐|写歌|做饭|烘焙/.test(text);
  const isSocial = /演讲|辩论|社交|主持|采访|谈判|恋爱|沟通|社团/.test(text);
  const isCareer = /产品|互联网|腾讯|实习|求职|简历|商业|创业|用户|运营|市场/.test(text);
  const tags = [];
  let effects = {};
  let note = "";
  let riskLevel = "safe";

  if (isDanger) {
    riskLevel = "danger";
    tags.push("风险选择");
    effects = combineEffects(effects, { pressure: 12, study: -8, wealth: -6, happiness: -2, boundary: -4 });
    note = `AI 现实评估：${skill} 对当前路线不是普通兴趣，而是可能带来安全、金钱或处分风险的选择。系统会记录风险，同时建议你把需求转译成更安全的替代行动。`;
  } else if (isCaution) {
    riskLevel = "caution";
    tags.push("边界练习");
    effects = combineEffects(effects, { pressure: 7, study: -4, happiness: 3, social: 2, boundary: -2 });
    note = `AI 现实评估：${skill} 可能带来短暂兴奋和社交连接，但会消耗作息、学业和安全边界。它不是不能出现，而是需要频率、同伴和回寝时间。`;
  } else {
    if (isAcademic) {
      tags.push(/会计|金融|财报|审计|投资/.test(text) ? "金融" : /化学|实验|科研/.test(text) ? "科研" : "学习");
      effects = combineEffects(effects, { study: 6, practice: 3, pressure: 2 });
    }
    if (isCreative) {
      tags.push("内容创作");
      effects = combineEffects(effects, { creativity: 6, happiness: 4, pressure: -1 });
    }
    if (isSocial) {
      tags.push("社交");
      effects = combineEffects(effects, { social: 6, boundary: 2, pressure: -1 });
    }
    if (isCareer) {
      tags.push("实践");
      effects = combineEffects(effects, { practice: 7, social: 2, pressure: 3 });
    }
    if (!tags.length) {
      tags.push("个人兴趣");
      effects = combineEffects(effects, { happiness: 3, creativity: 2, pressure: 1 });
    }
    const majorHook = routePhraseForMajor(state.profile.major);
    const directionHook = strongestDirection().label;
    note = `AI 现实评估：${skill} 会被记录成你的个人路线线索。结合${majorHook}和${directionHook}，它更像是在给未来地图增加一个小入口，而不是单纯加数值。`;
  }

  return {
    risky: riskLevel === "danger",
    riskLevel,
    tags: [...new Set(tags)].slice(0, 4),
    effects,
    note
  };
}

function spawnEvents() {
  state.regularActionsUsed = [];
  state.handledThisTerm = new Set();
  state.energy = clamp(5 - Math.floor(state.stats.pressure / 38), 2, 5);
  const scored = EVENT_POOL
    .filter((item) => !recentlyUsed(item.id))
    .map((item) => ({ ...item, score: scoreEvent(item) + Math.random() * 8 }))
    .sort((a, b) => b.score - a.score);
  const count = state.termIndex < 2 ? 2 : (Math.random() > .45 ? 2 : 1);
  state.spawnedEvents = scored.slice(0, count).map((item, index) => ({
    ...personalizeEvent(item),
    instanceId: `${item.id}-${state.termIndex}-${index}`
  }));
}

function scoreEvent(item) {
  const text = `${state.profile.major} ${state.profile.goal} ${state.profile.personality} ${state.profile.careers.join(" ")}`;
  let score = 0;
  item.tags.forEach((tag) => {
    if (state.profile.interests.includes(tag)) score += 26;
    if (state.profile.careers.includes(tag)) score += 26;
    if (state.profile.careers.some((career) => career.includes(tag) || tag.includes(career))) score += 18;
    if (state.profile.interests.some((interest) => interest.includes(tag) || tag.includes(interest))) score += 12;
    if (text.includes(tag)) score += 22;
    if (tag === "化学" && /化|药|实验/.test(text)) score += 24;
    if (tag === "产品设计" && /产品|设计|经理|腾讯/.test(text)) score += 26;
    if (tag === "互联网" && /腾讯|大厂|互联网/.test(text)) score += 20;
  });
  state.routeTags.forEach((tag) => {
    if (item.tags.includes(tag)) score += 9;
  });
  if (item.rarity === "hidden") score -= 8;
  if (item.rarity === "rare") score += 3;
  if (state.stats.pressure > 65 && item.effects.pressure && item.effects.pressure > 7) score -= 18;
  if (state.stats.happiness < 34 && item.effects.happiness && item.effects.happiness > 4) score += 8;
  if (item.tags.includes("恋爱") && state.stats.pressure < 72) score += 6;
  return score;
}

function personalizeEvent(item) {
  const major = state.profile.major;
  const goal = state.profile.goal;
  let description = item.description;
  if (item.tags.includes("恋爱")) {
    description = `${item.description} 你的${state.profile.zodiac}式直觉让你先观察了一秒：这是普通社交，还是一条关系支线的开头？`;
  }
  if (item.id === "chem-product" && /化|药|实验/.test(major)) {
    description = `负责人看了你的专业，又听到你说“${goal}”，眼睛亮了一下：我们正缺一个能把化学问题讲成产品需求的人。`;
  }
  if (item.id === "singer" && state.profile.interests.includes("唱歌")) {
    description = `你只是路过操场，却听见试麦声刚好卡在你熟悉的调上。海报像是知道你一直没敢报名。`;
  }
  if (item.id === "hackathon") {
    description = `横幅被风吹得晃了一下：AI 游戏开发挑战赛。你突然觉得，大学地图可能真的会刷新隐藏路线。`;
  }
  return { ...item, description };
}

function openEvent(instanceId) {
  const item = state.spawnedEvents.find((eventItem) => eventItem.instanceId === instanceId);
  if (!item) return;
  const npc = eventNpc(item);
  eventModal.innerHTML = `
    <form method="dialog" class="modal-body">
      <div class="modal-kicker">${item.location} · ${rarityLabel(item.rarity)}</div>
      <h2>${item.title}</h2>
      <p>${item.description}</p>
      <div class="dialogue">${npc.role}：${npc.line}</div>
      <div class="choice-grid">
        ${item.choices.map((choice, index) => {
          const effects = choiceEffects(item, index);
          return `
          <button class="choice-btn" type="button" data-choice="${index}">
            <strong>${choice}</strong>
            <span>消耗 1 精力 · ${effectSummary(effects)}</span>
          </button>
        `}).join("")}
      </div>
      <div class="modal-actions">
        <button class="ghost-btn" value="cancel">先离开</button>
      </div>
    </form>
  `;
  eventModal.showModal();
  eventModal.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => chooseEvent(item, Number(button.dataset.choice)));
  });
}

function chooseEvent(item, choiceIndex) {
  if (state.energy <= 0) return;
  const effects = choiceEffects(item, choiceIndex);
  state.energy -= 1;
  applyEffects(effects);
  item.tags.forEach((tag) => {
    if (!state.routeTags.includes(tag)) state.routeTags.push(tag);
  });
  state.handledThisTerm.add(item.instanceId);
  const choice = item.choices[choiceIndex];
  state.objectiveLog.push(`${TERMS[state.termIndex]}：在「${item.title}」选择了「${choice}」，${effectSummary(effects)}。`);
  eventModal.close();
  render();
}

function choiceEffects(item, index) {
  const variants = [
    { pressure: 3, practice: 3, social: -1 },
    { social: 4, happiness: 2, pressure: -1, practice: -2 },
    { creativity: 4, study: 2, pressure: -2, wealth: 1, practice: -1 }
  ];
  const effects = combineEffects(item.effects, variants[index] || {});
  if (item.tags.includes("恋爱")) {
    return combineEffects(effects, index === 0 ? { romance: 3, boundary: -1 } : index === 1 ? { boundary: 4, romance: 1 } : { happiness: 2, romance: -1 });
  }
  if (item.tags.includes("科研") || item.tags.includes("化学")) {
    return combineEffects(effects, index === 0 ? { study: 3, pressure: 2 } : index === 1 ? { social: 3, pressure: -1 } : { creativity: 3, practice: 2 });
  }
  if (item.tags.includes("唱歌") || item.tags.includes("内容创作")) {
    return combineEffects(effects, index === 0 ? { creativity: 3, pressure: 2 } : index === 1 ? { social: 3, happiness: 2 } : { practice: 2, wealth: 1 });
  }
  if (item.tags.includes("互联网") || item.tags.includes("产品设计")) {
    return combineEffects(effects, index === 0 ? { practice: 4, pressure: 2 } : index === 1 ? { social: 4 } : { study: 2, creativity: 2 });
  }
  return effects;
}

function eventNpc(item) {
  const personality = state.profile?.personality || "";
  const pressure = state.stats.pressure || 0;
  if (item.tags.includes("恋爱")) {
    return {
      role: "同班同学",
      line: pressure > 60
        ? "你今天看起来像把脑子开了太多标签页。要不要先别急着定义关系，先把话说清楚？"
        : "你每次说“随便看看”的时候，眼睛都比嘴诚实一点。"
    };
  }
  if (item.tags.includes("科研") || item.tags.includes("化学")) {
    return {
      role: "实验室学姐",
      line: /ENTP|ENFP|ESTP/.test(personality)
        ? "你很会提出离谱问题，这在实验室不一定是坏事，前提是你愿意把它写进记录本。"
        : "别怕问基础问题，真正危险的是装懂然后把试剂瓶拿反。"
    };
  }
  if (item.tags.includes("互联网") || item.tags.includes("产品设计")) {
    return {
      role: "产品学长",
      line: "别一上来就说改变世界，先告诉我：谁会在今晚十二点还需要这个功能？"
    };
  }
  if (item.tags.includes("唱歌") || item.tags.includes("内容创作")) {
    return {
      role: "社团学姐",
      line: "你可以不上台，但别骗自己说只是路过。你的脚已经在节拍上了。"
    };
  }
  if (item.location === "食堂") {
    return {
      role: "拼桌同学",
      line: "这件事听起来像菜单上的隐藏款：不一定适合所有人，但你不试就永远不知道。"
    };
  }
  return {
    role: item.rarity === "hidden" ? "神秘学长" : "活动负责人",
    line: "你可以只是看看，也可以把今天当成另一条路线的入口。问题是，你愿意花掉这点精力吗？"
  };
}

function advanceTerm() {
  const expired = state.spawnedEvents
    .filter((item) => !state.handledThisTerm.has(item.instanceId))
    .map((item) => item.title);
  if (expired.length) {
    state.objectiveLog.push(`错过了 ${expired.join("、")}，它们从地图上消失了。`);
  }
  if (state.stats.pressure >= 88 || state.crisisFlags >= 3) {
    state.objectiveLog.push("危机预警：连续高压或高风险选择正在把路线推向休学、处分或意外事故。现在还不是坏结局，但系统已经开始记录。");
    if (!state.routeTags.includes("危机边缘")) state.routeTags.push("危机边缘");
  }
  state.stats.pressure = clamp(state.stats.pressure - 4, 0, 100);
  state.termIndex += 1;
  if (state.termIndex >= TERMS.length) {
    openReport();
    return;
  }
  if (state.termIndex % 4 === 0) {
    openTutor(true);
  }
  spawnEvents();
  render();
}

function openTutor(auto = false) {
  const year = Math.floor(state.termIndex / 4) + 1;
  tutorModal.innerHTML = `
    <form method="dialog" class="modal-body" id="tutor-form">
      <div class="modal-kicker">AI Tutor 年度面谈</div>
      <h2>${auto ? `第 ${year - 1} 学年复盘` : "和 Tutor 聊聊"}</h2>
      <p>导师只知道你告诉它的版本。毕业时，系统会把你的主观复盘和客观日志放在一起看。</p>
      <div class="tutor-grid">
        <label>
          这段时间最像什么？
          <select name="focus">
            <option>我在试探新的方向</option>
            <option>我好像有点太累了</option>
            <option>我做了一些别人没注意的小事</option>
            <option>我开始怀疑原来的目标</option>
            <option>我比想象中更想赢一次</option>
          </select>
        </label>
        <label>
          当前心情
          <select name="mood">
            <option>有点兴奋</option>
            <option>不太确定</option>
            <option>累但还想继续</option>
            <option>平静</option>
            <option>有一点迷茫</option>
          </select>
        </label>
        <label>
          随便补充一句
          <textarea name="note" placeholder="比如：我这学期加入了社团，也在想假期要不要找实习。"></textarea>
        </label>
      </div>
      <div class="modal-actions">
        <button class="ghost-btn" value="cancel">这次先不聊</button>
        <button class="primary-btn" type="submit">提交复盘</button>
      </div>
    </form>
  `;
  tutorModal.showModal();
  tutorModal.querySelector("#tutor-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    state.tutorJournal.push({
      term: TERMS[Math.max(0, state.termIndex - 1)] || "毕业前",
      focus: form.get("focus"),
      mood: form.get("mood"),
      note: form.get("note") || "这次没有说太多，但还是来了。"
    });
    state.objectiveLog.push(`和 Tutor 复盘：${form.get("focus")}，心情是「${form.get("mood")}」。`);
    tutorModal.close();
    render();
  });
}

async function openReport() {
  reportModal.innerHTML = `
    <form method="dialog" class="modal-body">
      <div class="modal-kicker">华狮大学毕业档案</div>
      <div class="report-card report-loading">
        <h2 class="route-title">AI Tutor 正在整理你的四年</h2>
        <p>系统正在对比客观日志、你的 Tutor 复盘、专业背景和路线标签。接口不可用时会自动使用本地动态分析。</p>
      </div>
    </form>
  `;
  reportModal.showModal();

  const report = await generateGraduationReport();
  reportModal.innerHTML = `
    <form method="dialog" class="modal-body">
      <div class="modal-kicker">华狮大学毕业档案</div>
      <div class="report-card">
        <h2 class="route-title">${escapeHtml(report.routeTitle)}</h2>
        <p>${escapeHtml(report.intro)}</p>
      </div>
      <div class="report-columns">
        <div class="mini-card">
          <h3>客观日志看见的你</h3>
          <p>${escapeHtml(report.objective)}</p>
        </div>
        <div class="mini-card">
          <h3>Tutor 听见的你</h3>
          <p>${escapeHtml(report.subjective)}</p>
        </div>
      </div>
      <div class="mini-card">
        <h3>AI 毕业评语</h3>
        <p>${escapeHtml(report.aiReview)}</p>
      </div>
      <div class="modal-actions">
        <button class="primary-btn" value="close">保存这条人生</button>
      </div>
    </form>
  `;
}

function topStats() {
  return Object.entries(state.stats)
    .filter(([key]) => key !== "pressure")
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key]) => key);
}

function buildRouteTitle(top) {
  const tags = state.routeTags.join(" ");
  const major = state.profile.major || "";
  const directions = `${state.profile.careers.join(" ")} ${tags} ${state.objectiveLog.join(" ")}`;
  if (/危机边缘/.test(tags) && state.stats.study < 28) return "差点从地图上消失的人";
  if (/恋爱/.test(tags) && state.stats.romance > 24 && state.stats.boundary > 45) return "在心动里保留边界的人";
  if (/化学|实验|药学|材料/.test(major) && /科研|化学/.test(tags) && /产品设计|互联网|AI/.test(directions)) return "实验楼里的产品经理";
  if (/会计|金融|财务|审计|商科|经济/.test(major) && /产品|互联网|AI|腾讯|游戏/.test(directions)) return "财务报表边上的产品探索者";
  if (/会计|金融|财务|审计|商科|经济/.test(major) && /内容创作|品牌|市场|视频/.test(directions)) return "把商业讲成故事的人";
  if (/计算机|软件|数据|人工智能/.test(major) && /游戏|AI|腾讯|互联网/.test(directions)) return "在校园地图上造入口的人";
  if (/唱歌/.test(tags) && /金融|互联网/.test(tags)) return "把报表唱成副歌的人";
  if (/游戏|AI/.test(tags)) return "在校园地图上造入口的人";
  if (top.includes("creativity")) return "在岔路口写下新地图的人";
  if (top.includes("practice")) return "把机会摊位一路点亮的人";
  return "认真路过每一个可能的人";
}

function buildReportIntro(top) {
  const majorPhrase = routePhraseForMajor(state.profile.major);
  const direction = strongestDirection();
  const topText = top.map((item) => STAT_LABELS[item]).join("、") || "一些还没命名的能力";
  return `${state.profile.name} 的四年没有被归类成成功或失败。它更像一条从${majorPhrase}出发，被${direction.label}、${topText}和几次临时机会共同推出来的路线。`;
}

function routePhraseForMajor(major = "") {
  if (/会计|金融|财务|审计|商科|经济/.test(major)) return `${major}的商业和风险视角`;
  if (/化学|实验|药学|材料/.test(major)) return `${major}的实验和研究视角`;
  if (/计算机|软件|数据|人工智能/.test(major)) return `${major}的技术实现视角`;
  if (/中文|文学|新闻|传媒|传播/.test(major)) return `${major}的表达和叙事视角`;
  if (/教育|心理|社会|公共/.test(major)) return `${major}的人和系统视角`;
  return `${major || "未定专业"}的起点`;
}

function strongestDirection() {
  const haystack = `${state.profile.careers.join(" ")} ${state.routeTags.join(" ")} ${state.objectiveLog.join(" ")}`;
  const candidates = [
    { label: "产品与互联网", pattern: /产品|互联网|腾讯|用户|运营|AI 产品/ },
    { label: "AI 与技术实践", pattern: /AI|编程|数据|云|游戏|技术/ },
    { label: "金融与商业判断", pattern: /金融|会计|财务|审计|投行|券商|商赛|商业|投资/ },
    { label: "科研与深造", pattern: /科研|论文|实验|读研|研究|化学/ },
    { label: "内容创作与表达", pattern: /内容|写作|视频|唱歌|摄影|海报|播客|音乐|创作/ },
    { label: "社交与组织协作", pattern: /社团|社交|活动|分享会|志愿|沟通/ }
  ];
  return candidates.find((item) => item.pattern.test(haystack)) || { label: state.profile.careers[0] || "尚未命名的方向" };
}

function strongestRouteTags() {
  const counts = {};
  state.routeTags.forEach((tag) => {
    counts[tag] = (counts[tag] || 0) + 2;
  });
  state.objectiveLog.forEach((entry) => {
    [...INTERESTS, ...CAREER_DIRECTIONS, "金融", "社交", "学习", "实践", "风险选择", "边界练习"].forEach((tag) => {
      if (entry.includes(tag)) counts[tag] = (counts[tag] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag);
}

function extractLogSignals() {
  const signals = [];
  state.objectiveLog.slice(-12).forEach((entry) => {
    const eventMatch = entry.match(/在「([^」]+)」/);
    const actionMatch = entry.match(/常规行动「([^」]+)」|练习技能「([^」]+)」/);
    const value = eventMatch?.[1] || actionMatch?.[1] || actionMatch?.[2];
    if (value && !signals.includes(value)) signals.push(value);
  });
  return signals;
}

async function generateGraduationReport() {
  const fallback = buildLocalGraduationReport();
  if (location.protocol === "file:") return fallback;
  try {
    const response = await fetch("/api/generate-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        profile: state.profile,
        stats: state.stats,
        routeTags: state.routeTags,
        objectiveLog: state.objectiveLog,
        tutorJournal: state.tutorJournal
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "AI report unavailable");
    return normalizeReport(data, fallback);
  } catch {
    return fallback;
  }
}

function normalizeReport(data, fallback) {
  const text = (value, fallbackValue, limit) => String(value || fallbackValue).slice(0, limit);
  return {
    routeTitle: text(data.routeTitle, fallback.routeTitle, 28),
    intro: text(data.intro, fallback.intro, 160),
    objective: text(data.objective, fallback.objective, 190),
    subjective: text(data.subjective, fallback.subjective, 190),
    aiReview: text(data.aiReview, fallback.aiReview, 220)
  };
}

function buildLocalGraduationReport() {
  const top = topStats();
  return {
    routeTitle: buildRouteTitle(top),
    intro: buildReportIntro(top),
    objective: summarizeObjective(top),
    subjective: summarizeSubjective(),
    aiReview: buildGraduationNote(top)
  };
}

function summarizeObjective(top) {
  const topText = top.map((item) => STAT_LABELS[item]).join("、") || "还在生长的能力";
  const frequent = strongestRouteTags().slice(0, 4).join("、") || "那些突然出现的小机会";
  const logSignal = extractLogSignals().slice(0, 3).join("、") || "常规行动和临时事件";
  return `你的高亮属性是 ${topText}。客观记录显示，你反复回应的是 ${frequent}，具体痕迹落在 ${logSignal}。这不是预设结局，而是四年选择堆出来的倾向。`;
}

function summarizeSubjective() {
  if (!state.tutorJournal.length) return "你很少向 Tutor 解释自己。沉默本身也成为一种线索：有些人是在行动之后，才慢慢知道自己为什么出发。";
  const last = state.tutorJournal[state.tutorJournal.length - 1];
  const recurring = state.tutorJournal.map((item) => item.focus).slice(-3).join("、");
  return `你最后一次告诉 Tutor：${last.focus}，心情是${last.mood}。你补充说：“${last.note}”。从最近几次复盘看，你主观上反复提到 ${recurring}。`;
}

function buildGraduationNote(top) {
  const pressure = state.stats.pressure > 62 || state.crisisFlags >= 2 ? "你也付出了不小的压力和风险代价，未来需要学会让机会不只消耗你，也滋养你。" : "你没有把每一次机会都变成硬仗，这让路线保留了呼吸感。";
  const routeTitle = buildRouteTitle(top);
  const majorPhrase = routePhraseForMajor(state.profile.major);
  const direction = strongestDirection();
  const topTags = strongestRouteTags().slice(0, 3).join("、") || "几个小机会";
  const subjective = state.tutorJournal.at(-1);
  const subjectiveLine = subjective ? `你嘴上说的是“${subjective.focus}”，日志里更常出现的是 ${topTags}。` : `你没有给 Tutor 留下太多解释，所以客观日志暂时承担了更多叙事重量。`;

  if (routeTitle === "在心动里保留边界的人") {
    return `你的${state.profile.zodiac}没有替你决定关系走向，它只是给那些对话添了一点风味。真正让关系成立的，是你愿意靠近，也知道什么时候保护自己。${pressure}`;
  }
  if (routeTitle === "差点从地图上消失的人") {
    return `有些选择不是酷，而是在现实里真的会伤害你。游戏没有急着判你失败，但它提醒你：自由需要边界，热闹也需要安全。${pressure}`;
  }
  if (/化学|实验|药学|材料/.test(state.profile.major) && routeTitle === "实验楼里的产品经理") {
    return `你不是放弃了${state.profile.major}，而是把它翻译成别人也能使用的产品语言。${subjectiveLine}${pressure}`;
  }
  if (/会计|金融|财务|审计|商科|经济/.test(state.profile.major) && /产品|互联网|AI|游戏|实践/.test(`${direction.label} ${topTags}`)) {
    return `你的路线不是从${state.profile.major}“逃走”，而是把财务、商业和风险判断带进了${direction.label}。${subjectiveLine}${pressure}`;
  }
  return `从${majorPhrase}出发，你没有证明哪条路唯一正确，只是让${direction.label}慢慢变成可被解释的选择。${subjectiveLine}${pressure}`;
}

function applyEffects(effects) {
  Object.entries(effects).forEach(([key, value]) => {
    if (key === "energy") {
      state.energy = clamp(state.energy + value, 0, 5);
    } else {
      state.stats[key] = clamp((state.stats[key] || 0) + value, 0, 100);
    }
  });
}

function combineEffects(...effectsList) {
  return effectsList.reduce((merged, effects) => {
    Object.entries(effects).forEach(([key, value]) => {
      merged[key] = (merged[key] || 0) + value;
    });
    return merged;
  }, {});
}

function effectSummary(effects) {
  const labels = { study: "学业", practice: "实践", social: "社交", creativity: "创造", wealth: "财富", happiness: "幸福感", romance: "心动", boundary: "边界", pressure: "压力" };
  return Object.entries(effects)
    .slice(0, 3)
    .map(([key, value]) => `${labels[key]}${value > 0 ? "+" : ""}${value}`)
    .join(" / ");
}

function positionForLocation(location, seed) {
  const base = {
    "宿舍": { x: 27, y: 62 },
    "图书馆": { x: 57, y: 25 },
    "教学楼": { x: 34, y: 45 },
    "实验楼": { x: 45, y: 70 },
    "操场": { x: 79, y: 57 },
    "食堂": { x: 66, y: 38 },
    "社团中心": { x: 67, y: 53 },
    "校外街区": { x: 25, y: 48 }
  }[location] || { x: 50, y: 50 };
  const n = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return { x: clamp(base.x + ((n % 9) - 4), 8, 92), y: clamp(base.y + (((n / 7) % 9) - 4), 12, 88) };
}

function recentlyUsed(id) {
  return state.objectiveLog.slice(-8).some((entry) => entry.includes(EVENT_POOL.find((item) => item.id === id)?.title));
}

function rarityLabel(rarity) {
  return { normal: "普通机会", rare: "稀有机会", hidden: "隐藏路线" }[rarity] || "机会";
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[char]));
}

init();

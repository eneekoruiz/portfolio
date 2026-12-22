import type { Dictionary } from "./types";

const zh: Dictionary = {
  role: "全栈与 DevSecOps 开发者",
  welcome: ["欢迎", "我是"],
  nav: {
    hero: "首页",
    work: "项目作品",
    experience: "经历",
    about: "关于我",
    skills: "技术栈",
    contact: "联系我",
  },
  titles: {
    work: "我的{项目}",
    github: "近期动态",
    experience: "{工作经历}",
    about: "{代码}之外",
    skills: "我擅长的{技术}",
    contact: "聊聊吧",
  },
  cta: {
    work: "浏览作品",
    contact: "取得联系",
    cv: "查看简历",
  },
  projects: {
    explore: "探索项目",
    details: "详情",
    code: "查看源代码",
    demo: "查看演示",
    prev: "上一个项目",
    next: "下一个项目",
    all: "所有项目",
    problem: "问题",
    madeWith: "技术栈",
    personal: "个人项目",
    university: "大学项目",
    client: "客户项目",
    loading: "加载中…",
    waking: "没人玩时服务器会休眠，唤醒可能需要一分钟。",
  },
  repos: {
    open: "查看仓库",
    live: "查看线上版本",
    empty: "暂无描述。",
    updated: "更新于",
    more: "更多 GitHub 仓库",
    error: "无法加载动态，全部内容都在 GitHub 上。",
  },
  experience: {
    role: "全栈开发者 · 实习",
    text: "一家为音乐工作室开发管理软件的初创公司。技术团队只有我的导师和我，所以我参与了每一层：前端用 React，后端用 Supabase，数据库用 PostgreSQL，并为新功能设计了数据表和查询。",
    clients: "客户项目",
  },
  about: {
    text: "我将于 2027 年 3 月在 UPV/EHU（巴斯克大学）完成计算机工程学业。在此期间，我在一家初创公司工作过，为五位客户做了网站，还做了一个用来安排自己日常的应用。",
    ci: "Recordatorios 的每次改动都要过这几关",
    steps: ["逻辑测试", "真实浏览器测试", "代码安全分析", "泄露密钥扫描", "已知漏洞的依赖检查"],
    spoken: ["巴斯克语 C1", "西班牙语 母语", "英语 C1"],
    certificates: "可应要求提供证书",
    sand: "封面的沙子和字母是我从零编写的 3D 场景，没有使用任何 3D 引擎。",
    play: "玩一玩沙子",
  },
  skills: {
    areas: ["后端开发", "前端开发", "DevSecOps 与系统", "工具与数据", "人工智能与LLM代理"],
    hint: "拖动探索 · 滚轮或方向键 ← →",
  },
  contact: {
    line: "2027年3月起可入职初级岗位 · 多诺斯蒂亚或远程",
    write: "给我发邮件",
    connect: "建立联系",
    profile: "查看个人资料",
    copy: "复制邮箱地址",
    copied: "邮箱地址已复制。",
    copyFailed: "无法复制。请选择邮箱地址并复制。",
  },
  ui: {
    skip: "跳至主要内容",
    navigation: "主导航",
    openMenu: "打开菜单",
    close: "关闭",
    back: "返回",
    newTab: "在新标签页中打开",
    siteCode: "本站代码",
    search: "搜索",
    searchPlaceholder: "搜索栏目…",
    searchKeys: "使用 ↑ ↓ 和 Enter 进行选择",
    searchTouch: "选择一个选项",
    options: "个选项",
    noResults: "没有结果",
    retry: "尝试其他搜索词，或按 Esc 关闭。",
    goTo: "栏目导航",
    language: "语言",
    searchLanguage: "搜索语言",
    noLanguages: "未找到语言",
    theme: "切换主题",
    motionPause: "暂停动画",
    motionResume: "启用动画",
    tiltEnable: "启用倾斜控制",
    tiltEnabled: "已启用倾斜控制",
    tiltTouch: "请使用触控操作",
  },
  cv: {
    unavailable: "无法显示简历",
    fallback: "请使用上方按钮在新标签页中打开简历。",
  },
  lost: {
    title: "这个页面迷路了。",
    text: "返回作品集，继续探索吧。",
    home: "返回首页",
  },
  cases: {
    recordatorios: {
      line: "我用来安排每一天的应用，联网或离线都能用",
      problem: "我想把购物、健身、打扫和一年的目标都放在一个地方：打开就能用，没有信号时也能用。",
      how: {
        title: "先存在手机里，再同步到云端",
        text: "每次改动都会立刻保存在设备上并排队等候。一有网络，应用只发送改动的部分，并实时通知其他设备。",
      },
      detail: {
        title: "说一句，它就记下来",
        text: "它能听懂“周二五点看牙医”这样的话，还带有 MCP 服务器，AI 助手可以帮你查询和整理任务。清单用一个链接就能分享。",
      },
      result: {
        title: "我自己在用",
        text: "像普通应用一样安装。每次改动都要通过测试、浏览器测试，以及 CodeQL 和 Gitleaks 的安全扫描。",
      },
    },
    passwordmanager: {
      line: "在浏览器里加密一切的密码管理器",
      problem: "把密码交到别人手里，要求未免太高。在这里，密码先在你的浏览器里加密再保存，传到云端的内容只有你自己能读。",
      how: {
        title: "主密码不会保存在任何地方",
        text: "密钥由它经 PBKDF2 迭代 60 万次得出，想靠穷举猜中代价极高。每个条目都用 AES-256-GCM 和独立的初始化向量加密。",
      },
      detail: {
        title: "用指纹或面容打开",
        text: "借助 WebAuthn PRF，设备的通行密钥无需输入主密码就能解锁保险库。它还能生成两步验证码。",
      },
      result: {
        title: "在最关键的地方做了测试",
        text: "加密部分有自己的 Vitest 测试，主要流程用 Playwright 做端到端测试。",
      },
    },
    regla: {
      line: "月经周期记录，默认私密",
      problem: "周期数据是手机里最私密的内容之一。在这里，它只留在你的手机上：不需要账号，离线也能用。",
      how: {
        title: "周期不规律也能预测",
        text: "近期的周期权重更高，异常的周期权重更低。这样即使周期不规律或有多囊卵巢综合征（PCOS），预测依然有用。",
      },
      detail: {
        title: "同步时服务器什么也读不到",
        text: "要在多台设备上使用时，记录在离开设备前会先做端到端加密，API 里只有密文。界面使用 React，并用 Capacitor 准备好了 iOS 和 Android 项目。",
      },
      result: {
        title: "带去就诊的报告",
        text: "把周期汇总成一份 PDF，方便带去看医生。",
      },
    },
    "who-are-ya-backend": {
      line: "猜足球运动员小游戏的后端",
      problem: "一款每日猜球员游戏的后端：前端调用的 API，以及一个用来维护球员、球队和联赛信息的后台。",
      how: {
        title: "受保护的管理后台",
        text: "用 EJS 服务端渲染的后台，用于修正转会和退役信息、管理管理员。访问基于会话（express-session），密码用 bcrypt 存储。种子脚本从 JSON 导入球员数据。",
      },
      detail: {
        title: "数据模型与筛选",
        text: "球员、球队和联赛是用 Mongoose 建模的相互关联的 MongoDB 集合。API 可以按姓名、球队、位置、球衣号码或国籍筛选，并通过 populate 返回已解析好球队和联赛的球员。",
      },
      result: {
        title: "部署在 Render",
        text: "Express 5 API 部署在 Render 上，使用 Node 内置测试运行器测试，每次 push 都在 GitHub Actions 上跑 CI。",
      },
    },
    tabs: {
      line: "跟乐队合奏、唱歌、调音，离线也能用",
      problem:
        "我想要一个没有广告、不依赖网络的吉他、贝斯和人声练习工具：打开一首歌，跟着一支按和弦伴奏的乐队弹，看着音准指引唱，再给乐器调音，全部在浏览器里完成，在没有信号的排练室里也能用。",
      how: {
        title: "不会跑拍的乐队",
        text: "Play Along 模式在 Web Audio 的时钟上提前安排每一次扫弦。浏览器节流计时器时，迟到的扫弦会被跳过，而不是一下子全部补上；iOS 中断音频时会自动暂停；还会补偿蓝牙耳机的延迟。速度训练器每循环一遍就把速度提高 5%。",
      },
      detail: {
        title: "调音器、演唱指引和经过校验的和弦",
        text: "调音器用自相关算法求出麦克风的频率，演唱指引使用 McLeod 方法（Pitchy）。AlphaTab 负责播放 Guitar Pro 和 MusicXML 文件。曲库里的每首歌都通过了估算调性的和声检查，和弦谱可以用 ChordPro 格式导入和导出。",
      },
      result: {
        title: "已上线并有测试",
        text: "部署在 Vercel 上的 PWA，借助 Service Worker 可离线使用，另有用 Tauri 打包的桌面应用。拥有 60 多个单元测试和 400 多个 Playwright 测试，并用 axe-core 做无障碍审查。",
      },
    },
    rides24ofiziala: {
      line: "用 Java 做的拼车应用",
      problem: "一个桌面应用：司机发布行程，乘客预订座位，业务逻辑与界面分离。",
      how: {
        title: "一个外观，两种模式",
        text: "Swing 界面只与业务外观（BLFacade）交互。同一个应用可以在本地配合 ObjectDB 运行，也可以以客户端–服务器方式运行，此时外观通过 JAX-WS 发布为 SOAP Web 服务。",
      },
      detail: {
        title: "可回滚的事务",
        text: "涉及预订和余额的操作都在 JPA 事务中执行：中途出错就全部回滚，不会留下写了一半的数据。",
      },
      result: {
        title: "已测试",
        text: "JUnit 单元测试和集成测试，Mockito 模拟测试，JaCoCo 覆盖率和 SonarCloud 分析。界面支持西班牙语、巴斯克语和英语。",
      },
    },
    salon: {
      line: "美容院的在线预约",
      problem: "店主过去靠手写和电话管理预约。她需要顾客能自己预约、不会重复预约，同时还能在她的 Google 日历里看到所有安排。",
      how: {
        title: "带等待时间的服务",
        text: "染发有一段操作、一段等待药剂起效的时间，再有一段操作。我把每项服务建模成这三个阶段：等待时间可以留给另一位顾客，而两段操作永远不会重叠。",
      },
      detail: {
        title: "即使同时下单也不会重复预约",
        text: "每次预约都在一个 Firestore 事务中完成：锁定当天、重新读取已确认的预约并检查时段。两个人同时预约时，只有一人能成功。预约与 Google 日历双向同步，顾客会收到邮件确认（Resend）。",
      },
      result: {
        title: "已交付",
        text: "为店主准备的管理后台：预约、屏蔽时段、假期、特殊营业时间和库存。时段逻辑和预约服务都有测试。已交付给客户，她还没有正式启用。",
      },
    },
    nutricion: {
      line: "营养师的网站，带管理后台和 Stripe 支付",
      problem: "一位营养师希望网站能为她带来客户、在线销售她的方案，并且能自己修改文案、服务和评价，而不必求人。",
      how: {
        title: "管理后台",
        text: "一个受保护的后台，用于编辑内容、服务和评价，并处理表单提交的咨询。Next.js 服务端路由、Firebase 和 Zod 校验。",
      },
      detail: {
        title: "Stripe 支付",
        text: "支付会话在服务器端通过 Stripe 创建。Webhook 验证每个事件的签名，并在 Firestore 中更新已支付订单或订阅状态。Stripe 目前仍处于测试模式。",
      },
      result: {
        title: "可以开始收款",
        text: "支付流程在测试模式下已完整跑通。正式收款只需换上 Stripe 的正式密钥。",
      },
    },
    deportista: {
      line: "在线训练：运动员自己编辑的网站",
      problem: "她经常更换训练计划、照片和文案。目标是让她直接在网站上自己完成这些修改，不依赖开发者。",
      how: {
        title: "在页面上直接编辑",
        text: "以管理员身份登录后，网站进入编辑模式：每段文字和每张图片都可以原地编辑，输入框失去焦点时按当前语言保存到 Supabase。她可以隐藏或显示区块，并通过拖拽调整列表顺序。",
      },
      detail: {
        title: "把 Supabase 当作 CMS",
        text: "文案存放在 Supabase 的一张表里，每种语言一列，按键 upsert 保存。图片上传到 Supabase Storage。她还管理评价、咨询和课程访问权限。",
      },
      result: {
        title: "无需帮助即可发布",
        text: "所有内容修改都在网站上完成，无需写代码，也无需重新部署。",
      },
    },
    eventos: {
      line: "活动品牌的数字杂志，带一个 3D 场景",
      problem: "一个活动品牌想要自己的数字杂志：发布文章、期刊和图集时不必每次都请人部署，还要有一个让人记得住的首页。",
      how: {
        title: "Sanity 编辑后台",
        text: "文章、期刊、活动和图集都是 Sanity 模式，带草稿、审核中和已发布三种状态。Studio 内嵌在网站里。读者可以投稿，稿件会进入 Sanity 等待审核。",
      },
      detail: {
        title: "随滚动而动的 3D 场景",
        text: "首页是一个 React Three Fiber 场景：飞机随滚动移动，并在每一帧做阻尼处理，让运动保持顺滑。",
      },
      result: {
        title: "团队自己发布",
        text: "内容从 Sanity 发布，无需写代码，也无需重新部署。",
      },
    },
    disenadora: {
      line: "平面设计师的视觉作品集",
      problem: "一位平面设计师需要一个以作品为先的作品集：品牌、包装、编辑设计、摄影、周边和插画。",
      how: {
        title: "每个领域一个板块",
        text: "每个板块都有自己的 CSS Modules 样式，基于 React、Vite 和 TypeScript。",
      },
      detail: {
        title: "为作品服务的动效",
        text: "用 Lenis 实现平滑滚动，每个板块有视差效果，卡片借助 Framer Motion 的弹簧朝光标倾斜。动效衬托图片，而不是与之争夺注意力。",
      },
      result: {
        title: "已交付",
        text: "作品集已交付给客户，用于展示她的作品。",
      },
    },
  },
};

export default zh;

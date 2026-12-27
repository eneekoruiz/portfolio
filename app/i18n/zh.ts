import type { Dictionary } from "./types";

const zh: Dictionary = {
  role: "全栈与 DevSecOps 开发者",
  bio: "我将于 2027 年 3 月在 UPV/EHU（巴斯克大学）完成计算机工程学业。在此期间，我在一家初创公司工作过，为五位客户做了网站，还做了一个用来安排自己日常的应用。",
  welcome: ["欢迎", "我是"],
  nav: {
    hero: "首页",
    work: "项目作品",
    experience: "经历",
    skills: "技术栈",
    contact: "联系我",
  },
  titles: {
    work: "我的{项目}",
    github: "近期动态",
    experience: "{工作经历}",
    skills: "我擅长的{技术}",
    contact: "聊聊吧",
  },
  cta: { work: "浏览作品", contact: "取得联系", cv: "查看简历" },
  projects: {
    explore: "探索项目",
    details: "详情",
    code: "查看源代码",
    demo: "查看演示",
    prev: "上一个项目",
    next: "下一个项目",
    problem: "问题",
    personal: "个人项目",
    university: "大学团队项目",
    client: "客户项目",
    loading: "加载中…",
    waking: "没人玩时服务器会休眠，唤醒可能需要一分钟。",
  },
  repos: {
    open: "查看仓库",
    live: "查看线上版本",
    empty: "暂无描述。",
    more: "更多 GitHub 仓库",
    error: "无法加载动态，全部内容都在 GitHub 上。",
  },
  experience: {
    role: "全栈开发者 · 实习",
    when: "2026年5月–8月",
    text: "一家为音乐工作室开发管理软件的初创公司。技术团队只有我的导师和我，所以我参与了每一层：前端用 React，后端用 Supabase，数据库用 PostgreSQL，并为新功能设计了数据表和查询。",
    degree: {
      title: "计算机工程学士学位",
      when: "至 2027 年 3 月",
      text: "巴斯克大学，软件工程方向。",
    },
    clients: "客户项目",
    clientsWhen: "2026年4月–8月",
  },
  strings: {
    title: "弹一下试试",
    text: "用手指或鼠标划过琴弦，或选一个和弦。会发出声音。",
  },
  cipher: {
    title: "加密点什么",
    text: "随便输入什么。内容就在你的浏览器里加密，不会离开此页面。",
    label: "你的秘密",
  },
  checks: {
    title: "每次改动都要过这几关",
    steps: [
      "逻辑测试",
      "真实浏览器测试",
      "代码安全分析",
      "泄露密钥扫描",
      "已知漏洞的依赖检查",
    ],
    turn: "把沙漏倒过来",
  },
  skills: {
    areas: ["后端开发", "前端开发", "DevSecOps 与系统", "人工智能与LLM代理"],
    hint: "拖动探索 · ← →",
  },
  contact: {
    line: "2027年3月起可入职初级岗位 · 多诺斯蒂亚或远程",
    spoken: ["西班牙语 母语", "巴斯克语 C1", "英语 C1"],
    write: "给我发邮件",
    copy: "复制邮箱地址",
    copied: "邮箱地址已复制。",
    copyFailed: "无法复制。请选择邮箱地址并复制。",
  },
  ui: {
    skip: "跳至主要内容",
    skipIntro: "跳过",
    navigation: "主导航",
    openMenu: "打开菜单",
    close: "关闭",
    back: "返回",
    newTab: "在新标签页中打开",
    siteCode: "本站代码",
    search: "搜索",
    noResults: "没有结果",
    language: "语言",
    theme: "切换主题",
    motionPause: "暂停动画",
    motionResume: "启用动画",
  },
  lab: {
    title: "玩一玩沙子", word: "在沙上写字", write: "书写", wind: "起风", hint: "拖动划出沟痕，轻点泛起涟漪" },
  cv: { unavailable: "无法显示简历", fallback: "请使用上方按钮在新标签页中打开简历。" },
  lost: { title: "这个页面迷路了。", home: "返回首页" },
  names: {
    nutricion: "营养师网站",
    disenadora: "平面设计师作品集",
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
        text: "日常的一切我都记在这里。手机和电脑都能像普通应用一样安装。",
      },
    },
    passwordmanager: {
      line: "在浏览器里加密一切的密码管理器",
      problem:
        "把密码交到别人手里，要求未免太高。在这里，密码先在你的浏览器里加密再保存，传到云端的内容只有你自己能读。",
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
    helen: {
      line: "我的私人助理：我说一句，她就去办",
      problem: "预约、记一笔开销、回邮件、给 AI 派活，本来是四个不同的应用。我想对着手机或音箱说一句话，事情就办好了。",
      how: {
        title: "没有我的同意，什么都不会发出去",
        text: "语言模型听懂这句话并选择工具，服务器检查它的请求后再执行。如果内容要发给别人，就会作为一份带签名的提议等着，直到我同意那段原文。",
      },
      detail: {
        title: "没做完，就不说“好了”",
        text: "模型有时会声称做了其实没做的事。在显示回复之前，服务器会检查它是否在夸口一个没有任何工具完成的操作。如果是，这句话不会发出，模型必须真正去做。",
      },
      result: {
        title: "已经上线，代码公开",
        text: "里面是我自己的生活，所以没有公开演示，但代码是公开的。它有 400 多个自动化测试，还有一个用 WebGL 制作、不依赖任何库的 3D 形象。",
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
      result: { title: "带去就诊的报告", text: "把周期汇总成一份 PDF，方便带去看医生。" },
    },
    "who-are-ya-backend": {
      line: "猜足球运动员小游戏的后端",
      problem: "这个游戏的背后需要两样东西：一个提供每位球员数据的 API，以及在转会后轻松更新数据的方法。",
      how: {
        title: "只对管理员开放的后台",
        text: "在后台可以添加、修改和删除球员，无需直接操作数据库。必须以管理员身份登录才能进入，密码用 bcrypt 保存。",
      },
      detail: {
        title: "每位球员都带着球队和联赛",
        text: "球员、球队和联赛是用 Mongoose 关联起来的 MongoDB 集合。API 可以按姓名、球队、位置、球衣号码或国籍搜索，每位球员的球队和联赛都在同一个响应里返回。",
      },
      result: {
        title: "部署在 Render",
        text: "API 用 Express 5 编写，测试使用 Node 自带的测试运行器，每次改动都由 GitHub Actions 运行。",
      },
    },
    tabs: {
      line: "跟乐队合奏、唱歌、调音，离线也能用",
      problem:
        "我想练吉他、贝斯和唱歌，没有广告，也不依赖网络：打开一首歌，和跟着和弦走的乐队一起弹，再调个音，在没有信号的排练室里也行。",
      how: {
        title: "从不乱拍子的乐队",
        text: "每个音符都提前安排在 Web Audio 的时钟上。如果浏览器卡顿，迟到的音符会被跳过，而不是一起响起；蓝牙耳机的延迟也会得到补偿。",
      },
      detail: {
        title: "它会用麦克风听你弹唱",
        text: "调音器通过自相关算出音高，演唱指引会告诉你唱得准不准。它还能打开 Guitar Pro 和 MusicXML 文件，曲库里每首歌的和弦都经过检查。",
      },
      result: {
        title: "已上线并有测试",
        text: "可以从浏览器安装，离线也能用；还有用 Tauri 制作的桌面版。它有将近一百个单元测试和四百多个浏览器测试。",
      },
    },
    rides24ofiziala: {
      line: "用 Java 做的拼车应用",
      problem: "司机发布行程，乘客预订座位。难点在于把业务逻辑和界面分开，改动一方时不必碰另一方。",
      how: {
        title: "一个外观，两种模式",
        text: "Swing 界面只和一个业务外观层打交道。因此同一个应用既可以配合 ObjectDB 在本地运行，也可以以客户端-服务器方式运行，外观层则作为 SOAP Web 服务（JAX-WS）发布。",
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
      problem:
        "店主过去靠手写和电话管理预约。她需要顾客能自己预约、不会重复预约，同时还能在她的 Google 日历里看到所有安排。",
      how: {
        title: "带等待时间的服务",
        text: "染发有一段操作、一段等待药剂起效的时间，再有一段操作。我把每项服务建模成这三个阶段：等待时间可以留给另一位顾客，而两段操作永远不会重叠。",
      },
      detail: {
        title: "即使同时下单也不会重复预约",
        text: "每次预约都在一个 Firestore 事务中完成：锁定当天、重新读取已确认的预约并检查时段。两个人同时预约时，只有一人能成功。预约与 Google 日历双向同步，预约的人会收到邮件确认（Resend）。",
      },
      result: {
        title: "已交付",
        text: "为店主准备的管理后台：预约、屏蔽时段、假期、特殊营业时间和库存。时段逻辑和预约服务都有测试。已交付给客户，她还没有正式启用。",
      },
    },
    nutricion: {
      line: "自带管理后台，可自行编辑，并支持 Stripe 支付",
      problem:
        "一位营养师希望网站能为她带来客户、在线销售她的方案，并且能自己修改文案、服务和评价，而不必求人。",
      how: {
        title: "管理后台",
        text: "她在受保护的后台里编辑内容、服务和客户评价，并管理从表单收到的联系信息。网站用 Next.js 和 Firebase 搭建，数据用 Zod 校验。",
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
      result: { title: "无需帮助即可发布", text: "所有内容修改都在网站上完成，无需写代码，也无需重新部署。" },
    },
    eventos: {
      line: "活动品牌的数字杂志，带一个 3D 场景",
      problem:
        "一个活动品牌想要自己的数字杂志：发布文章、期刊和图集时不必每次都请人部署，还要有一个让人记得住的首页。",
      how: {
        title: "Sanity 编辑后台",
        text: "团队直接在网站上撰写并发布文章、期刊、活动和图集，状态分为草稿、审核中和已发布。读者也可以投稿，投稿会等待审核。",
      },
      detail: {
        title: "随滚动而动的 3D 场景",
        text: "首页是一个 React Three Fiber 场景：飞机随滚动移动，并在每一帧做阻尼处理，让运动保持顺滑。",
      },
      result: { title: "团队自己发布", text: "内容从 Sanity 发布，无需写代码，也无需重新部署。" },
    },
    disenadora: {
      line: "作品优先，每个领域都有自己的版块",
      problem: "一位平面设计师需要一个以作品为先的作品集：品牌、包装、编辑设计、摄影、周边和插画。",
      how: {
        title: "每个领域一个板块",
        text: "每个板块都有自己的 CSS Modules 样式，基于 React、Vite 和 TypeScript。",
      },
      detail: {
        title: "为作品服务的动效",
        text: "用 Lenis 实现平滑滚动，每个板块有视差效果，卡片借助 Framer Motion 的弹簧朝光标倾斜。动效衬托图片，而不是与之争夺注意力。",
      },
      result: { title: "已交付", text: "作品集已交付给客户，用于展示她的作品。" },
    },
  },
};

export default zh;

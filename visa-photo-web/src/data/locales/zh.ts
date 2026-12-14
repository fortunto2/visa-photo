import type { Dict } from "../i18n";

/**
 * Simplified Chinese. Like Hindi, this file carries no per-document text: country names come
 * from ICU, titles and notes from presets.toml. The secondary pages are absent rather than
 * English, so /zh/models/ and /zh/skills/ are simply not built.
 *
 * Chinese needs no separator between the country and the document — 西班牙居留许可照片 reads as
 * one noun — which is exactly why the templates are per-language functions.
 */
const zh: Dict = {
  nav: { countries: "所有国家", models: "背景模型", tools: "工具" },
  unit: { mm: "毫米", cm: "厘米", in: "英寸", px: "px", kb: "KB", mb: "MB" },
  dateLocale: "zh-CN",
  readHere: "阅读中文版",

  kindName: { visa: "签证", passport: "护照", permit: "居留许可" },
  gen: {
    docTitle: ({ country, doc }) => `${country}${doc}照片`,
    pageTitle: ({ country, doc, size }) =>
      `${country}${doc}照片要求和尺寸 ${size} | 在线制作，免费换底色`,
    docNotes: ({ background, size, headMm, mm }) =>
      `${background}背景，${size}，下巴到头顶约 ${headMm} ${mm}。`,
  },

  answer: ({ w, h, kb, format, bg }) =>
    `你需要一张 ${w} × ${h} 像素的照片：${bg}背景、${format} 格式、小于 ${kb} KB。` +
    `本页就能做好。照片只在你的浏览器里处理，不会上传。`,
  verified: ({ date, source }) => `核对日期：${date} · ${source}`,
  checkerVerified: ({ date }) => `本页生成的照片已于 ${date} 通过官方照片检测系统`,
  backgroundIn: { white: "白色", "light-grey": "浅灰色" },
  backgroundName: { white: "白色", "light-grey": "浅灰色" },

  spec: {
    heading: "规格",
    print: "打印尺寸",
    digital: "电子版尺寸",
    background: "背景",
    headHeight: "头部高度",
    eyeLine: "眼睛位置",
    file: "文件",
    perSheet: "每张纸",
    fromBottom: "自底边算起",
    pieces: "张",
  },

  tool: {
    dropTitle: "把照片拖到这里",
    dropSub: (doc) => `按${doc}的规格裁切、摆正人脸、去掉背景，一步完成`,
    choose: "选择文件",
    camera: "或用相机拍摄",
    working: "处理中…",
    framedTo: (size) => `已按 ${size} 裁切`,
    downloadJpeg: "下载 JPEG",
    downloadPng: "PNG，无压缩",
    downloadSheet: (n) => `A4 纸 · ${n} 张`,
    guideCrown: "头顶",
    guideEyes: (pct) => `眼睛 ${pct} %`,
    guideChin: "下巴",
    reset: "重新开始",
    checkResult: "检测这张照片",
    tip: "拖动可调整位置 · 滚轮可缩放",

    removeBg: "把背景换成白色",
    removeBgHint: "只需下载一次 {mb} MB 的模型，之后离线也能用",
    bgDone: "背景已替换",
    bgUndo: "恢复原图",
    tryBetterHint: "换个更大的模型试试。头发和眼镜正是轻量模型最容易出错的地方。",
    modelCaveat:
      "没有哪个模型能应付所有照片。轮廓毛糙时，换个大一点的通常就能解决；" +
      "而身后有一面素色的墙，胜过任何模型。",
    cached: "已下载",

    alignFace: "按人脸对齐",
    aligning: "正在检测人脸…",
    alignHint: "自动把头部和眼睛放到这份证件要求的位置。只需下载一次 15 MB 的模型。",
    alignFailed: "没有检测到人脸，请手动调整裁切框",
    tooTight: "拍得太近：头部四周留白不够，按这份证件的规格裁不出来。请后退一些重拍。",
    aligned: "已按人脸对齐",
    rotateLeft: "向左旋转",
    rotateRight: "向右旋转",
    autoLevels: "自动色阶",
    zoom: "缩放",

    undoLevels: "撤销调整",
    changeModel: "更换模型",
    changeModelWhen: "背景还是不够白，或者边缘毛糙？",
    modelsPageLink: "各模型的区别",
    modelDefault: "默认",

    advanced: "更多调整",
    advancedHint: "大多数照片用不到这些。",
    maxKb: "文件大小上限",
    maxKbHint: "该机构公布的是 {kb} KB。只有当你的申请系统另有规定时才改。",
    brightness: "亮度",
    contrast: "对比度",
    shadows: "阴影",
    resetLevels: "重置",
    transparentBg: "透明背景（PNG）",
    transparentHint: "适用于会自行合成背景的表单。多数申请要求白底。",
    faceOval: "显示人脸椭圆",
    fileName: "文件名",
    fileNamePlaceholder: "例如你的姓氏",
    backdropLabel: "底色",
    backdropNames: {
      white: "白色",
      "off-white": "米白色",
      "light-grey": "浅灰色",
      "mid-grey": "中灰色",
      "pale-blue": "淡蓝色",
    },
    backdropRequired:
      "这份证件要求的底色是{colour}。这里还给出其他颜色，是因为有些规定只写了“浅色素底”，" +
      "而灰底能让浅色头发不至于糊进白色里。",
  },

  trust: {
    inBrowser: "在你的浏览器里处理",
    noServer: "绝不上传服务器",
    noWatermark: "无水印",
    noSignup: "无需注册",
    free: "免费，无限制",
    why: "什么都不上传，因为根本不需要。裁切在你浏览器的画布上完成，背景由一个下载到你设备上、并在本地运行的神经网络去除。传输的只有模型本身，照片不会离开这个标签页。源代码是公开的，所以这一点可以查验而不必只靠相信。",
  },

  consent: {
    text: "你的照片始终留在你的设备上，这一点不会变。这里只关乎 Google 的访问统计。在你同意之前它是关闭的。",
    more: "详情",
    accept: "允许统计",
    decline: "不用了",
  },

  guides: {
    title: "指南",
    h1: "照片是怎么送到主管部门的",
    lead: "这不是签证规则。这里讲的是：到底需不需要你交文件——哪里当场拍照，哪里不收你自己做的照片，以及同一个名字下的两条路径要求为何不同。",
    scope: "刻意收窄：这里没有关于资格、依据、费用或时长的建议。那些一直在变，而本站没有任何东西去核对它们。每一页只说明主管部门如何处理照片、出处是什么、以及是哪一天读到的。",
    forDocs: "涉及的证件",
  },

  seo: {
    requirements: "照片要求",
    requirementsIntro: (doc) => `${doc}照片要想顺利通过，需要满足的全部条件。`,
    howToShoot: "怎样在家里自己拍",
    howToShootBody:
      "面朝窗户站好，让光均匀落在脸上，离素色墙面约两米。" +
      "请人帮忙把相机举到与眼睛齐平的高度，不要从下往上拍。表情自然、嘴巴闭合，" +
      "两只耳朵和下颌线都要露出来，头后不能有阴影。",
    printing: "打印：每张纸放几张照片",
    printingBody: ({ n, w, h, dpi }) =>
      `按 ${dpi} dpi 计算，一张 A4 纸能放 ${n} 张 ${w} × ${h} 毫米的照片。` +
      `请按 100 % 比例打印；选“适应页面”会悄悄改变尺寸，照片就不再符合规格了。`,
    faq: "常见问题",
    sources: "资料来源",
    disclaimer:
      "本站是独立网站，不是政府机构。要求随时可能变化，申请前请以官方来源为准核对。" +
      "我们保证照片符合已公布的规格，但绝不承诺申请一定获批。",
    disclaimerShort: "独立网站，不是政府机构。请以官方来源核对要求。",
    related: "相关页面",
  },

  warn: {
    noEditing:
      "该受理机构不接受经修图软件、滤镜或 AI 工具处理过的照片。" +
      "可以用这里的工具确认构图，但提交的必须是未经处理的原图。",
    noEditingAtAction:
      "去背景也算修图，而该受理机构会拒收修过的照片。" +
      "可以用它判断构图是否合适，但不要用它生成最终提交的文件。",
    noHomePrint: "自己在家打印的照片不被接受，请到专业冲印店打印。",
    studioOnly:
      "该机构要求照片由商业影楼拍摄，影楼会在背面写上名称和日期。这里可以看构图和各项数字，但照片本身必须出自影楼。",
    proceedAnyway: "仍要去除背景",
  },

  submission: {
    upload: "以文件形式提交",
    print: "打印后当面递交",
    captured: "预约当天由现场工作人员拍摄",
  },

  countryPage: {
    faqDocs: (country) => `${country}的哪些证件需要照片？`,
    faqDocsA: ({ country, list }) =>
      `${country}：${list}。每个页面都列出确切尺寸，并配有按该尺寸裁切的工具。`,
    faqSame: (country) => `${country}的所有证件能用同一张照片吗？`,
    faqSameYes: ({ size }) => `可以：它们都用 ${size}，导出一次就能通用。`,
    faqSameNo: "不行：尺寸各不相同，每一种都要单独导出。",
    h1: (country) => `${country}：照片要求`,
    lead: ({ country, n }) => `${country}的 ${n} 种证件，各自的确切尺寸和对应的裁切工具。`,
    title: (country) => `${country}照片尺寸与要求 — 免费制作工具`,
    docHeadline: ({ title, size }) => `${title}：${size}`,
  },

  agent: {
    heading: "把这个交给 AI 助手",
    lead:
      "把提示词粘贴到任意 AI 助手，它就拿到了全部信息：确切的数值、这些数值出自哪个页面，" +
      "以及核对时依据的来源。“完整规格”是更长的参考版本。",
    copyPrompt: "复制给助手的提示词",
    copySpec: "复制完整规格",
    copied: "已复制",
    openSkills: "助手技能",
    disclaimer: "这是参考信息，不是移民建议。申请由申请人本人填写并签署。",
  },

  check: {
    tab: "检测照片",
    seoTitle: (doc: string) => `${doc}检测 — 免费，在浏览器中运行`,
    hubTitle: "护照与签证照片检测 — 免费，无需上传",
    h1: (doc: string) => `${doc}检测`,
    seoDescription: (doc: string) => `把照片拖进来，看看它满足哪些要求：尺寸、体积、格式、背景、头部高度和眼睛位置。什么都不会上传，检测在你的浏览器里进行。`,
    makeTab: "制作照片",
    title: "检测已有的照片",
    lead:
      "已经有照片了？拖到这里，看看它符合哪些要求。什么都不会上传：检测就在你的浏览器里进行。",
    drop: "把要检测的照片拖到这里",
    choose: "选择文件",
    allPass: "能测量的项目全部符合",
    someFail: "有 {n} 项未通过",
    someWarn: "全部符合，但有一处需要留意",
    measured: "实测",
    expected: "要求",
    notChecked: "这里查不出来的部分",
    notCheckedBody:
      "表情、眼睛是否睁开、眼镜、头饰、头后的阴影，以及照片拍摄的时间。" +
      "这里通过，只说明文件的尺寸、体积和背景够干净，并不代表申请一定会被接受。",
    fixIt: "在这里修好",
    checkFace: "同时检测人脸",
    checkingFace: "正在测量人脸…",
    faceHint: "头部高度、眼睛位置和倾斜角度。只需下载一次 15 MB 的模型。",
    noFace: "这张照片里没有检测到人脸",
    bgReplaced: "由软件替换",
    bgPhotographed: "相机拍摄",
    legendGot: "你的脸在哪里",
    legendWant: "证件要求的位置",
    labels: {
      dimensions: "像素尺寸",
      ratio: "宽高比",
      filesize: "文件大小",
      format: "格式",
      "bg-brightness": "背景亮度",
      "bg-even": "背景均匀度",
      "bg-synthetic": "背景来源",
      "head-height": "头部高度",
      "eye-line": "眼睛距底边",
      tilt: "头部倾斜",
    },
  },

  hub: {
    h1: "签证照和证件照，按各国规格制作",
    lead: "选好证件，尺寸自动填好；裁切和换底色一步完成，任何数据都不会离开你的浏览器。",
    stats: ({ docs, langs }) => `${docs} 种证件 · ${langs} 种语言 · 免费，无水印`,
    faq: [
      {
        q: "真的免费吗？",
        a:
          "免费，没有水印，也不用注册。别的网站让你免费预览，下载干净文件却要收费；" +
          "在这里，下载本身就是免费的。",
      },
      {
        q: "我的照片会被上传吗？",
        a:
          "不会。裁切和去背景都用 WebAssembly 在你的浏览器里完成，只有背景模型需要从网上下载，" +
          "照片始终不会离开你的设备。源代码是公开的，这一点你可以自己验证，不用只听我们说。",
      },
      {
        q: "照片里还会留下我的位置和手机型号吗？",
        a:
          "不会。手机拍的照片带有 EXIF 元数据：拍摄地点的 GPS 坐标、相机型号、日期，有时还有机主姓名；" +
          "直接把原图发过去，领事馆会连这些一起收到。本工具生成的文件是从头重新编码的，这些信息都不会保留，" +
          "只剩像素数据、色彩配置文件和打印分辨率。",
      },
      {
        q: "可以在家里打印吗？",
        a:
          "可以。每个证件页面都能导出 A4 拼版的 PNG 和 PDF，张数和尺寸都是对的。" +
          "记得按 100 % 比例打印，选“适应页面”会悄悄改变尺寸。多数证件用好一点的家用打印机配相纸就够；" +
          "哪些证件必须由影楼出片，会写在该证件的页面上。",
      },
      {
        q: "我的申请会通过吗？",
        a:
          "这个我们无法承诺，诚实的人都不会承诺。工具能保证的是：文件符合你所选证件已公布的规格。" +
          "要求随时会变，申请前请查看每个页面上标注的官方来源。",
      },
    ],
  },

  customPage: {
    title: "任意尺寸证件照 — 毫米、厘米、英寸或像素，免费在线制作",
    h1: "任意尺寸，自己设定",
    lead: "上面的页面没有覆盖的尺寸，可以在这里自己填：按表格上写的数字输入，就按它裁切。毫米、厘米、英寸、像素都行，表格要哪个就用哪个。全部在浏览器里完成。",
    width: "宽",
    height: "高",
    unitMm: "毫米",
    unitPx: "像素",
    unitLabel: "单位",
    fileSize: "文件大小上限",
    dpi: "分辨率",
    presetHint: "你的尺寸",
    common: "问得最多的尺寸：",
    whenToUse: "什么时候用这个",
    whenToUseBody: "领事馆要求了一个少见的尺寸、单位的门禁卡、票证，或者某张表格自己写明了毫米数。如果你的证件在目录里，请用它自己的页面——那里有官方出处、头部高度的规定和文件大小上限，这些都不是一个尺寸数字能告诉你的。",
  },

  bgPage: {
    title: "照片一键抠图换背景 — 免费，照片不上传",
    cut: "抠掉背景",
    h1: "抠掉或更换背景",
    lead: "拖入照片，把背景抠掉，然后在后面换上任意颜色——也可以保留透明。神经网络就在这个标签页里运行，照片不会离开你的设备。不用注册，没有水印，没有次数限制。",
    colour: "背景换成：",
    keepTransparent: "保留透明",
    pickColour: "自定义颜色",
    download: "下载",
    whenToUse: "这个页面适合什么",
    whenToUseBody: "证件照只是其中一种用途，各国的页面已经把裁切和头部高度的规定一起做好了。这一页是给别的场景用的：头像、商品图、打印、背景不合适的人像。这里不做任何测量，也不对照任何规格——照片进来多大，出去还是多大。",
  },

  privacyPage: {
    title: "隐私 — 这个网站收集什么，不收集什么",
    h1: "隐私",
    lead: "很短，因为实在没多少可写。你的照片从不上传；除非你申请顾问并留下联系方式，这里也没有任何东西能识别你。下面就是全部内容，而且写得可以对着源代码核对，而不是让你相信。",
    photoH: "你的照片",
    photoP: "它不会离开你的设备。裁切、摆正和排版打印都在标签页内的画布上完成，背景由运行在你机器上的神经网络去除。没有上传这一步，所以我们的服务器上不存在你脸的副本——不是事后删掉，而是从未收到。检测器同理：在标签页里测量文件，然后告诉你结果。",
    modelsH: "模型",
    modelsP: "抠背景和找人脸都需要模型，第一次使用时它会从内容分发网络下载。和任何下载一样，这个请求会让该网络知道你的 IP 地址和所请求的文件。之后模型留在浏览器缓存里，第二次完全不需要联网。你照片的任何内容都不会随之外传。",
    countingH: "访问统计",
    countingP: "本站有自己的计数器，跑在自己的服务器上。它不设置 Cookie，不往浏览器里写任何东西，也不生成标识符，因此无法在多次访问之间或多个网站之间追踪你。每条记录包含页面路径、来源网站（如果你是点链接来的）、时间、网址里的推广参数，以及你用了哪些按钮——但绝不包含你上传的内容。和任何网页服务器一样，我们的服务器能看到请求来自哪个 IP。 如果页面在您的浏览器中出错，或我们的服务器未能响应，计数器也会记录这个错误：程序自身的错误信息、出错的代码位置、页面以及网站版本。网址中的参数和电子邮件地址会在发送前于您的浏览器中删除，并在我们的服务器上连同任何看起来像访问密钥的内容再次删除；我们从不读取您输入、上传或录制的内容。错误文本最多保存 30 天，错误次数与任何访问一样最多保存 90 天。",
    googleH: "Google 的统计",
    googleP: "站内有一个 Google 跟踪代码管理器容器，它以关闭状态启动。Consent Mode 的默认值在它加载之前就已声明，所以在你同意之前它既不写入也不读取。广告类存储在默认设置里就是拒绝的，而且本站没有任何东西能把它打开。如果你同意统计，Google 会收到它在任何地方都会收到的信息：页面、来源、大致位置、设备。",
    storedH: "浏览器里留下了什么",
    storedP: "三样，全在本地：你对同意问题的回答、你偏好的背景模型，以及模型文件本身。在浏览器里清除本站数据会把这三样一并删掉，之后一切照旧——只是会再问一次，再下载一次。",
    leadH: "如果你申请签证顾问",
    leadP: "聊天在你点击提交之前不会发送任何内容。发送的是你填写的内容（聊天消息，包括你留下的联系方式）、你所在的页面，以及你的网络连接来自哪个国家。申请保存在 Cloudflare D1 数据库中，并通过邮件发给我们。我们会借助 AI 助手阅读并回复你；如果你需要顾问，我们会把申请转交给负责该国家的签证顾问，由顾问联系你。顾问可能会为此向我们付费。聊天回复由 Anthropic 的 Claude 模型生成，消息会为此发送给该模型。你的 IP 地址只用于限制提交频率，不会被保存。申请保留一年后删除。如需提前删除你的申请，请写信到 info@superduperai.co。如果联系方式是电子邮箱，其副本会保存在我们的邮件工具 Mailroom 中，并随请求一同删除。",
    notifyH: "DV-2027 开放时的邮件",
    notifyP: "在 DV 抽签页面上，你可以留下邮箱地址，在美国国务院公布 DV-2027 报名日期时收到一封邮件。我们把地址、页面及其语言保存在 Cloudflare D1 数据库中，只用于这一封邮件，不会交给签证顾问或任何其他人。邮件将通过邮件发送服务发出，其中附有可立即删除该地址的链接。发送后，地址会在 30 天内删除，无论如何一年后都会删除。如需提前删除，请写信至 info@superduperai.co。副本保存在我们的邮件工具 Mailroom 中，它通过 Amazon SES 发送这封邮件；此处删除地址时，副本一同删除。",
    hostingH: "托管",
    hostingP: "页面是由 Cloudflare Pages 提供的静态文件。它保留任何主机都会保留的请求日志，其中包括 IP 地址，用于分发网站和防范滥用。除此之外我们不会读取它们。",
    rightsH: "账号、付费、权利",
    rightsP: "没有账号，不用注册，也没有任何费用。唯一与个人绑定的记录是你提交过的顾问申请：写信到 info@superduperai.co，我们会告诉你保存了什么，并为你更正或删除。如果你之前同意了 Google 统计而现在想撤回，请用下面的按钮——立即生效，标签会停止保存任何内容。其他事情请写信给我们。",
    changeAnswer: "更改我对统计的回答",
    answerCleared: "已重置。下一页会再问一次。",
    contactH: "联系",
    contactP: "写信到 info@superduperai.co。源代码是公开的，所以本页的每一句话都可以核实，而不必相信。",
  },

  kbPage: {
    title: "把照片压到 50KB、100KB 或 200KB — 免费，不上传",
    alsoCropQ: "还需要裁切吗？",
    alsoCropA: "同时设定尺寸和大小",
    h1: "把照片压缩到指定的 KB",
    lead: "表单因为文件超重而不收，是照片被退回最常见的原因。选一个它要求的数字，照片就在浏览器里压到这个数以下。什么都不会上传，除非你另外要求，尺寸也保持不变。",
    target: "压到不超过：",
    run: "开始压缩",
    working: "压缩中…",
    was: "原来",
    now: "现在",
    missed: "再压就把画面压坏了。换一个大一点的数字，或者同时限制最长边——真正减重的是它。",
    keepSize: "最长边，如果表单也有限制：",
    download: "下载",
    whenToUse: "什么时候用这个",
    whenToUseBody: "各种申请系统给出的限制是千字节的次数，远多于毫米；而且退回上传时往往不说是哪一条超了。如果你的证件在目录里，请用它自己的页面：那里的导出会按该机构的限制压缩，同时按它的尺寸裁切。",
  },

  pdfPage: {
    title: "把 PDF 压到 1MB、2MB 或 5MB — 免费，文件不离开你的设备",
    h1: "把 PDF 压缩到指定的 MB",
    lead: "选一个表单要求的上限，文档就在浏览器里压到这个数以下。什么都不上传——对护照扫描件、银行流水或合同来说，这比对一张照片重要得多。",
    target: "压到不超过：",
    run: "开始压缩",
    working: "处理中…",
    was: "原来",
    now: "现在",
    pages: "页",
    missed: "再压就看不清了。换一个大一点的上限，或者把文档拆开分次提交。",
    rasterWarning: "先用温和的办法：只把里面的图片重新编码，并丢掉编辑软件留下的元数据垃圾。文字、字体、链接和 OCR 层原样保留。只有当这样仍达不到你的上限时，才退而把每一页重画成图片——那样一定更小，也一定要牺牲文字。",
    keptText: "没有动文字就完成了——仍然可以选中和搜索。",
    becameImages: "只压图片不够，页面被重画了。还能看清，但文字现在是图像的一部分。",
    download: "下载",
    fileLabel: "文件",
    whenToUse: "什么时候用这个",
    whenToUseBody: "签证系统、学校和银行会给出以兆字节为单位的上限，然后退回上传，却不说是哪个文件超了。常见的元凶是用相机全分辨率拍的扫描件。这里的一切都在你的浏览器里完成，文档根本到不了我们这边——而关键正在于此：人们要压缩的是护照、流水和合同，而其他所有工具都要求你把这些上传上去。",
  },

  scansPage: {
    title: "把多张扫描件合成一个 PDF — 免费，不上传",
    h1: "多张扫描件，一个 PDF",
    lead: "申请材料常常要求一个文件，里面装着护照、流水和证明。按你想要的顺序把图片加进来，选一个大小上限，PDF 就在浏览器里生成。文件不会离开你的设备——考虑到这些是什么材料，这正是关键。",
    order: "页面会按这个顺序排列：",
    addMore: "继续添加",
    fitLabel: "页面形状：",
    fitImage: "按图片大小",
    fitA4: "A4 纸",
    target: "PDF 不超过：",
    noLimit: "不限",
    run: "生成 PDF",
    working: "生成中…",
    result: "完成：",
    missed: "装不进这个上限。换一个大一点的，或者去掉一页单独提交。",
    download: "下载 PDF",
    fileLabel: "PDF",
    up: "上移",
    down: "下移",
    remove: "移除",
    whenToUse: "什么时候用这个",
    whenToUseBody: "领事馆、学校和房东都要一个 PDF，还给它设了大小上限。你要合并的这些页面是护照、银行流水和各种证明，而其他任何转换工具第一步都是让你把它们上传上去。这里文件在你自己的浏览器里生成，别处不存在任何副本。",
  },

  sigPage: {
    title: "表单用的签名图片 — 设定尺寸和 KB，免费",
    h1: "为上传准备签名",
    lead: "在白纸上拍下签名，这里会把纸张清掉、按墨迹裁切，并做成表单要求的大小。全部在浏览器里完成，签名不会离开你的设备。",
    threshold: "墨迹阈值",
    thresholdHint: "拖到纸面干净、笔画完整为止。太低会丢掉细的笔尖，太高会留下阴影。",
    trim: "按墨迹裁切",
    transparent: "透明背景（PNG）",
    widthLabel: "宽度：",
    minKb: "不小于：",
    maxKb: "不大于：",
    noMin: "不设下限",
    result: "结果：",
    noInk: "没找到足够深的笔迹。把阈值调高，或者在更均匀的光线下重拍。",
    tooSmall: "低于表单要求的下限。换更大的宽度——图大了，字节自然多。",
    tooBig: "超出上限。换小一点的宽度。",
    download: "下载",
    fileLabel: "签名",
    whenToUse: "为什么单独一页",
    whenToUseBody: "要求上传签名的表单会同时给出像素宽度和一个千字节区间——而区间既有上限也有下限：干净的签名压得太好，反而低于下限，被当成“太小”退回。这半条规则大多数工具都忽略了，所以这里把它做成一个选项，而不是一个意外。",
  },

  autoFaq: {
    size: ({ doc }) => `${doc}的尺寸是多少厘米、多少英寸？`,
    sizeA: ({ mm, cm, inch }) =>
      `${mm} 毫米，也就是 ${cm} 厘米或 ${inch} 英寸。三种写法说的是同一个尺寸；` +
      `申请表要求哪个单位，就填哪个。`,
    pixels: ({ doc }) => `${doc}的像素尺寸是多少？`,
    pixelsA: ({ px, dpi }) => `${px} 像素，按打印尺寸算相当于 ${dpi} dpi。再小，打印出来就会发虚。`,
    perSheet: ({ doc }) => `一张纸能放几张${doc}？`,
    perSheetA: ({ n, size }) =>
      `一张 A4 纸可放 ${n} 张 ${size} 的照片。请按 100 % 比例打印，绝不要选“适应页面”。`,
    background: ({ doc }) => `${doc}要什么底色？`,
    backgroundA: ({ bg }) =>
      `${bg}，纯色、光线均匀，头后不能有阴影。如果你身后的墙不合适，工具可以帮你换掉背景。`,
    fileSize: ({ doc }) => `${doc}要什么格式？文件不能超过多大？`,
    fileSizeA: ({ format, kb }) =>
      `${format}，不超过 ${kb} KB。本站导出时会在保证分辨率达标的前提下压缩，把文件控制在这个上限内。`,
    howFiled: ({ doc }: { doc: string }) => `${doc}：上传文件还是交打印件？`,
    howFiledA: ({ route, form }: { route: string; form: string }) => `${route}${form}`,
    editing: ({ doc }: { doc: string }) => `${doc}：该机构接受修过的照片吗？`,
    checked: ({ doc }: { doc: string }) => `${doc}：本页生成的照片经过官方检测吗？`,
    uploadFails: ({ form }) => `${form} 照片上传不了或被退回，为什么？`,
    uploadFailsA: ({ form, format, kb, px }) =>
      `${form} 会拒收所有非 ${format} 格式、大于 ${kb} KB，或者小于 ${px} 像素的文件。` +
      `在本站导出，这三项都会控制在限制之内。如果文件本身符合规格、网站还是报错，那是他们的系统问题，` +
      `不是你的照片问题。`,
    covering: ({ doc }) => `${doc}可以戴头巾、盖头或其他宗教头饰吗？`,
    coveringA: () =>
      `可以。出于宗教原因每天佩戴的头饰是被接受的，普通帽子则不行。脸部必须从下巴露到额头，` +
      `两侧脸缘都要露出，脸上不能有任何阴影。布料要素色无花纹，颜色要和背景区分开——` +
      `白色头饰配白色背景会糊成一片，加拿大和土耳其都专门提醒过这一点。本站的调色板可以换成对比色背景。`,
    coveringStatement:
      `美国还要求附一份签名说明，写明这是每天在公共场合佩戴的宗教服饰。那是随申请提交的一句话，与照片本身无关。`,
  },

  // Generated from the catalogue and presets.toml — see ../docText.ts.
  country: {
    // Latin-script locales search the word untranslated; these three do not.
    eu_schengen: "申根",
  },
  docTitle: {
    us_dv: "美国 DV 绿卡抽签照片",
  },
  docShort: {
    us_dv: "DV 绿卡抽签",
    jp_passport_online: "护照 · 网上申请",
  },
  docNotes: {},
  pageTitle: {
    us_dv: "美国绿卡抽签 DV-2027 照片 — 600×600 像素，免费检查",
  },
  faq: {},
};

export default zh;

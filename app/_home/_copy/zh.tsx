import type { HomeCopy } from './en';

const zh: HomeCopy = {
  meta: {
    title: 'Braven Chiam | 硬件、软件与设计',
    description: 'Chiambucket 是 Braven Chiam 的作品集。他是新加坡的工程专业学生，从电路板一路做到云端，作品包括一辆 5G 遥控车和一个水表读数器。',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G 遥控车, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, PCB 设计, KiCad, Onshape, Next.js, homelab, 摄影, 新加坡',
    ogDescription: '我从电路板一路做到云端，作品包括一个在芯片上直接读数的水表读数器、一辆 5G 遥控车和一个私人电子书阅读器。',
    twitterTitle: 'Braven Chiam',
    twitterDescription: '我的项目包括一个在芯片上直接读数的水表读数器、一辆 5G 遥控车和一个私人电子书阅读器。',
  },
  ld: {
    jobTitle: '电子与计算机工程专业学生',
    knowsAbout: [
      '电子工程', 'PCB 设计', '嵌入式系统', 'ESP32',
      '微控制器', '3D CAD', 'UI 设计', '摄影', '自托管',
    ],
    juneHeadline: 'Project June，一辆 5G 遥控车',
    juneAbout: '一辆 5G 遥控车，带三路 WebRTC 实时摄像头画面、MQTT 遥测、一套 ESP32-S3 传感器、一个 MOSFET 电机驱动和一个 2S3P 电池组，三周内完成。',
    juneKeywords: '5G 遥控车, WebRTC, ESP32, MQTT, 定制 PCB, KiCAD, Onshape, 遥测',
    beadAbout: '一个私人、仅限邀请的在线电子书阅读器，支持访问码登录、一起阅读的实时在线状态、由 SQL 强制执行的成人内容限制、文字书和条漫、阅读统计以及离线使用。用 Next.js、Supabase 和 Cloudflare R2 搭建。',
    beadKeywords: '私人电子书阅读器, 仅限邀请, Next.js, Supabase, Cloudflare R2, 一起阅读, 离线 PWA',
  },

  hero: {
    kicker: '你好。',
    line: '我是 Braven。大多数项目都需要硬件、软件和设计，而我喜欢三样都自己来。',
    artAlt: '一幅清晨的画：灰绿色天空下，草坡上立着一棵石松，太阳低低地挂在右边',
    name: ['Braven', 'Chiam'],
    scroll: '下滑',
    annivTitle: 'Chiambucket 两岁啦',
    annivLine: '终于归档好了！2024 到 2026 年的所有版本',
    annivGo: '查看所有版本',
  },

  hello: {
    said: '我是南洋理工学院电子与计算机工程专业的三年级学生。我最早是拆了一台坏掉的收音机，想看看它是怎么工作的，现在我会设计电路板、写固件、做网页应用，还自己运行它们所在的 homelab。',
    layersTitle: '从芯片到云端',
    layers: [
      { name: '固件', line: '我为 ESP32、Arduino 和 M5Stack 开发板写 C 和 C++，合适的时候也用 MicroPython。' },
      { name: '硬件', line: '我在 KiCad 里画原理图和电路板，然后在家里焊接，SMD 元件也自己焊。' },
      { name: '软件', line: '我用 Next.js 和 TypeScript 做网页应用，在 Docker 里跑一些小型 Python 服务器。' },
      { name: '基础设施', line: '我的项目都跑在我自己的 homelab 上，服务器、Docker 和 UniFi 网络都由 AI 智能体管理。' },
      { name: '设计', line: '我在 Onshape 里建外壳模型，用 Blender 渲染，在 Figma 里设计界面，用 DaVinci Resolve 剪片子。' },
    ],
    complete: '完成',
  },

  flagships: {
    'proj-waterslop': {
      badge: '旗舰项目',
      sub: '一个用电池供电的摄像头，读水表全在芯片上完成。',
      beats: [
        { title: '用 KiCad 设计、由 JLCPCB 制造的 PCB', text: '这块四层板以 ESP32-S3 和 OV2640 摄像头为核心，还带有 LoRa、电池充电和 LED 补光灯。' },
        { title: '不用一颗螺丝的外壳', text: '我在 Onshape 里建的模，它靠侧边卡扣扣合，用立柱固定电路板，完全不需要工具。' },
        { title: 'DrumNET 神经网络，在设备上运行', text: '一个 69.3 万参数的网络会找到字轮，把每个数字读三遍再投票，全部在 ESP32-S3 上完成，大约两秒。' },
      ],
      kind: '个人项目',
      lead: '这个水表读数器是我从头做到尾的，从电路板、不用螺丝的外壳，到在芯片上读字轮的神经网络 DrumNet，所以通过 LoRaWAN 发出去的只有那个数字。',
      stats: [{ v: '693K', l: '参数的模型' }, { v: '~2 秒', l: '每次读数' }, { v: '4 层', l: '定制 PCB' }, { v: 'LoRaWAN', l: '低功耗连接' }],
      posterAlt: 'OCR Reader 的海报：DrumNet，一套完全垂直整合的 OCR 水表方案，以及电路板',
      extra: '打开报告',
    },
    'proj-june': {
      badge: '精选硬件作品',
      sub: '一辆 5G 遥控车，有信号的地方我就能开。',
      beats: [
        { title: '三部手机，三路实时画面', text: '手机 1 是主 5G 热点和前摄像头，手机 2 是第二个热点和左摄像头，手机 3 是右摄像头。每部手机都通过 WebRTC 把画面传到我的控制台。' },
        { title: '夜间试车的遥测数据', text: 'ESP32-S3 连上手机热点，通过 MQTT 把 GPS、温度、湿度和光照读数传回来，大约每秒十次。' },
        { title: '从手柄到马路', text: '我在网页控制台上用 Xbox 手柄开它。指令经过我的服务器以 MQTT 发出，视频经过我的 TURN 服务器传回来，在 8 公里外也只有大约一秒的延迟。' },
      ],
      kind: '个人项目',
      lead: '一辆 5G 遥控车，车上的三部手机把画面传到我的仪表盘，传感器则汇报周围的情况。从最初的构思到第一次上路，只用了三周。',
      stats: [{ v: '3', l: '路实时视频' }, { v: '5G', l: '蜂窝网络连接' }, { v: '8+', l: '个板载传感器' }, { v: '3 周', l: '从构思到上路' }],
      posterAlt: 'Project June：遥控车扬起尘土，旁边是它的驾驶控制台和一个 Xbox 手柄',
      extra: '看制作过程',
    },
    'proj-pip': {
      badge: '精选软件作品',
      sub: '一个以 AI 智能体为大脑的桌面宠物，是我在 M5Stack 实习时做的。',
      beats: [
        { title: '它会帮你指出来', text: '让 Pip 给你看某个东西，它会截一张页面的图，在图里找到那个部分，然后在上面画个圈、一个箭头，再加一条注释。' },
        { title: '它会自己做应用', text: '我开口，Pip 就写应用，然后放进一个抽屉里，有的是在平板上运行的 Lua 脚本，有的是它从我服务器上提供的网页应用。' },
        { title: '每个对话一个桌面', text: '往下拉顶部的小胶囊，就会打开聚焦搜索栏，每个对话都有自己的桌面、自己的 Pip 和自己的颜色。' },
      ],
      kind: '实习项目，M5Stack',
      lead: '一个跑在 M5Stack Tab5 上的桌面宠物，它的大脑是我服务器上的 DeepSeek Harness，所以它能操作浏览器、自己做应用，还能帮我盯着其他智能体。',
      stats: [{ v: '106 秒', l: '做出一个计时器应用' }, { v: 'Lua', l: '原生小程序' }, { v: 'Docker', l: '网页小程序' }, { v: '1 个桌面', l: '每个对话都有' }],
      posterAlt: 'Pip，一只带着灯泡的青色桌面宠物，在 M5Stack Tab5 上',
    },
  },
  card: {
    label: '{name}，{badge}',
    tools: '工具',
    read: '阅读文章',
    peek: '快速预览',
  },
  peek: {
    label: '项目摘要',
    close: '关闭摘要',
  },

  june: {
    feeds: {
      left: { label: '左', phone: '手机 2' },
      center: { label: '前', phone: '手机 1' },
      right: { label: '右', phone: '手机 3' },
    },
    live: '实时',
    tele: ['纬度', '经度', '卫星数', '温度', '湿度', '速度'],
    place: '地点',
    placeName: '三巴旺公园',
    link: [
      { label: 'Xbox 手柄', sub: '蓝牙连到控制台' },
      { label: '我的服务器', sub: 'MQTT、信令、TURN' },
      { label: '三部手机', sub: '5G 热点和摄像头' },
      { label: 'ESP32-S3', sub: '电机和传感器' },
    ],
  },
  pip: {
    shots: [
      'Pip 在 Tab5 上把细胞图里的线粒体圈了出来',
      'Tab5 上的应用抽屉，里面有 NCIR Thermometer 应用',
      'Tab5 上的聚焦搜索栏，正在切换桌面',
    ],
  },

  gallery: {
    title: '所有项目',
    sub: '我做过的所有东西，有学校的、自己的，也有实习时做的。',
    filters: '筛选项目',
    all: '全部',
    types: { personal: '个人', school: '学校', internship: '实习' },
    atM5: '在 M5Stack',
    flagship: '旗舰',
    highlight: '精选',
    peek: '快速预览 {title}',
    read: '阅读',
    soon: '文章即将推出',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: '一个用电池供电、会读水表的摄像头，ESP32-S3 上的神经网络读出字轮，通过 LoRaWAN 发出去的只有那个数字。' },
    'proj-june': { title: 'Project June', blurb: '一辆 5G 遥控车，车上三部手机把画面传到我的控制台，只要有信号，我在哪里都能用 Xbox 手柄开它。' },
    'proj-pip': { title: 'Pip', blurb: '一个跑在 M5Stack Tab5 上的桌面宠物，它的大脑是一套 AI 智能体框架，所以能操作浏览器，还能自己做应用。' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan 头上的四个距离传感器，靠舵机扫过房间，再用它的摄像头上色，变成一份 3D 扫描。' },
    'proj-beadreader': { title: 'BeadReader', blurb: '一个给几个朋友用的私人电子书阅读器，大家用同一个访问码登录，还能实时看到彼此在读。' },
    'proj-pantry': { title: '食品保质期追踪器', blurb: '一个贴在冰箱门上的保质期追踪器，扫一下条形码，选好过期日期，屏幕就会告诉你该先吃什么。' },
    'proj-ruler': { title: '滚轮尺', blurb: '用 AtomS3R 和 Unit Scroll 做的数字尺子，滚轮沿着什么滚，它就量什么。' },
    'proj-cadmouse': { title: '3D CAD 鼠标', blurb: '一个当作 Onshape 无线 3D 鼠标用的 M5Stack Capsule，你在手里转它，模型就跟着转。' },
    'proj-balancer': { title: '自平衡 Core', blurb: '一台能自己立在一个角上的 CoreS3，背上的 Roller485 就是它的反作用轮。' },
    'proj-lora': { title: 'LoRA Messenger', blurb: '两台 ESP32 手持设备，通过 LoRa 发文字，通过 ESP-NOW 进行粗糙的双向语音，用的是我的第一块 PCB。' },
    'proj-lumen': { title: 'LUMEN', blurb: '一个用 ESP32 声控的房间，Whisper 和 DeepSeek 把语音变成一条 JSON 指令，再通过 MQTT 发出去。' },
    'proj-ema': { title: 'EMA 智能家居', blurb: '一个拿了 A 的团队智能家居项目，四个 BeagleBone Black 节点向一台 SocketIO 服务器汇报，配有实时 3D 仪表盘。' },
    'proj-pandus': { title: 'Pandus 分配器', blurb: '我的第一个学校项目，一台由 Arduino Uno 控制、六个部件 3D 打印而成的糖浆分配器。' },
    'proj-elecf': { title: 'ELEC-F 概念', blurb: '一个基于 M5Stack 的冷库警报器，有人被关在里面时就会开始倒计时。' },
    'proj-kauli': { title: 'Kauli 概念', blurb: '我为一门沟通技巧课提出的产品概念，用 Blender 渲染。' },
    'proj-sol': { title: 'Series One Light', blurb: '一个基于 ZeroMouse 的超轻游戏鼠标外壳，我的目标是把它减到大约 20 克。' },
    'proj-copyboard': { title: 'Copy Board', blurb: '我用 KiCad 复刻了学校的开发板，因为原版没法带回家。' },
    'proj-mc': { title: 'Minecraft 实时地图', blurb: '一台跑在我 homelab 的 Docker 里的 Paper 服务器，配有世界的实时 Dynmap。' },
    'proj-webdev': { title: '网页开发项目', blurb: '我的第一个能用的网站，用 HTML 和 CSS 写的，是网页开发课的作业。' },
  },  /** the three points over each project's summary clip on hover, in clip order (one per shot) */
  reels: {
    'proj-waterslop': ['A four-layer board in KiCad', 'A snap-fit case with no screws', 'Reads the meter on the chip'],
    'proj-june': ['Three phones stream live over 5G', 'GPS and sensors report back', 'Driven from over 8 km away'],
    'proj-pip': ['Points things out on screen', 'Builds its own apps', 'A desktop for every chat'],
    'proj-lidar': ['Four sensors sweep the room', 'The scan fills in as it turns', '68,206 points, in colour'],
    'proj-beadreader': ['A private reader for friends', 'It remembers your page', 'See who is reading live'],
    'proj-pantry': ['Scan the barcode', 'Pick when it expires', 'See what to eat first'],
    'proj-ruler': ['Roll the wheel along anything', 'It measures as it rolls', 'The length shows on screen'],
    'proj-cadmouse': ['A wireless 3D mouse for Onshape', 'Turn it and the model turns', 'Zoom in on the details'],
    'proj-balancer': ['Let go and it stays up', 'The wheel catches every tip', 'Tuned live over Wi-Fi'],
    'proj-lumen': ['Speak in plain words', 'Whisper and DeepSeek parse it', 'The room responds'],
    'proj-ema': ['A live smart-home dashboard', 'Lights switch from the browser', 'The 3D room follows along'],
  },


  bench: {
    title: '工作台上',
    sub: '上一篇文章之后我一直在做的东西。',
    items: {
      shebang: {
        name: 'Shebang',
        status: '我的托管平台',
        what: '它给了我一个账号，就能搞定登录、静态页面、文件托管、短链接，还有每个项目一个 Postgres 数据库，全部通过一个 REST API 或一个 MCP 服务器访问，这样我的编程智能体就能帮我发布了。MCP 客户端是开源的，放在 npm 上。',
        stack: ['Next.js 16', '自托管 Supabase', 'Postgres', 'MCP', 'Docker'],
        link: 'GitHub 上的 shebang-mcp',
      },
      pip: {
        name: 'Pip',
        status: '进行中',
        what: '一个跑在 M5Stack Tab5 上的桌面伙伴，它会和家里运行的 AI 智能体对话。它能在几个桌面之间切换，运行它按需做出来的小程序，还会用它的摄像头。',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'NCIR 测温演示',
        status: '固件',
        what: '这些演示在 M5Stack 屏幕上实时显示 NCIR 和 NCIR 2 传感器测到的红外温度。NCIR 2 的固件直接读写传感器自己的 I2C 寄存器，不用任何厂商库，而且同一套代码能在 CoreS3 和经典的 Basic 上运行。',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: '工具',
        what: '一个放我固件的架子，带浏览器烧录器，所以我插上一块 ESP32，ESP Web Tools 就会挑出为那颗芯片编译的固件。服务器是纯 Python 写的，没有任何依赖。',
        stack: ['Python', 'Web Serial', 'ESP Web Tools'],
      },
    },
  },

  skills: {
    title: '我的技能',
    open: '{word}：{line}。查看详情',
    tiles: {
      hw: {
        word: '硬件', line: '自己画板、自己焊', title: '电路板',
        blurb: '我在 KiCad 里画原理图、布电路板，然后自己焊元件，包括在家里回流焊的 SMD 元件。',
        points: ['OCR Reader 的四层板，由 JLCPCB 制造', 'LoRA Messenger 的电路板，我的第一块 PCB', '从零复刻学校的 ATmega328 开发板'],
        chips: ['KiCad', 'EAGLE', 'SMD 回流焊', '原理图绘制'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: '固件', line: 'C、C++ 和 MicroPython', title: '我常用的微控制器',
        blurb: '我做的东西大多跑在微控制器上，固件用 PlatformIO 写 C 和 C++，合适的时候也用 MicroPython。',
        points: ['ESP32，任何无线项目我都默认用它', '急需屏幕和按键时就用 M5Stack 开发板', '简单一点的项目用 Arduino Uno 和 ATmega328', 'BeagleBone Black 当作大型系统的 Linux 大脑'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: '软件', line: '网页应用和小型服务器', title: '网页应用与服务器',
        blurb: '我用 Next.js 和 TypeScript 做网页应用，也写跑在 Docker 里的小型 Python 服务器。',
        points: ['BeadReader，基于 Next.js、Supabase Postgres 和 Cloudflare R2', 'LUMEN，一个把语音变成房间指令的 FastAPI 服务器', 'Shebang，我自己的托管平台', '这个网站，用 Next.js 写，托管在 Vercel 上'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D 与 CAD', line: '一次就装得上的外壳', title: '严丝合缝的外壳',
        blurb: '我在 Onshape 里建外壳和零件的模型，用 Blender 渲染，然后不断 3D 打印，直到装得刚刚好。',
        points: ['OCR Reader 免工具的外壳', 'LoRA Messenger 的手持外壳', '六个部件的 Pandus 分配器机身，第一次打印就装上了'],
        chips: ['Onshape', 'Blender', '3D 打印'],
      },
      infra: {
        word: '基础设施', line: '由智能体运行的家庭云', title: '我自己的 homelab',
        blurb: '我的 homelab 由 AI 智能体运行，它们有自己专属的一台服务器，掌控着其他机器、UniFi 网络和 Cloudflare。',
        points: ['能自己部署应用、修改网络、修复服务的智能体', 'Nginx Proxy Manager 和 CrowdSec 后面的自托管服务', '我的硬件项目要用到的 coturn 和 MQTT 服务器'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: '探索 HomeLab',
      },
      radio: {
        word: '无线', line: 'LoRa、ESP-NOW、MQTT 和 5G', title: '无线电与实时连接',
        blurb: '我用 LoRa 跑远距离，用 ESP-NOW 做快速的本地连接，用 MQTT 传遥测数据，用 WebRTC 通过蜂窝网络传实时视频。',
        points: ['Project June 上通过 5G 传输的三路 WebRTC 实时摄像头画面', '用 LoRa 远距离发文字，用 ESP-NOW 双向通话', 'OCR Reader 的 LoRaWAN 上行数据'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: '视频', line: '每个作品一部短片', title: '每个作品一部短片',
        blurb: '我用 DaVinci Resolve 为我的作品剪辑、调色，做成一部短片。',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['看 Project June 的制作过程'],
      },
      ui: {
        word: '设计', line: '界面和海报', title: '界面与海报',
        blurb: '我用 Figma 和 Spline 设计界面，用 Photoshop 做海报。',
        points: ['Project June 的操作控制台和 EMA 智能家居仪表盘', 'ELEC-F 项目海报'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA 智能家居界面'],
      },
      photo: {
        word: '摄影', line: '大多是旅行', title: '照片',
        blurb: '摄影让我能更多地发挥创意，我的照片大多是在新西兰、中国和欧洲旅行时拍的。',
        link: '查看所有相册',
      },
    },
  },

  lab: {
    tag: '基础设施',
    title: 'HomeLab',
    sub: '家里的五台机器，由 AI 智能体运行。',
    lead: '它们存着我的照片库和文件，运行着 Project June 和 LUMEN 用到的 MQTT 和 TURN 服务器，而 braven-agents 上的智能体管理着这一切，从容器到网络都包了。电费由太阳能上网电费抵扣来支付，这个网站本身则托管在 Vercel 上。',
    facts: [{ v: '5', l: '台机器' }, { v: '24 TB', l: '可用存储' }, { v: '38', l: '个自托管应用' }],
    cta: '探索 HomeLab',
  },

  photos: {
    title: '摄影',
    sub: '在新西兰、中国和欧洲拍的照片。',
    alt: '{album} 相册里的一张照片',
    albums: { nz: '新西兰', china: '中国', europe: '欧洲', highlights: '精选' },
    more: '查看所有相册',
  },

  contact: {
    title: '打个招呼吧。',
    email: '给我发邮件',
    all: '所有联系方式',
  },
};
export default zh;

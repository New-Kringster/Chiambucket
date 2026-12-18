import type { HomeCopy } from './en';

const zh: HomeCopy = {
  meta: {
    title: 'Braven Chiam | 硬件、软件与设计',
    description: 'Braven Chiam 的作品集。他是新加坡的工程专业学生，从电路板一路做到云端，作品包括一辆 5G 遥控车和一个水表读数器。',
    keywords: 'Braven Chiam, Chiambucket, OCR Reader, DrumNet, Project June, 5G 遥控车, BeadReader, Shebang, M5Stack, LoRA Messenger, ESP32, PCB 设计, KiCad, Onshape, Next.js, homelab, 摄影, 新加坡',
    ogDescription: '我从电路板一路做到云端，作品包括一个自成一体的水表读数器、一辆 5G 遥控车和一个私人电子书阅读器。',
    twitterTitle: 'Braven Chiam',
    twitterDescription: '我的项目包括一个在芯片上直接读数的水表摄像头、一辆 5G 遥控车和一个私人电子书阅读器。',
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
    line: '我是 Braven。我设计项目的硬件，也设计支撑它们的云端基础设施。',
    artAlt: '一幅清晨的画，灰绿色天空下，草坡上立着一棵石松，右边挂着低低的太阳',
    name: ['Braven', 'Chiam'],
    scroll: '下滑',
    annivTitle: 'Chiambucket 两岁啦',
    annivLine: '终于归档好了！2024 到 2026 年的所有版本',
    annivGo: '查看所有版本',
  },

  hello: {
    said: '我是南洋理工学院电子与计算机工程专业的三年级学生。我是从拆一台坏掉的收音机、看它怎么工作开始的，现在我会设计电路板、写固件、做网页应用，还自己运行它们所在的 homelab。',
    layersTitle: '从芯片到云端',
    layers: [
      { name: '固件', line: '我为 ESP32、Arduino 和 M5Stack 开发板写 C 和 C++，合适的时候也会用 MicroPython。' },
      { name: '硬件', line: '我在 KiCad 里画原理图、布电路板，然后在家里焊接，连很小的 SMD 元件也自己焊。' },
      { name: '软件', line: '我用 Next.js 和 TypeScript 做网页应用，还有在 Docker 里运行的小型 Python 服务器。' },
      { name: '基础设施', line: '我的项目都跑在我自己的 homelab 上，服务器、Docker 和 UniFi 网络都由 AI 智能体来照看，我不用操心。' },
      { name: '设计', line: '我在 Onshape 里建外壳模型，用 Blender 渲染，在 Figma 里设计界面，每做完一个作品就用 DaVinci Resolve 剪一部短片。' },
    ],
    complete: '完成',
  },

  flagships: {
    'proj-waterslop': {
      badge: '旗舰项目',
      sub: '电池供电的水表读数器',
      beats: [
        { title: '自主设计的四层电路板', text: '它以 ESP32-S3 和 OV2640 摄像头为核心，LoRa、电池充电和 LED 补光灯都在同一块板上。' },
        { title: '卡扣式外壳', text: '外壳用 Onshape 建模，两侧的卡扣一按就能合上，无需工具。' },
        { title: 'DrumNet 在芯片上运行', text: '自研的神经网络模型有 69.3 万个参数，能在芯片上高效运行，降低能耗。' },
      ],
      kind: '学校项目',
      lead: '这款水表读数器搭载 ESP32-S3 和我自己训练的神经网络 DrumNet，从拍照到读出示数只需不到两秒。读数通过 LoRaWAN 发往远端网关保存。',
      stats: [{ v: '693K', l: '参数的模型' }, { v: '~2 秒', l: '每次读数' }, { v: '4 层', l: '定制 PCB' }, { v: 'LoRaWAN', l: '低功耗连接' }],
      posterAlt: 'OCR Reader 的海报：DrumNet，一套完全垂直整合的 OCR 水表方案，以及电路板',
      extra: '打开报告',
    },
    'proj-june': {
      badge: '精选硬件作品',
      sub: '只要有手机信号就能开的遥控车',
      beats: [
        { title: '三路实时画面', text: '三部手机朝不同方向拍摄，通过 WebRTC 把画面传到我的控制台。其中两部还兼作小车的 5G 热点。' },
        { title: '丰富的遥测数据', text: 'GPS 数据和温度、湿度、光照读数通过 MQTT 每秒发送约十次。' },
        { title: '用 Xbox 手柄操控', text: '我在网页控制台上用 Xbox 手柄开它，指令经过我的服务器以 MQTT 发出，视频经过我自己的 TURN 服务器传回来，在 8 公里外也只慢大约一秒。' },
      ],
      kind: '个人项目',
      lead: '通过移动网络，我在世界各地都能遥控这辆车。车上还有不少有趣的功能，开起来更好玩。',
      stats: [{ v: '3', l: '路实时视频' }, { v: '5G', l: '蜂窝网络连接' }, { v: '8+', l: '个板载传感器' }, { v: '3 周', l: '从构思到上路' }],
      posterAlt: 'Project June：遥控车扬起尘土，旁边是它的驾驶控制台和一个 Xbox 手柄',
      extra: '看制作过程',
    },
    'proj-pip': {
      badge: '精选软件作品',
      sub: '由 DeepSeek DSH 驱动的桌面智能体，功能丰富！',
      beats: [
        { title: '在屏幕上标注', text: 'Pip 可以在屏幕的任意位置画图、写字，直接指给你看。' },
        { title: '它会自己做应用', text: 'Pip 既能编写在平板本地运行的 Lua 脚本，也能开发完整的全栈网页应用，串流到平板上。有了这套工具，想做什么都可以。' },
        { title: '管理你的智能体', text: '下拉顶部的胶囊条即可打开 Spotlight 栏。滑动切换智能体，打字就能和它们聊天。你可以同时管理多个智能体。' },
      ],
      kind: '实习项目，M5Stack',
      lead: 'Pip 运行在 M5Stack Tab5 上。借助 DeepSeek Harness，它能操作电脑浏览网页，还能开发调用 Tab5 传感器和外设的应用。',
      stats: [{ v: '106 秒', l: '做出一个计时器应用' }, { v: 'Lua', l: '原生小程序' }, { v: 'Docker', l: '网页小程序' }, { v: '1 个桌面', l: '每个对话都有' }],
      posterAlt: 'Pip，一只带着灯泡的青色桌面宠物，在 M5Stack Tab5 上',
    },
  },
  card: {
    label: '{name}，{badge}',
    tools: '工具',
    read: '阅读文章',
  },

  june: {
    feeds: {
      left: { label: '左', phone: '手机 2' },
      center: { label: '前', phone: '手机 1' },
      right: { label: '右', phone: '手机 3' },
    },
    live: '实时',
    tele: ['纬度', '经度', '卫星数', '温度', '湿度', '速度'],
    place: '位置',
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
    sub: '我做过的所有东西，有学校的，有实习时的，也有自己做的。',
    filters: '筛选项目',
    all: '全部',
    types: { personal: '个人', school: '学校', internship: '实习' },
    atM5: '在 M5Stack',
    flagship: '旗舰',
    highlight: '精选',
    read: '阅读',
    soon: '文章即将推出',
  },
  projects: {
    'proj-waterslop': { title: 'OCR Reader', blurb: '一个用电池供电、会读水表的摄像头，ESP32-S3 上的神经网络读出数字，通过 LoRaWAN 发出去的只有那个数字。' },
    'proj-june': { title: 'Project June', blurb: '一辆 5G 遥控车，车上三部手机把实时视频传到我的控制台，只要有信号，我在哪里都能用 Xbox 手柄开它。' },
    'proj-pip': { title: 'Pip', blurb: '一个跑在 M5Stack Tab5 上的桌面宠物，它的大脑是一套 AI 智能体框架，所以能操作浏览器，还能自己写应用。' },
    'proj-lidar': { title: 'Stack-chan LiDAR', blurb: 'Stack-chan 用舵机带着四个距离传感器扫过房间，再由它的摄像头给这些点上色，变成一份 3D 扫描。' },
    'proj-beadreader': { title: 'BeadReader', blurb: '一个给几个朋友用的私人电子书阅读器，大家用同一个访问码登录，还能实时看到彼此在读。' },
    'proj-pantry': { title: '食品保质期追踪器', blurb: '一个贴在冰箱门上的保质期追踪器，扫一下条形码，选好到期日期，屏幕就会告诉你该先吃什么。' },
    'proj-ruler': { title: '滚轮尺', blurb: '用 AtomS3R 和 Unit Scroll 搭的数字尺子，滚轮沿着什么滚，它就量什么。' },
    'proj-spotify': { title: 'Captain Spotify', blurb: 'Chain Captain 上的迷你 Spotify 播放器，看你怎么拿它，就显示专辑、队列或同步歌词。' },
    'proj-tab5spotify': { title: 'Tab5 Spotify', blurb: 'Tab5 上的 Spotify 正在播放屏幕，歌词会逐字亮起，有七种样式，从普通的歌词行到海报一样的大字。' },
    'proj-cadmouse': { title: '3D CAD 鼠标', blurb: '一个当作 Onshape 无线 3D 鼠标用的 M5Stack Capsule，你在手里转它，模型就跟着转。' },
    'proj-balancer': { title: '自平衡 Core', blurb: '一台不知怎么就能立在一个角上的 CoreS3，背上的 Roller485 转起来就是它的反作用轮。' },
    'proj-lora': { title: 'LoRA Messenger', blurb: '两台 ESP32 手持设备，用的是我最早的一块 PCB，通过 LoRa 发文字，通过 ESP-NOW 进行粗糙的双向语音。' },
    'proj-lumen': { title: 'LUMEN', blurb: '一个用 ESP32 声控的房间，Whisper 和 DeepSeek 把你说的话变成指令，再通过 MQTT 发出去。' },
    'proj-ema': { title: 'EMA 智能家居', blurb: '一个拿了 A 的团队智能家居项目，四个 BeagleBone Black 节点向一个实时 3D 仪表盘汇报。' },
    'proj-pandus': { title: 'Pandus 分配器', blurb: '我最早的学校项目，一台由 Arduino Uno 控制、六个部件 3D 打印而成的糖浆分配器。' },
    'proj-elecf': { title: 'ELEC-F 概念', blurb: '一个基于 M5Stack 的冷库警报器，有人被关在里面就会开始倒计时。' },
    'proj-kauli': { title: 'Kauli 概念', blurb: '我为一门沟通技巧课提出的产品概念，用 Blender 渲染。' },
    'proj-sol': { title: 'Series One Light', blurb: '一个受 ZeroMouse 启发的超轻游戏鼠标外壳，我想把它做到 20 克。' },
    'proj-copyboard': { title: 'Copy Board', blurb: '我用 KiCad 复刻了学校的开发板，因为原版没法带回家。' },
    'proj-mc': { title: 'Minecraft 实时地图', blurb: '一台跑在我 homelab 的 Docker 里的 Paper Minecraft 服务器，配有整个世界的实时 Dynmap。' },
    'proj-webdev': { title: '网页开发项目', blurb: '我最早能用的网站，是为网页课用 HTML 和 CSS 手写的。' },
  },


  bench: {
    title: '工作台上',
    sub: '上一篇文章之后我做的东西。',
    items: {
      shebang: {
        name: 'Shebang',
        status: '我的托管平台',
        what: '一个地方搞定登录、静态页面、文件托管、短链接，还有每个项目各一个数据库，都设置成让我的编程智能体能帮我发布。它开源的 MCP 客户端也在 npm 上。',
        stack: ['Next.js 16', '自托管 Supabase', 'Postgres', 'MCP', 'Docker'],
        link: 'GitHub 上的 shebang-mcp',
      },
      pip: {
        name: 'Pip',
        status: '进行中',
        what: '一个跑在 M5Stack Tab5 上的桌面伙伴，它和我家里的 AI 智能体对话，能在几个桌面之间切换，按需做小应用，甚至还会用摄像头偷看。',
        stack: ['ESP32-P4', 'M5Stack Tab5', 'PlatformIO', 'Lua', 'Python'],
      },
      ncir: {
        name: 'NCIR 测温演示',
        status: '固件',
        what: '在 M5Stack 屏幕上实时显示 NCIR 和 NCIR 2 传感器红外温度的演示。较新的那个不用厂商库，直接和传感器通信，而且同一套代码在 CoreS3 和经典的 Basic 上都能跑。',
        stack: ['M5Stack CoreS3', 'C++', 'I2C', 'PlatformIO'],
      },
      flashdeck: {
        name: 'Flashdeck',
        status: '工具',
        what: '一个放我固件的浏览器货架，能认出我插上的是哪块 ESP32，并烧录对应的版本，靠纯 Python 驱动，零依赖。',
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
        blurb: '我在 KiCad 里画原理图、布电路板，然后所有东西都自己焊，在家里回流焊的 SMD 元件也包括在内。',
        points: ['OCR Reader 的四层板，由 JLCPCB 制造', 'LoRA Messenger 的电路板，我最早的一块 PCB', '从零复刻学校的 ATmega328 开发板'],
        chips: ['KiCad', 'EAGLE', 'SMD 回流焊', '原理图绘制'],
        links: ['OCR Reader', 'LoRA Messenger'],
      },
      fw: {
        word: '固件', line: 'C、C++ 和 MicroPython', title: '我常用的微控制器',
        blurb: '我做的东西大多跑在微控制器上，固件用 PlatformIO 写 C 和 C++，想快速做原型时就用 MicroPython。',
        points: ['ESP32，任何无线项目我都默认用它', '急需屏幕和按键时就用 M5Stack 开发板', '简单一点的项目用 Arduino Uno 和 ATmega328', '更大的项目需要完整 Linux 时就用 BeagleBone Black'],
        chips: ['ESP32', 'M5Stack', 'Arduino', 'BeagleBone', 'PlatformIO', 'C / C++', 'MicroPython'],
        links: ['Project June', 'LUMEN'],
      },
      sw: {
        word: '软件', line: '网页应用和小型服务器', title: '网页应用与服务器',
        blurb: '我用 Next.js 和 TypeScript 做网页应用，也写跑在 Docker 里的小型 Python 服务器。',
        points: ['BeadReader，基于 Next.js、Supabase 和 Cloudflare R2', 'LUMEN，一个把语音变成房间指令的 FastAPI 服务器', 'Shebang，我自己的托管平台', '这个网站，用 Next.js 写，托管在 Vercel 上'],
        chips: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Python', 'FastAPI', 'Docker'],
        links: ['BeadReader', 'LUMEN'],
      },
      cad: {
        word: '3D 与 CAD', line: '一次就装得上的外壳', title: '严丝合缝的外壳',
        blurb: '我在 Onshape 里建外壳和零件的模型，用 Blender 渲染，再不断 3D 打印，直到装得刚刚好。',
        points: ['OCR Reader 的无螺丝卡扣外壳', 'LoRA Messenger 的手持外壳', '六个部件的 Pandus 分配器机身，第一次打印就装上了'],
        chips: ['Onshape', 'Blender', '3D 打印'],
      },
      infra: {
        word: '基础设施', line: '由智能体运行的家庭云', title: '我自己的 homelab',
        blurb: '我的 homelab 由 AI 智能体运行，它们有自己专属的一台服务器，照看着其他机器、UniFi 网络和 Cloudflare。',
        points: ['能自己部署应用、修改网络、修复出问题的服务的智能体', 'Nginx Proxy Manager 和 CrowdSec 后面的自托管服务', '我的硬件项目依赖的 coturn 和 MQTT 服务器'],
        chips: ['Unraid', 'Docker', 'UniFi', 'Cloudflare', 'Nginx', 'Tailscale', 'Claude Code'],
        link: '探索 HomeLab',
      },
      radio: {
        word: '无线', line: 'LoRa、ESP-NOW、MQTT 和 5G', title: '无线电与实时连接',
        blurb: '需要距离时我用 LoRa，快速的本地连接用 ESP-NOW，遥测用 MQTT，通过 5G 传实时视频用 WebRTC。',
        points: ['Project June 上通过 5G 传输的三路 WebRTC 实时摄像头画面', '用 LoRa 远距离发文字，用 ESP-NOW 双向语音', 'OCR Reader 通过 LoRaWAN 发出的读数'],
        chips: ['LoRa', 'LoRaWAN', 'ESP-NOW', 'MQTT', 'WebRTC', '5G'],
      },
      video: {
        word: '视频', line: '每个作品一部短片', title: '每个作品一部短片',
        blurb: '作品做好之后，我会用 DaVinci Resolve 为它剪辑、调色，做成一部短片。',
        chips: ['DaVinci Resolve', 'Premiere Pro'],
        links: ['看 Project June 的制作过程'],
      },
      ui: {
        word: '设计', line: '界面和海报', title: '界面与海报',
        blurb: '我用 Figma 和 Spline 设计仪表盘和界面，用 Photoshop 做海报。',
        points: ['Project June 的驾驶控制台和 EMA 智能家居仪表盘', 'ELEC-F 项目海报'],
        chips: ['Figma', 'Spline', 'Photoshop'],
        links: ['EMA 智能家居界面'],
      },
      photo: {
        word: '摄影', line: '大多是旅行', title: '照片',
        blurb: '摄影是我离开电路之外最爱的创意出口，我的照片大多是在新西兰、中国和欧洲旅行时拍的。',
        link: '查看所有相册',
      },
    },
  },

  lab: {
    tag: '基础设施',
    title: 'HomeLab',
    sub: '为我需要云服务的项目提供支持。',
    lead: '我的项目所需的服务都在这里运行。这里也是我的 AI 智能体的家，环境和工具一应俱全，我需要什么，它们就能做什么。',
    facts: [{ v: '5', l: '台机器' }, { v: '24 TB', l: '可用存储' }, { v: '38', l: '个自托管应用' }],
    cta: '探索 HomeLab',
  },

  photos: {
    title: '摄影',
    sub: '来自新西兰、中国和欧洲。',
    alt: '{album} 相册里的一张照片',
    albums: { nz: '新西兰', china: '中国', europe: '欧洲', highlights: '精选' },
    more: '查看所有相册',
  },

  contact: {
    title: '打个招呼吧。',
    email: '给我发邮件',
    all: '联系我',
  },
};
export default zh;

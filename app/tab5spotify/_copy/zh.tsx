import type { Tab5SpotifyCopy } from './en';

const LRCLIB = <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>;

const zh: Tab5SpotifyCopy = {
  meta: {
    title: 'Tab5 Spotify | Braven Chiam',
    description: 'Tab5 Spotify 把 M5Stack Tab5 变成 Spotify 的正在播放屏幕，有专辑封面、控制音乐的按钮，还有七种样式、逐字亮起的歌词。',
    ogDescription: '一个在 M5Stack Tab5 上做的 Spotify 正在播放屏幕，歌词会逐字亮起。',
  },
  ld: {
    headline: 'Tab5 Spotify',
    about: ['M5Stack Tab5', 'ESP32-P4', 'Spotify Web API', '同步歌词', 'LRCLIB'],
  },
  hero: {
    alt: '标题 Tab5 Spotify 和七种歌词样式的拼图，旁边是白色支架上的 Tab5，屏幕被歌词里的一个单词占满',
    back: '返回项目',
    tag: '实习项目',
    title: <>Tab5 <em>Spotify</em></>,
    lead: '我把一个 M5Stack Tab5 做成了放在桌上的正在播放屏幕，歌词会跟着歌曲逐字亮起。',
    builtWith: '使用工具',
    /** the key links: GitHub, Flashdeck */
    links: ['GitHub', '烧录固件'],
    meta: '2026 年 12 月，M5Stack 实习项目。M5Stack Tab5、Spotify Web API、LRCLIB、C++。',
  },
  chapters: '章节',
  /** the chapter rail, by section id */
  rail: {
    intro: '这是什么', player: '播放器', lyrics: '歌词', need: '需要什么',
    setup: '设置', trouble: '出问题了', share: '分享', limits: '一些限制',
  },
  intro: {
    h: '这是什么',
    p1: '我想在桌上放一块屏幕，显示 Spotify 正在播什么，并且让歌词跟着歌曲逐字亮起。Tab5 是 M5Stack 的一个小设备，有一块 5 英寸的触摸屏，大到可以放下专辑封面、按钮，还有隔着房间都能看清的歌词。',
    p2: '它自己通过 Wi-Fi 和 Spotify 通信，所以设置好之后，不需要电脑，也不需要在哪里开着应用。不管你在手机、笔记本还是音箱上播放，它都会跟着走。',
  },
  player: {
    h: '播放器',
    alt: 'Tab5 正在播放 MacBook 上的 Malcolm Todd 的 Sweet Boy，屏幕上有封面、歌名和正在唱的两行歌词',
    p1: '主界面显示专辑封面，旁边是正在播放的设备、歌名、歌手和一条进度条。背景的颜色取自封面，所以每张专辑都有自己的样子。',
    p2: '进度条的正上方是正在唱的那一行，和用小一点的字显示的下一行，这样不用打开完整的歌词也能跟着唱。',
    h2: '按钮和其他语言',
    alt2: '播放器显示着一个韩文歌名，封面是夜空',
    p3: '按钮负责播放、暂停和切歌，点一下进度条就会跳到歌曲的那个位置。',
    p4: '韩文或日文的歌名和歌词也能正常显示，就像这张图里的一样。',
  },
  lyrics: {
    h: '歌词',
    p1: <>按下 <b>Lyrics</b> 之后，歌词会铺满整个屏幕，每个字唱到的时候就会亮起来。一共有七种样式，从普通的滚动列表到海报一样的大字都有。每首歌会自己选一种样式，直到你点屏幕换掉它，找到喜欢的之后，它会一直用在后面的歌上。</>,
    grid: '七种样式同时播放 Red Velvet 的 Red Flavor',
    p2: '这里有其中三种的特写，每种配的是不同的歌。',
    /** the three styles shown up close, in order: Classic, Brutal, Mix */
    styles: [
      {
        h: 'Classic',
        alt: 'Classic 样式，播放的是 Bleachers 的 Merry Christmas, Please Don’t Call，正在唱的那一行是白色的',
        p: 'Classic 看起来像 Spotify 自己的歌词界面，歌词行在封面颜色的背景上，正在唱的那一行逐字亮起。这里播放的是 Bleachers 的 Merry Christmas, Please Don’t Call。',
      },
      {
        h: 'Brutal',
        alt: 'Brutal 样式，播放的是 JVKE 的 Her，大字一个一个出现在不断变化的颜色上',
        p: 'Brutal 会把超大的小写单词砸到屏幕上，一直冲出边缘，正在唱的字后面有一个色块，遇到拖长的字还会拉近镜头。这里播放的是 JVKE 的 Her。',
      },
      {
        h: 'Mix',
        alt: 'Mix 样式，播放的是 Nozomi Kitay 和 GAL D 的 Moshi Moshi，日文歌词，当前的字用黄色高亮',
        p: 'Mix 把其他样式混在了一起，每个字都以另一种样式的字体和动作出现。这里播放的是 Nozomi Kitay 和 GAL D 的 Moshi Moshi，唱的是日文。',
      },
    ],
    p3: <>歌词来自 {LRCLIB}，一个免费开放的歌词库，因为 Spotify 不会把自己的歌词分享给其他应用。如果某首歌不在里面，屏幕会告诉你。</>,
  },
  need: {
    h: '需要什么',
    items: [
      '一个 M5Stack Tab5，一根 USB-C 数据线，还有一台装有 Chrome 或 Edge 的电脑，用来安装固件。',
      <>一个 Spotify <b>Premium</b> 账号，因为 Spotify 要求这类应用必须用 Premium。</>,
      '一部和 Tab5 连着同一个 Wi-Fi 的手机或电脑，用来做一次性的设置。',
    ],
  },
  setup: {
    h: '设置',
    p: '设置大约要五分钟，第一步之后的所有操作都在手机或笔记本上进行。',
    /** the title of the Flashdeck install card in the first step */
    embed: '安装 Tab5 Spotify 固件',
    install: {
      h: '安装固件',
      p: <>用 USB-C 线把 Tab5 接到电脑上，在 Chrome 或 Edge 里按下面卡片上的 <b>Connect WebSerial</b>，就能直接在浏览器里从 <a href="https://flashdeck.shebang.pro/tab5-spotify" target="_blank" rel="noopener">Flashdeck</a> 安装固件，大约一分钟。如果想自己编译，源代码在 <a href="https://github.com/New-Kringster/Tab5Spotify" target="_blank" rel="noopener">GitHub</a> 上。</>,
    },
    wifi: {
      h: '连上你的 Wi-Fi',
      p1: '第一次启动时，Tab5 会自己建一个小小的 Wi-Fi 网络，并显示一个用来加入的二维码。',
      screenAlt: 'Tab5 的 Wi-Fi 界面，有三个步骤、一个二维码、网络名称和密码',
      p2: <>用手机相机扫这个码，设置页面就会打开，在那里选你家的 Wi-Fi，输入密码，再按 <b>Save and connect</b>。</>,
      phoneAlt: '手机上的设置页面，要求填写 Wi-Fi 网络和密码',
    },
    page: {
      h: '打开设置页面',
      p: <>连上你的 Wi-Fi 之后，Tab5 会再显示一个二维码。在连着同一个 Wi-Fi 的手机或电脑上打开它，页面会带你完成剩下的步骤。如果想先看看它是什么样子，<b>Try the demo</b> 会播放两首编出来的歌，不需要 Spotify 账号。</>,
      screenAlt: 'Tab5 的 Set up Spotify 界面，有一个二维码和一个 Try the demo 按钮',
      pageAlt: '设置页面，要求填写 Spotify 的 Client ID',
    },
    app: {
      h: '创建你自己的 Spotify 应用',
      p: '要让 Tab5 和 Spotify 通信，你得在 Spotify 的开发者后台里把它注册成一个应用，听起来好像很麻烦，其实只是填一张很短的表。',
      steps: [
        <>打开 <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>，用你的 Spotify 账号登录，然后按 <b>Create app</b>。</>,
        '名称和描述随便填。',
        <>在 <b>Redirect URIs</b> 下面，原样粘贴 <code>http://127.0.0.1:8888/callback</code>，然后按 <b>Add</b>。</>,
        <>勾选 <b>Web API</b>，同意条款，然后按 <b>Save</b>。</>,
      ],
      formAlt: 'Spotify 的 Create app 表单里 Redirect URIs、API 和条款的部分，已经填好',
      p2: <>Spotify 接着会显示这个应用的页面，你从页面顶部复制 <b>Client ID</b>。</>,
    },
    login: {
      h: '登录',
      p1: <>回到设置页面，粘贴 Client ID，按 <b>Save Client ID</b>，下面就会出现 <b>Log in</b> 部分。</>,
      loginAlt: '设置页面的 Log in 部分，有 Log in with Spotify 按钮',
      p2: <>按 <b>Log in with Spotify</b>，Spotify 请求授权时按 <b>Agree</b>。新打开的标签页最后会停在一个打不开的页面上，这是正常的，所以把这个标签页完整的地址复制下来，粘贴到设置页面的输入框里，再按 <b>Finish login</b>。</>,
      finishAlt: 'Log in 部分里已经粘贴了复制来的地址，可以完成登录了',
    },
    done: '现在在 Spotify 上播点东西，Tab5 几秒钟内就会跟上。它会记住你的 Wi-Fi 和登录信息，所以重启之后会直接回到音乐界面。',
    again: '如果以后还需要设置页面，点播放器右上角的齿轮，Tab5 就会再次显示它的二维码。在那里可以换 Wi-Fi、试用演示或者退出登录。',
    settingsAlt: 'Tab5 的 Settings 界面，有设置页面的二维码，以及 Back 和 Stop the demo 按钮',
  },
  trouble: {
    h: '出问题了怎么办',
    p1: <>如果 Tab5 显示 <b>Spotify Premium needed</b>，说明创建 Spotify 应用的那个账号没有 Premium。把那个账号升级就能解决，不过 Spotify 可能要过几个小时才会发现这个变化。</>,
    premiumAlt: '播放器显示 Spotify Premium needed，封面是空的',
    p2: <>如果它显示 <b>Spotify no longer has this app</b>，说明这个应用已经从开发者后台里删掉了，所以按第四步重新创建一个，再把它的 Client ID 粘贴到设置页面里。</>,
  },
  share: {
    h: '分享给朋友',
    p: <>有自己的 Tab5 的朋友可以用同样的方法安装。他们可以照着上面的步骤创建自己的 Spotify 应用，你也可以在应用后台的 <b>User Management</b> 里，最多再加五个人到你的应用里。</>,
  },
  limits: {
    h: '一些限制',
    items: [
      '拉丁字母、韩文和日文之外的文字，比如泰文或阿拉伯文，会显示成空框，而不是字母。',
      '安装新版本会清掉 Tab5 记住的内容，所以之后需要重新设置 Wi-Fi 和 Spotify。',
    ],
  },
};
export default zh;

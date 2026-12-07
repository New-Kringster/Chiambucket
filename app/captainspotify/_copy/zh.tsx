import type { CaptainSpotifyCopy } from './en';

const zh: CaptainSpotifyCopy = {
  meta: {
    title: 'Captain Spotify | Braven Chiam',
    description: 'Captain Spotify 把 M5Stack Chain Captain 变成一个可以在手里转动的迷你 Spotify 播放器：侧放时显示专辑，向左倾显示播放队列，向右倾显示同步歌词，按钮则负责播放、暂停和切歌。',
    ogDescription: '一个在 M5Stack Chain Captain 上做的迷你 Spotify 播放器，转一转就能换界面。',
  },
  ld: {
    headline: 'Captain Spotify',
    about: ['M5Stack Chain Captain', 'ESP32-S3', 'Spotify Web API', '同步歌词', 'LRCLIB'],
  },
  hero: {
    alt: '笔记本电脑上的 Chain Captain，屏幕显示 Bleachers 的封面，这首歌也正在后面的笔记本屏幕上播放',
    back: '返回项目',
    tag: '实习项目',
    title: <>Captain <em>Spotify</em></>,
    lead: '我把一个 M5Stack Chain Captain 做成了放在桌上的小小 Spotify 播放器。你在手里转一转，就能选它显示什么，再用它的按钮控制音乐。',
    builtWith: '使用工具',
    /** the key links: GitHub, Flashdeck, M5Burner */
    links: ['GitHub', '烧录固件', '用 M5Burner 安装'],
    meta: '2026 年 12 月，M5Stack 实习项目。M5Stack Chain Captain、Spotify Web API、LRCLIB、C++。',
  },
  chapters: '章节',
  /** the chapter rail, by section id */
  rail: {
    intro: '这是什么', turn: '三种拿法', album: '专辑', queue: '队列', lyrics: '歌词',
    need: '需要什么', setup: '设置', limits: '一些限制',
  },
  intro: {
    h: '这是什么',
    p1: '我想在桌上放个小东西，不用打开应用，就能看到 Spotify 正在播什么。Chain Captain 是一个手掌大小的控制器，有一块方形屏幕和四个按钮，里面还有运动传感器，所以它知道你是怎么拿着它的。Captain Spotify 就用上了这一点：转一转设备就能换显示的内容，按钮则控制音乐。',
    p2: '它自己通过 Wi-Fi 和 Spotify 通信，所以设置好之后，不需要电脑，也不需要在哪里开着应用。不管你在手机、笔记本还是音箱上播放，它都会跟着走。',
    /** Braven's own line above the Spotify player, then the player's title */
    song: '绝对神曲！',
    songTitle: 'Spotify 上 Bleachers 的 Merry Christmas, Please Don’t Call',
  },
  turn: {
    h: '三种拿法',
    p: '每种拿法，Captain 都会显示不同的界面，你一把它放在新的位置上，画面就会转正。在下面选一个姿势来转转看。',
  },
  /** the pose widget (PoseDial): one entry per pose, left to right */
  dial: {
    label: '三种姿势的 Chain Captain',
    credit: '这个小部件里的 Chain Captain 是 M5Stack 文档里的官方产品图。',
    poses: [
      { name: '向左倾', view: '队列', note: '接下来要播的歌在正在播的这首上面，你听过的在它下面。' },
      { name: '侧放', view: '专辑', note: '封面上有一张转动的唱片，下面是歌名和歌手，还有一条细细的进度条。' },
      { name: '向右倾', view: '歌词', note: '歌词跟着音乐的节奏走，背景是封面的颜色。' },
    ],
  },
  album: {
    h: '侧放：专辑',
    alt: '专辑界面：一张唱片从 Bleachers 的封面后面滑出来，开始转动',
    p1: 'Captain 侧着放，就像最上面照片里那样立着，它会显示专辑封面，后面有一张唱片滑出来。歌在播的时候唱片会转，暂停时又滑回去，歌名和歌手在下面，旁边有一条细细的进度条。如果歌名太长放不下，它会像 Spotify 应用里那样滚动显示。',
    p2: <>在这个界面里，<b>OK</b> 播放和暂停，<b>NEXT</b> 跳到下一首，<b>PREV</b> 回到上一首。</>,
  },
  queue: {
    h: '向左倾：队列',
    alt: '队列界面：一行行滑进来，然后高亮向上移到接下来的歌，再移回下面',
    p1: '向左倾的时候，屏幕会转正，显示你的播放队列：接下来要播的歌在上面，正在播的歌用绿色显示在中间，之前播过的在下面。',
    p2: <><b>NEXT</b> 把高亮往上移到后面的歌，<b>PREV</b> 往下移到前面的歌，按 <b>OK</b> 就会播放高亮的那首。</>,
    live: '在 Captain 上从队列里选歌',
  },
  lyrics: {
    h: '向右倾：歌词',
    alt: '歌词界面：歌曲播放时歌词一行行往上走，当前这一行是白色的',
    p1: '向右倾的时候就是歌词，和歌曲同步，样子像 Spotify 的歌词界面。正在唱的那一行是白色的，已经唱过的在上面渐渐变淡，背景的颜色取自专辑封面。',
    p2: <>这里 <b>OK</b> 还是播放和暂停，<b>NEXT</b> 或 <b>PREV</b> 可以让你往后或往前偷看几秒，然后再回到当前这一行。</>,
    p3: '下面的视频里，Captain 放在 Spotify 桌面应用旁边，两边同一时间显示的是同一行。',
    live: 'Captain 上的歌词和 Spotify 应用里的歌词一起走',
    p4: <>歌词来自 <a href="https://lrclib.net" target="_blank" rel="noopener">LRCLIB</a>，一个免费开放的歌词库，因为 Spotify 不会把自己的歌词分享给其他应用。如果某首歌不在里面，屏幕会告诉你。</>,
  },
  need: {
    h: '需要什么',
    items: [
      '一个 M5Stack Chain Captain，一根 USB-C 数据线，还有一台装有 Chrome 或 Edge 的电脑，用来安装固件。',
      <>一个 Spotify <b>Premium</b> 账号，因为 Spotify 只允许 Premium 账号创建这里需要的开发者应用，控制播放也需要 Premium。</>,
      '一部和 Captain 连着同一个 Wi-Fi 的手机或电脑，用来做一次性的设置。',
    ],
  },
  setup: {
    h: '设置',
    p: '设置大约要五分钟，第一步之后的所有操作都在手机或笔记本上进行。',
    /** the title of the Flashdeck install card in the first step */
    embed: '安装 Captain Spotify 固件',
    install: {
      h: '安装固件',
      p: <>用 USB-C 线把 Chain Captain 接到电脑上，在 Chrome 或 Edge 里按下面卡片上的 <b>Connect WebSerial</b>，就能直接在浏览器里从 <a href="https://flashdeck.shebang.pro/captain-spotify" target="_blank" rel="noopener">Flashdeck</a> 安装固件。你也可以用 <a href="https://burner.m5stack.com/developers/2125797281419276290" target="_blank" rel="noopener">M5Burner</a> 安装，如果想自己编译，源代码在 <a href="https://github.com/New-Kringster/CaptainSpotify" target="_blank" rel="noopener">GitHub</a> 上。</>,
    },
    wifi: {
      h: '连上你的 Wi-Fi',
      p1: <>第一次启动时，Captain 会自己建一个小小的 Wi-Fi 网络，名字是 <code>Captain-Spotify-</code> 加四个字符，并显示一个用来加入的二维码。</>,
      screenAlt: 'Captain 的设置界面，有二维码、网络名称和密码',
      p2: <>用手机相机扫这个码，手机就会加入这个网络并打开设置页面，在那里输入你家的 Wi-Fi 名称和密码，再按 <b>Save and connect</b>。</>,
      phoneAlt: '手机上的设置页面，要求填写 Wi-Fi 网络和密码',
    },
    page: {
      h: '打开设置页面',
      p: '连上你的 Wi-Fi 之后，Captain 会再显示一个二维码，上面是它在你网络里的地址。在连着同一个 Wi-Fi 的手机或电脑上打开这个地址，页面会带你完成剩下的步骤。',
      photoAlt: 'Captain 显示着二维码和设置页面的地址',
      pageAlt: '设置页面，要求填写 Spotify 的 Client ID',
    },
    app: {
      h: '创建你自己的 Spotify 应用',
      p: 'Spotify 要求每个这样的设备都要在 Spotify 的开发者后台里有自己的应用，听起来好像很麻烦，其实只是填一张很短的表。',
      steps: [
        <>打开 <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a>，用你的 Spotify 账号登录，然后按 <b>Create app</b>。</>,
        '名称和描述随便填。我的叫 Captainify。',
        <>在 <b>Redirect URIs</b> 下面，原样粘贴 <code>http://127.0.0.1:8888/callback</code>，然后按 <b>Add</b>。</>,
        <>勾选 <b>Web API</b>，同意条款，然后按 <b>Save</b>。</>,
      ],
      formAlt: 'Spotify 的 Create app 表单，已经加上了重定向地址并勾选了 Web API',
      p2: <>Spotify 接着会显示这个应用的页面，你从页面顶部复制 <b>Client ID</b>。</>,
      idAlt: 'Spotify 开发者后台里新应用的页面，顶部是 Client ID',
    },
    login: {
      h: '登录',
      p1: <>回到 Captain 的设置页面，粘贴 Client ID，按 <b>Save Client ID</b>，下面就会出现 <b>Log in</b> 部分。</>,
      loginAlt: '保存 Client ID 之后的设置页面，显示着 Log in with Spotify 按钮',
      p2: <>按 <b>Log in with Spotify</b>，Spotify 会问你是否允许你的应用查看你在播放什么、控制播放，按 <b>Agree</b> 就好。</>,
      agreeAlt: 'Spotify 请求授权连接这个应用',
      p3: '这个标签页最后会停在一个打不开的页面上，这是正常的，因为那个地址指回的是你自己的电脑。把这个标签页完整的地址从地址栏里复制下来。',
      addressAlt: '浏览器地址栏，显示以 127.0.0.1:8888/callback 开头的地址',
      p4: <>把它粘贴到设置页面的输入框里，按 <b>Finish login</b>。</>,
      finishAlt: '设置页面里已经粘贴了复制来的地址，可以完成登录了',
    },
    done: '这样就好了。在任何地方用 Spotify 播点东西，Captain 几秒钟内就会跟上，而且它会记住你的 Wi-Fi 和登录信息，所以重启之后会直接回到音乐界面。',
    again: <>如果以后还需要设置页面，按红色的 <b>ON/HOME</b> 按钮，Captain 就会用二维码显示它的地址。页面上还有一个 <b>Try the demo</b> 按钮，会播放编出来的歌，没有 Spotify 账号也能拿来展示，另外还有一个 <b>Log out</b> 按钮。</>,
  },
  limits: {
    h: '一些限制',
    items: [
      'Spotify 没法直接跳到队列里的某一首，所以选第三首就会往后切三次，选一首你之前播过的歌，则会从它所在的专辑或歌单里重新播放。',
      '日文、韩文这类文字的标题暂时显示不出来，因为设备上的字体只包含拉丁字母。',
      '不在 LRCLIB 里的歌，会在歌词的位置显示“No lyrics for this song”。',
    ],
    photoAlt: 'Chain Captain 显示着 Bleachers 的封面，前面的笔记本正在播放同一首歌',
  },
};
export default zh;

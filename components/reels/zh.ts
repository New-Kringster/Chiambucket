/* The words for the project summary clips (components/ProjectReel.tsx): the
   play button's labels, and the points shown over each clip, one per shot, in
   clip order. A clip's shot count lives in its build, so a project's list must
   stay as long as its clip has shots. */
import type { ReelCopy } from './en';
const zh: ReelCopy = {
  /** the play button's aria-label before and while the clip plays */
  play: '播放{title}视频',
  stop: '停止播放{title}视频',
  /** the note shown when the browser won't start videos by themselves (components/AutoplayNote.tsx) */
  autoplay: {
    ios: '这台设备拦截了自动播放。想打开的话，请前往“设置”>“无障碍”>“动态效果”>“自动播放视频预览”，如果开着“低电量模式”，也要把它关掉。',
    other: '这个浏览器拦截了自动播放，所以视频只会显示静态图片。',
    close: '关闭',
  },
  points: {
    'proj-waterslop': ['KiCad 里的四层板', '不用螺丝的卡扣外壳', '在芯片上读数字', '用 Cardputer 来设置', '用模拟水表训练'],
    'proj-june': ['三部手机 5G 实时直播', '用我的网页控制台驾驶', 'GPS 和传感器回传数据', '激光和蜂鸣器听指令', '8 公里外只慢约一秒'],
    'proj-pip': ['在屏幕上指给你看', '自己做应用', '每个对话一个桌面', '陪你玩井字棋', '每个助手智能体都有自己的 Pip'],
    'proj-lidar': ['四个传感器扫过房间', '转到哪里扫描就填到哪里', '在浏览器里随意旋转', '68,206 个点，全彩'],
    'proj-beadreader': ['给几个朋友的私人阅读器', '它记得你读到哪一页', '实时看谁在读', '每位读者各自的内容限制'],
    'proj-pantry': ['扫条形码', '选到期日期', '看该先吃什么'],
    'proj-ruler': ['滚轮沿着任何东西滚', '边滚边测量', '长度显示在屏幕上'],
    'proj-spotify': ['转一转就换界面', '向左倾是队列', '歌词跟着歌走'],
    'proj-cadmouse': ['Onshape 的无线 3D 鼠标', '你转它，模型就转', '放大看细节'],
    'proj-balancer': ['松手它也不倒', '飞轮接住每一次倾倒', '通过 Wi-Fi 实时调参'],
    'proj-lumen': ['用平常的话说', 'Whisper 和 DeepSeek 来解析', '房间随之响应'],
    'proj-ema': ['实时智能家居仪表盘', '在浏览器里开关灯', '3D 房间同步变化'],
  },
};
export default zh;

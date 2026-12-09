// 小果冻 · 庄园档案 —— 直播记录
//
// 收录原则（页面也会展示）：
//   1. 只收录能找到切片 / 回放的直播；
//   2. 2026 年起的场次尽量完整，更早的场次难以考据，只保留有切片的；
//   3. 歌单只记「直播里唱过的歌」，不追求完整。
//
// 结构：
//   streams[]  每场：
//     date        直播日期 YYYY-MM-DD
//     title       直播标题 / 主题
//     duration    时长（可留空）
//     special     特殊日期标记（如「生日回」「周年」「连麦活动」），普通场次留空
//     highlights  当天亮点，字符串数组
//     songs       这一场「他唱过」的歌：[{ title, artist, note }]
//     clips       切片：[{ label, href }]
//   favorites[] 他爱听的歌（个人歌单，不分场次）：[{ title, artist, note }]
//   events[]   特殊日期与大型活动（生日 / 登场纪念 / 转会 / 活动等）

window.LIVE = {
  updated: "2026-12",
  intro:
    "只收录能找到切片 / 回放的直播，以及 2026 年起的记录；更早的场次难以考据，暂不整理。有切片想补的，欢迎提供链接。",
  streams: [
    // 示例结构（把下面注释打开、改成真实内容即可）：
    // {
    //   date: "2026-11-20",
    //   title: "直播标题 / 主题",
    //   duration: "3 小时 20 分",
    //   special: "",
    //   highlights: ["亮点一", "亮点二"],
    //   songs: [{ title: "歌名", artist: "原唱", note: "副歌部分" }],
    //   clips: [{ label: "切片标题", href: "https://www.bilibili.com/video/BVxxxx" }],
    // },
  ],
  favorites: [
    // 他爱听的歌，一条一首：
    // { title: "歌名", artist: "歌手", note: "从哪知道的 / 为什么喜欢（可留空）" },
  ],
  events: [
    {
      date: "04-12",
      name: "生日",
      type: "纪念日",
      text: "2002 年 4 月 12 日出生。每年这天粉丝会做生日应援，直播里也常有生日环节。",
    },
    {
      date: "06-25",
      name: "IVL 登场纪念日",
      type: "纪念日",
      text: "2020 年 6 月 25 日首次登上 IVL 赛场；2026 年这天是登场六周年。",
    },
    {
      date: "2026-05-25",
      name: "转会北京 WBG",
      type: "事件",
      text: "官方宣布邹云辉（WBG_Jelly）加入北京 WBG 第五人格分部，征战 2026 IVL 夏季赛。",
    },
    {
      date: "2026-11-15",
      name: "IVL 首位 300 胜局求生者",
      type: "里程碑",
      text: "官方赛事微博宣布：小果冻成为 IVL 首位求生者个人胜局数达到 300 局的选手。",
    },
  ],
};

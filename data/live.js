// 小果冻 · 庄园档案 —— 直播记录
//
// 收录原则（页面也会展示）：
//   1. 只收录能找到切片 / 回放的直播；
//   2. 2026 年起的场次尽量完整，更早的场次难以考据，只保留有切片的；
//   3. 歌单不记日期，只记「唱过什么 / 爱听什么」。
//
// 结构：
//   streams[]   每场直播（带日期）：
//     date        直播日期 YYYY-MM-DD
//     title       直播标题 / 主题
//     duration    时长（可留空）
//     special     特殊日期标记（如「生日回」「周年」「连麦活动」），普通场次留空
//     highlights  当天亮点，字符串数组
//     clips       切片：[{ label, href }]
//   sung[]      他「唱过」的歌（不记日期，一条一首）
//   favorites[] 他「爱听」的歌（一条一首）
//   events[]    特殊日期与大型活动（生日 / 登场纪念 / 转会 / 活动等）

window.LIVE = {
  updated: "2026-12",
  intro:
    "只收录能找到切片 / 回放的直播，以及 2026 年起的记录；更早的场次难以考据，暂不整理。歌单不记日期，只记唱过什么、爱听什么。",
  streams: [
    // 示例结构（把下面注释打开、改成真实内容即可）：
    // {
    //   date: "2026-11-20",
    //   title: "直播标题 / 主题",
    //   duration: "3 小时 20 分",
    //   special: "",
    //   highlights: ["亮点一", "亮点二"],
    //   clips: [{ label: "切片标题", href: "https://www.bilibili.com/video/BVxxxx" }],
    // },
  ],
  // 他唱过的歌（不写日期）
  sung: [
    { title: "有点甜", artist: "汪苏泷、By2", note: "" },
    { title: "女孩", artist: "韦礼安", note: "" },
    { title: "雨爱", artist: "杨丞琳", note: "" },
    { title: "特别的人", artist: "方大同", note: "" },
    { title: "九张机", artist: "叶炫清", note: "" },
    { title: "如果可以", artist: "韦礼安", note: "" },
    { title: "同花顺", artist: "韦礼安", note: "" },
    { title: "心墙", artist: "郭静", note: "" },
  ],
  // 他爱听的歌（只记歌名，不追求歌手/场次细节）
  favorites: [
    { title: "一程山路", artist: "毛不易", note: "" },
    { title: "知我", artist: "国风堂、哦漏", note: "" },
    { title: "壁上观", artist: "刘宇", note: "" },
    { title: "追光者", artist: "岑宁儿", note: "" },
    { title: "盛夏的果实", artist: "莫文蔚", note: "" },
    { title: "不染", artist: "毛不易", note: "" },
    { title: "东北民谣", artist: "毛不易", note: "" },
    { title: "一荤一素", artist: "毛不易", note: "" },
    { title: "呓语", artist: "毛不易", note: "" },
  ],
  events: [
    {
      date: "04-12",
      name: "生日",
      type: "纪念日",
      text: "2002 年 4 月 12 日出生。每年这天粉丝会做生日应援；2026 年因为比赛冲突，没有开生日直播。",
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

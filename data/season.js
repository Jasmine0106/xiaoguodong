// 小果冻 · 庄园档案 —— 当前赛季栏目
//
// 站长的话：栏目先搭起来，内容还没想好，之后再定。
// 想填的时候改下面几个数组即可，页面会自动渲染；空着就显示「待补充」。

window.SEASON = {
  updated: "2026-12",
  // 赛季基本信息
  name: "2026 IVL 秋季赛",
  team: "北京 WBG 第五人格分部",
  phase: "常规赛",
  note: "当前赛季：2026 IVL 秋季赛，北京 WBG，常规赛阶段。数据会随赛程更新。",

  // 关键数据：[{ label: "上场局数", value: "12" }, ...]
  stats: [
    { label: "场次", value: "18" },
  ],

  // 赛程与比分：[{ date: "2026-10-10", opponent: "GG", score: "2:1", result: "胜" }, ...]
  schedule: [
    { date: "2026-10-02", opponent: "GR", score: "10:15", result: "败" },
    { date: "2026-10-03", opponent: "ACT", score: "16:16", result: "败" },
    { date: "2026-10-10", opponent: "DOU5", score: "13:11", result: "胜" },
    { date: "2026-10-17", opponent: "成都Wolves", score: "15:10", result: "胜" },
    { date: "2026-10-18", opponent: "成都GG", score: "13:12", result: "败" },
    { date: "2026-10-23", opponent: "FPX.ZQ", score: "6:10", result: "败" },
    { date: "2026-10-25", opponent: "MRC", score: "16:16", result: "败" },
    { date: "2026-10-30", opponent: "TE", score: "14:10", result: "胜" },
    { date: "2026-11-01", opponent: "ASC", score: "15:12", result: "胜" },
    { date: "2026-11-07", opponent: "MRC", score: "13:12", result: "胜" },
    { date: "2026-11-08", opponent: "FPX.ZQ", score: "13:11", result: "胜" },
    { date: "2026-11-13", opponent: "DOU5", score: "11:13", result: "败" },
    { date: "2026-11-15", opponent: "成都GG", score: "14:10", result: "胜" },
    { date: "2026-11-21", opponent: "ASC", score: "16:10", result: "胜" },
    { date: "2026-11-22", opponent: "ACT", score: "16:16", result: "败" },
    { date: "2026-11-28", opponent: "成都Wolves", score: "6:11", result: "败" },
    { date: "2026-12-04", opponent: "TE", score: "11:15", result: "败" },
    { date: "2026-12-05", opponent: "GR", score: "8:17", result: "败" },
    { date: "2026-12-31", opponent: "成都 Wolves", score: "—", result: "待赛" },
  ],

  // 赛季看点 / 想记录的东西：[{ title: "标题", text: "一两句话" }, ...]
    highlights: [
    { title: "胜者组席位的最后一战", text: "2026 秋季赛常规赛末段，WBG 遭遇四连败，胜场数与身后队伍持平，胜者组席位一度要看其他场次的赛果。决定席位的关键一战，朱雀（FPX.ZQ）在大分与小分上都占据领先，优势已经很大——最后一局里，求生者只要跑出一个、且监管者抓到一个人，比赛就能拿下；小果冻就是在这个时候开播，直播间人数一度达到 2 万+。最终 WBG 以常规赛第 4 名进入胜者组，总决赛首轮（12 月 31 日）对阵成都 Wolves。" },
  ],
};
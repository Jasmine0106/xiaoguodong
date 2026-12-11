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
  ],

  // 赛季看点 / 想记录的东西：[{ title: "标题", text: "一两句话" }, ...]
    highlights: [
    { title: "惊险进胜者组", text: "2026 秋季赛常规赛收官阶段，队伍遭遇四连败，胜场被后面几支队伍追平；只有在后几队同时输球的情况下，他们才能进胜者组——结果那几场对手都输了，WBG 因此侥幸拿到第 4 名进入胜者组。总决赛首轮 12 月 31 日对阵成都 Wolves。" },
    { title: "朱雀四跑，胜者组落定", text: "最后一轮，队伍能不能进胜者组要看朱雀（FPX.ZQ）那场的结果；朱雀因缘巧合之下打出了一记四跑，胜者组资格基本就此确定——不过那场还没完，朱雀还有一整个大局要打。四跑之后他才开播，直播间人数冲到 2 万+。" },
  ],
};
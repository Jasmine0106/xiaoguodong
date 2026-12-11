// 小果冻 · 庄园档案 —— 生涯数据（时间线 / 荣誉 / 赛事记录）
// 来源：第五人格 BWIKI 选手页、官方微博公告、虎扑转会贴。成绩缺项按原始资料保留。

window.CAREER = {
  updated: "2026-12",

  stats: [
    { value: 5, label: "冠军", note: "COAⅤ + 四座 IVL" },
    { value: 304, label: "IVL 胜局", note: "联赛首位 300 胜求生者，现已 304 胜" },
    { value: 6, label: "IVL 征战", note: "2020 — 至今", suffix: "年" },
    { value: 31, label: "赛事记录", note: "含 COA / IVL / 其他" },
  ],

  timeline: [
    {
      date: "2020-06-06",
      title: "以 Wolves_Jelly 的身份加入成都 Wolves",
      text: "从路人局走进职业体系，成为成都 Wolves 的求生者。ID 沿用至今的「Jelly」。",
      gold: false,
    },
    {
      date: "2020-06-25",
      title: "首次登上 IVL 赛场",
      text: "这一天后来被官方写成「登场六周年」的起点——2020.6.25 到 2026.6.25。",
      gold: false,
    },
    {
      date: "2021",
      title: "IVL 夏季赛、秋季赛双冠",
      text: "随成都 Wolves 连拿两个赛季总冠军；秋季赛同时收下常规赛求生者 MVP 与总决赛 FMVP。",
      gold: true,
    },
    {
      date: "2022",
      title: "深渊的呼唤 Ⅴ（COAⅤ）夺冠",
      text: "随成都 Wolves 拿下深渊冠军；与 2021 年夏季赛、秋季赛两座联赛冠军连在一起，成为连续三次登顶的「三冠」。",
      gold: true,
    },
    {
      date: "2022-07-29",
      title: "「响彻 IVL 的 78 分钟」",
      text: "单排上分等了 78 分钟才等到第一班车，直播间因此涌入一堆慕名而来的观众。",
      gold: false,
    },
    {
      date: "2023",
      title: "IVL 秋季赛再夺冠军",
      text: "第三座 IVL 冠军，也是加盟 WBG 之前的最后一座联赛冠军。",
      gold: true,
    },
    {
      date: "2025",
      title: "IVL 夏季赛冠军",
      text: "第四座 IVL 冠军；同年在电竞上海大师赛中打进四强。",
      gold: true,
    },
    {
      date: "2026-05-25",
      title: "转会北京 WBG",
      text: "告别效力六年的成都 Wolves，官方公告中他被称作「五冠指挥」。",
      gold: false,
    },
    {
      date: "2026",
      title: "WBG 首季：常规赛最佳指挥位",
      text: "2026 IVL 夏季赛随 WBG 打进总决赛、获得季军，个人收获常规赛最佳指挥位。",
      gold: false,
    },
    {
      date: "2026-11-15",
      title: "IVL 首位 300 胜局求生者",
      text: "官方公告：小果冻成为 IVL 首位求生者个人胜局数达到 300 局的选手。",
      gold: true,
    },
  ],

  titles: [
    { event: "深渊的呼唤 Ⅴ（COAⅤ）", team: "成都 Wolves", note: "深渊冠军" },
    { event: "2021 IVL 夏季赛", team: "成都 Wolves", note: "联赛冠军" },
    { event: "2021 IVL 秋季赛", team: "成都 Wolves", note: "联赛冠军" },
    { event: "2023 IVL 秋季赛", team: "成都 Wolves", note: "联赛冠军" },
    { event: "2025 IVL 夏季赛", team: "成都 Wolves", note: "联赛冠军" },
  ],

  runnerUps: [
    { event: "深渊的呼唤 Ⅷ（COAⅧ）", team: "成都 Wolves", note: "亚军" },
    { event: "2022 IVL 秋季赛", team: "成都 Wolves", note: "总决赛亚军" },
    { event: "2024 IVL 秋季赛", team: "成都 Wolves", note: "总决赛亚军" },
    { event: "2024 重庆电子竞技大赛 · 第五人格项目", team: "成都 Wolves", note: "亚军" },
  ],

  personal: [
    { year: "2021", text: "<strong>2021 IVL 秋季赛</strong> 常规赛求生者 MVP" },
    { year: "2021", text: "<strong>2021 IVL 秋季赛</strong> 总决赛 FMVP" },
    { year: "2026", text: "<strong>2026 IVL 夏季赛</strong> 常规赛最佳指挥位" },
    { year: "首位", text: "IVL 首位个人胜局数达到 <strong>100 局</strong> 的选手" },
    { year: "首位", text: "IVL 首位个人胜局数达到 <strong>200 局</strong> 的选手" },
    { year: "2026", text: "IVL 首位个人胜局数达到 <strong>300 局</strong> 的求生者（2026-11-15）" },
  ],

  // 赛事记录：按时间倒序，最后是 COA 与两项杯赛
  records: [
    { type: "ivl", time: "2026", event: "2026 IVL 夏季赛", stage: "总决赛", team: "北京 WBG", result: "季军" },
    { type: "ivl", time: "2026", event: "2026 IVL 夏季赛", stage: "常规赛", team: "北京 WBG", result: "第三名" },
    { type: "ivl", time: "2025", event: "2025 IVL 秋季赛", stage: "总决赛", team: "成都 Wolves", result: "季军" },
    { type: "ivl", time: "2025", event: "2025 IVL 秋季赛", stage: "常规赛", team: "成都 Wolves", result: "第三名" },
    { type: "ivl", time: "2025", event: "2025 IVL 夏季赛", stage: "总决赛", team: "成都 Wolves", result: "冠军" },
    { type: "ivl", time: "2025", event: "2025 IVL 夏季赛", stage: "常规赛", team: "成都 Wolves", result: "第二名" },
    { type: "ivl", time: "2024", event: "2024 IVL 秋季赛", stage: "总决赛", team: "成都 Wolves", result: "亚军" },
    { type: "ivl", time: "2024", event: "2024 IVL 秋季赛", stage: "常规赛", team: "成都 Wolves", result: "第二名" },
    { type: "ivl", time: "2024", event: "2024 IVL 夏季赛", stage: "常规赛", team: "成都 Wolves", result: "第八名" },
    { type: "ivl", time: "2023", event: "2023 IVL 秋季赛", stage: "总决赛", team: "成都 Wolves", result: "冠军" },
    { type: "ivl", time: "2023", event: "2023 IVL 秋季赛", stage: "常规赛", team: "成都 Wolves", result: "第二名" },
    { type: "ivl", time: "2023", event: "2023 IVL 夏季赛", stage: "总决赛", team: "成都 Wolves", result: "第五名" },
    { type: "ivl", time: "2023", event: "2023 IVL 夏季赛", stage: "常规赛", team: "成都 Wolves", result: "第五名" },
    { type: "ivl", time: "2022", event: "2022 IVL 秋季赛", stage: "总决赛", team: "成都 Wolves", result: "亚军" },
    { type: "ivl", time: "2022", event: "2022 IVL 秋季赛", stage: "常规赛", team: "成都 Wolves", result: "第一名" },
    { type: "ivl", time: "2022", event: "2022 IVL 夏季赛", stage: "总决赛", team: "成都 Wolves", result: "第五名" },
    { type: "ivl", time: "2022", event: "2022 IVL 夏季赛", stage: "常规赛", team: "成都 Wolves", result: "第二名" },
    { type: "ivl", time: "2021", event: "2021 IVL 秋季赛", stage: "总决赛", team: "成都 Wolves", result: "冠军" },
    { type: "ivl", time: "2021", event: "2021 IVL 秋季赛", stage: "常规赛", team: "成都 Wolves", result: "第一名" },
    { type: "ivl", time: "2021", event: "2021 IVL 夏季赛", stage: "总决赛", team: "成都 Wolves", result: "冠军" },
    { type: "ivl", time: "2021", event: "2021 IVL 夏季赛", stage: "常规赛", team: "成都 Wolves", result: "第四名" },
    { type: "ivl", time: "2020", event: "2020 IVL 秋季赛", stage: "常规赛", team: "成都 Wolves", result: "第九名" },
    { type: "ivl", time: "2020", event: "2020 IVL 夏季赛", stage: "总决赛", team: "成都 Wolves", result: "第五名" },
    { type: "ivl", time: "2020", event: "2020 IVL 夏季赛", stage: "常规赛", team: "成都 Wolves", result: "第六名" },
    { type: "coa", time: "COA Ⅸ", event: "深渊的呼唤 Ⅸ", stage: "总决赛", team: "成都 Wolves", result: "12 强" },
    { type: "coa", time: "COA Ⅷ", event: "深渊的呼唤 Ⅷ", stage: "总决赛", team: "成都 Wolves", result: "亚军" },
    { type: "coa", time: "COA Ⅶ", event: "深渊的呼唤 Ⅶ", stage: "总决赛", team: "成都 Wolves", result: "八强" },
    { type: "coa", time: "COA Ⅵ", event: "深渊的呼唤 Ⅵ", stage: "总决赛", team: "成都 Wolves", result: "八强" },
    { type: "coa", time: "COA Ⅴ", event: "深渊的呼唤 Ⅴ", stage: "总决赛", team: "成都 Wolves", result: "冠军" },
    { type: "other", time: "2025", event: "2025 电竞上海大师赛 · 第五人格项目", stage: "淘汰赛", team: "成都 Wolves", result: "四强" },
    { type: "other", time: "2024", event: "2024 重庆电子竞技大赛 · 第五人格项目", stage: "总决赛", team: "成都 Wolves", result: "亚军" },
  ],
};

// 小果冻 · 庄园档案 —— 逐场战绩（赛季明细）
//
// 数据来源：粉丝整理的赛事记录表格（BV 号为比赛录像）。
// 目前是「结构示例」：字段与界面已就绪，等你把完整表格发来后逐场替换。
//
// 字段说明：
//   week      周次，如 W1D1
//   opponent  对手战队
//   score     大分（总得分，如 17:8）
//   result    win / lose / draw（界面会显示胜/负/平）
//   bv        比赛录像的 B 站 BV 号（可留空）
//   games[]   每一局：
//     n         第几局
//     big       该局大分
//     small     该局小分
//     survivor  求生者阵营得分
//     hunter    监管者阵营得分
//     picks     该局求生者角色（键名对应 survivorSlots）
//     hunterPick 该局监管者角色

window.MATCHES = {
  demo: true,
  season: "2026 IVL 夏季赛",
  team: "北京 WBG",
  updated: "2026-12",
  survivorSlots: ["lion", "WY", "487", "Jelly", "naiyu"],
  matches: [
    {
      week: "W1D1",
      opponent: "XROCK",
      score: "17:8",
      result: "win",
      bv: "BV1Mz411v7RX",
      games: [
        {
          n: 1, big: "3:1", small: "5:3", survivor: "3:1", hunter: "2:2",
          picks: { lion: "佣兵", WY: "前锋", 487: "守墓", Jelly: "机械", naiyu: "" },
          hunterPick: "邦邦",
        },
        {
          n: 2, big: "3:1", small: "4:4", survivor: "2:1", hunter: "2:2",
          picks: { lion: "祭司", WY: "守墓", 487: "先知", Jelly: "前锋", naiyu: "" },
          hunterPick: "邦邦",
        },
        {
          n: 3, big: "2:1", small: "8:1", survivor: "3:1", hunter: "5:0",
          picks: { lion: "杂技", WY: "守墓", 487: "先知", Jelly: "机械", naiyu: "" },
          hunterPick: "黄衣",
        },
      ],
    },
    {
      week: "W1D2",
      opponent: "DOU5",
      score: "10:17",
      result: "lose",
      bv: "BV1mz411e7Sm",
      games: [
        {
          n: 1, big: "1:3", small: "1:8", survivor: "1:3", hunter: "0:5",
          picks: { lion: "佣兵", WY: "前锋", 487: "守墓", Jelly: "机械", naiyu: "" },
          hunterPick: "",
        },
        {
          n: 2, big: "2:2", small: "5:5", survivor: "2:2", hunter: "3:3",
          picks: { lion: "祭司", WY: "守墓", 487: "先知", Jelly: "机械", naiyu: "" },
          hunterPick: "邦邦",
        },
        {
          n: 3, big: "3:1", small: "4:4", survivor: "2:2", hunter: "2:2",
          picks: { lion: "杂技", WY: "守墓", 487: "勘探", Jelly: "祭司", naiyu: "" },
          hunterPick: "夫人",
        },
      ],
    },
  ],
};

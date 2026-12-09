// 小果冻 · 庄园档案 —— 逐场战绩（按赛季组织）
//
// 数据结构：
//   seasons[] 每个赛季：
//     id / name / short    赛季标识与显示名
//     stage                阶段说明（常规赛/季后赛、名次等）
//     roster               当月阵容
//     matches[]            每一场：
//       week               周次（季后赛用 D1 / D2）
//       phase              "常规赛" 或 "季后赛"
//       opponent           对手
//       bv                 B 站录像 BV 号（可留空）
//       games[]            每一局：
//         n                第几局
//         survivor         我方求生者得分（人）
//         hunter           我方监管者得分（屠）
//         total            该局合计比分
//         jelly            果冻该局使用的角色（可留空）
//
// 胜负由「合计比分相加」自动计算，无需手填。

window.SEASONS = {
  updated: "2026-12",
  seasons: [
    {
      id: "2020-summer",
      name: "2020 IVL 夏季赛",
      short: "20 夏",
      team: "成都 Wolves",
      stage: "常规赛第六名晋级季后赛：首轮 5 局击败 Weibo，次轮不敌 GG，最终第五名。",
      roster: {
        survivors: ["唯一", "487", "果冻", "狮子", "奶鱼"],
        hunters: ["小绝神", "军师酒", "抽风（第十二周加入）"],
      },
      matches: [
        {
          week: "W1D1", phase: "常规赛", opponent: "XROCK", bv: "BV1Mz411v7RX",
          games: [
            { n: 1, survivor: "3:1", hunter: "2:2", total: "5:3", jelly: "机械师" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4", jelly: "前锋" },
            { n: 3, survivor: "3:1", hunter: "5:0", total: "8:1", jelly: "机械师" },
          ],
        },
        {
          week: "W1D2", phase: "常规赛", opponent: "DOU5", bv: "BV1mz411e7Sm",
          games: [
            { n: 1, survivor: "1:3", hunter: "0:5", total: "1:8", jelly: "机械师" },
            { n: 2, survivor: "0:5", hunter: "5:0", total: "5:5", jelly: "前锋" },
            { n: 3, survivor: "2:2", hunter: "2:2", total: "4:4", jelly: "祭司" },
          ],
        },
        {
          week: "W2D1", phase: "常规赛", opponent: "GG", bv: "BV1DK4y147GQ",
          games: [
            { n: 1, survivor: "3:1", hunter: "0:5", total: "3:6", jelly: "先知" },
            { n: 2, survivor: "2:2", hunter: "2:2", total: "4:4", jelly: "先知" },
            { n: 3, survivor: "2:2", hunter: "1:3", total: "3:5", jelly: "机械" },
          ],
        },
        {
          week: "W2D3", phase: "常规赛", opponent: "ZQ", bv: "BV1iV411k7RD",
          games: [
            { n: 1, survivor: "2:2", hunter: "5:0", total: "7:2", jelly: "机械" },
            { n: 2, survivor: "2:2", hunter: "2:2", total: "4:4", jelly: "机械" },
            { n: 3, survivor: "5:0", hunter: "1:3", total: "6:3", jelly: "祭司" },
          ],
        },
        {
          week: "W3D1", phase: "常规赛", opponent: "Gr", bv: "BV1Cz4y1X7Bm",
          games: [
            { n: 1, survivor: "1:3", hunter: "2:2", total: "3:5", jelly: "机械" },
            { n: 2, survivor: "3:1", hunter: "2:2", total: "5:3", jelly: "机械" },
            { n: 3, survivor: "3:1", hunter: "2:2", total: "5:3", jelly: "先知" },
          ],
        },
        {
          week: "W3D3", phase: "常规赛", opponent: "Weibo", bv: "BV1ST4y177yV",
          games: [
            { n: 1, survivor: "3:1", hunter: "1:3", total: "4:4", jelly: "机械" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4", jelly: "机械" },
            { n: 3, survivor: "0:5", hunter: "2:2", total: "2:7", jelly: "机械" },
          ],
        },
        {
          week: "W4D1", phase: "常规赛", opponent: "Tianba", bv: "BV1E5411a7Dx",
          games: [
            { n: 1, survivor: "5:0", hunter: "2:2", total: "7:2", jelly: "先知" },
            { n: 2, survivor: "5:0", hunter: "1:3", total: "6:3", jelly: "机械" },
          ],
        },
        {
          week: "W5D2", phase: "常规赛", opponent: "CPG", bv: "BV19k4y127Zc",
          games: [
            { n: 1, survivor: "5:0", hunter: "2:2", total: "7:2", jelly: "机械" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4", jelly: "机械" },
            { n: 3, survivor: "2:2", hunter: "1:3", total: "3:5", jelly: "机械" },
          ],
        },
        {
          week: "W5D3", phase: "常规赛", opponent: "MRC", bv: "BV1th411o7So",
          games: [
            { n: 1, survivor: "0:5", hunter: "1:3", total: "1:8", jelly: "机械" },
            { n: 2, survivor: "2:2", hunter: "1:3", total: "3:5", jelly: "先知" },
          ],
        },
        {
          week: "W6D2", phase: "常规赛", opponent: "MRC", bv: "BV1c64y1c7H5",
          games: [
            { n: 1, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 2, survivor: "2:2", hunter: "0:5", total: "2:7" },
            { n: 3, survivor: "3:1", hunter: "3:1", total: "6:2" },
          ],
        },
        {
          week: "W6D3", phase: "常规赛", opponent: "DOU5", bv: "BV1Zi4y137Mb",
          games: [
            { n: 1, survivor: "1:3", hunter: "1:3", total: "2:6" },
            { n: 2, survivor: "0:5", hunter: "2:2", total: "2:7" },
          ],
        },
        {
          week: "W7D3", phase: "常规赛", opponent: "ZQ", bv: "BV1ph411d7dJ",
          games: [
            { n: 1, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 2, survivor: "0:5", hunter: "1:3", total: "1:8" },
            { n: 3, survivor: "2:2", hunter: "0:5", total: "2:7" },
          ],
        },
        {
          week: "W8D2", phase: "常规赛", opponent: "Weibo", bv: "BV1mA411J7pc",
          games: [
            { n: 1, survivor: "0:5", hunter: "0:5", total: "0:10" },
            { n: 2, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W9D1", phase: "常规赛", opponent: "GG", bv: "BV1Xp4y1v7EQ",
          games: [
            { n: 1, survivor: "2:2", hunter: "5:0", total: "7:2" },
            { n: 2, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 3, survivor: "3:1", hunter: "2:2", total: "5:3" },
          ],
        },
        {
          week: "W10D1", phase: "常规赛", opponent: "Gr", bv: "BV11i4y1M749",
          games: [
            { n: 1, survivor: "2:2", hunter: "0:5", total: "2:7" },
            { n: 2, survivor: "0:5", hunter: "5:0", total: "5:5" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W11D1", phase: "常规赛", opponent: "Tianba", bv: "BV1qK411K7Cx",
          games: [
            { n: 1, survivor: "0:5", hunter: "2:2", total: "2:7" },
            { n: 2, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W12D2", phase: "常规赛", opponent: "CPG", bv: "BV15T4y1A7x9",
          games: [
            { n: 1, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 2, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 3, survivor: "2:2", hunter: "5:0", total: "7:2" },
          ],
        },
        {
          week: "W13D1", phase: "常规赛", opponent: "XROCK", bv: "BV1Tz4y1Z7f1",
          games: [
            { n: 1, survivor: "2:2", hunter: "5:0", total: "7:2" },
            { n: 2, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 3, survivor: "3:1", hunter: "2:2", total: "5:3" },
          ],
        },
        {
          week: "D1", phase: "季后赛", opponent: "Weibo", bv: "BV1Y54y117nT",
          games: [
            { n: 1, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 2, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 4, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 5, survivor: "3:1", hunter: "5:0", total: "8:1" },
          ],
        },
        {
          week: "D2", phase: "季后赛", opponent: "GG", bv: "BV1zT4y1c7pi",
          games: [
            { n: 1, survivor: "0:5", hunter: "1:3", total: "1:8" },
            { n: 2, survivor: "0:5", hunter: "2:2", total: "2:7" },
            { n: 3, survivor: "0:5", hunter: "1:3", total: "1:8" },
          ],
        },
      ],
    },

    {
      id: "2020-autumn",
      name: "2020 IVL 秋季赛",
      short: "20 秋",
      team: "成都 Wolves",
      stage: "常规赛第九名，未进季后赛。",
      roster: {
        survivors: ["487", "果冻", "狮子", "幻贺", "奶鱼"],
        hunters: ["小绝神", "军师酒", "小瑞瑞"],
      },
      matches: [
        {
          week: "W1D1", phase: "常规赛", opponent: "MRC", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5", jelly: "前锋" },
            { n: 2, survivor: "5:0", hunter: "0:5", total: "5:5", jelly: "前锋" },
            { n: 3, survivor: "3:1", hunter: "5:0", total: "8:1", jelly: "守墓人" },
          ],
        },
        {
          week: "W1D3", phase: "常规赛", opponent: "ZQ", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5", jelly: "前锋" },
            { n: 2, survivor: "2:2", hunter: "1:3", total: "3:5", jelly: "前锋" },
          ],
        },
        {
          week: "W1D5", phase: "常规赛", opponent: "Tianba", bv: "",
          games: [
            { n: 1, survivor: "5:0", hunter: "2:2", total: "7:2" },
            { n: 2, survivor: "5:0", hunter: "5:0", total: "10:0" },
          ],
        },
        {
          week: "W2D2", phase: "常规赛", opponent: "Weibo", bv: "",
          games: [
            { n: 1, survivor: "1:3", hunter: "2:2", total: "3:5" },
            { n: 2, survivor: "0:5", hunter: "2:2", total: "2:7" },
          ],
        },
        {
          week: "W3D1", phase: "常规赛", opponent: "Gr", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 2, survivor: "1:3", hunter: "5:0", total: "6:3" },
            { n: 3, survivor: "2:2", hunter: "1:3", total: "3:5" },
          ],
        },
        {
          week: "W4D2", phase: "常规赛", opponent: "CPG", bv: "",
          games: [
            { n: 1, survivor: "0:5", hunter: "2:2", total: "2:7" },
            { n: 2, survivor: "5:0", hunter: "1:3", total: "6:3" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W4D4", phase: "常规赛", opponent: "GG", bv: "",
          games: [
            { n: 1, survivor: "0:5", hunter: "1:3", total: "1:8" },
            { n: 2, survivor: "0:5", hunter: "2:2", total: "2:7" },
          ],
        },
        {
          week: "W4D5", phase: "常规赛", opponent: "Dou5", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "5:0", total: "7:2" },
            { n: 2, survivor: "3:1", hunter: "3:1", total: "6:2" },
          ],
        },
        {
          week: "W5D1", phase: "常规赛", opponent: "XROCK", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "5:0", total: "7:2" },
            { n: 2, survivor: "0:5", hunter: "1:3", total: "1:8" },
            { n: 3, survivor: "2:2", hunter: "1:3", total: "3:5" },
          ],
        },
        {
          week: "W5D2", phase: "常规赛", opponent: "Dou5", bv: "",
          games: [
            { n: 1, survivor: "0:5", hunter: "2:2", total: "2:7" },
            { n: 2, survivor: "0:5", hunter: "2:2", total: "2:7" },
          ],
        },
        {
          week: "W6D2", phase: "常规赛", opponent: "Tianba", bv: "",
          games: [
            { n: 1, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 2, survivor: "2:2", hunter: "0:5", total: "2:7" },
            { n: 3, survivor: "5:0", hunter: "1:3", total: "6:3" },
          ],
        },
        {
          week: "W6D3", phase: "常规赛", opponent: "ZQ", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "3:1", total: "5:3" },
            { n: 2, survivor: "3:1", hunter: "0:5", total: "3:6" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W7D1", phase: "常规赛", opponent: "MRC", bv: "",
          games: [
            { n: 1, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 2, survivor: "0:5", hunter: "0:5", total: "0:10" },
            { n: 3, survivor: "1:3", hunter: "5:0", total: "6:3" },
          ],
        },
        {
          week: "W7D2", phase: "常规赛", opponent: "Weibo", bv: "",
          games: [
            { n: 1, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 2, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 3, survivor: "2:2", hunter: "0:5", total: "2:7" },
          ],
        },
        {
          week: "W7D4", phase: "常规赛", opponent: "XROCK", bv: "",
          games: [
            { n: 1, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 2, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 4, survivor: "2:2", hunter: "1:3", total: "3:5" },
          ],
        },
        {
          week: "W7D5", phase: "常规赛", opponent: "Gr", bv: "",
          games: [
            { n: 1, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 2, survivor: "1:3", hunter: "2:2", total: "3:5" },
            { n: 3, survivor: "3:1", hunter: "2:2", total: "5:3" },
          ],
        },
        {
          week: "W8D1", phase: "常规赛", opponent: "GG", bv: "BV1rt4y167Vh",
          games: [
            { n: 1, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 2, survivor: "3:1", hunter: "2:2", total: "5:3" },
          ],
        },
        {
          week: "W8D2", phase: "常规赛", opponent: "CPG", bv: "BV1ky4y1i75g",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
      ],
    },
    {
      id: "coa-4",
      name: "深渊的呼唤 Ⅳ（深渊四）",
      short: "深渊四",
      team: "成都 Wolves",
      stage: "深渊四战队赛程记录（阵容与最终名次待补）。",
      roster: { survivors: [], hunters: [] },
      matches: [
        {
          week: "W2D1", phase: "深渊四", opponent: "Tianba", bv: "BV19A411N7wP",
          games: [
            { n: 1, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 3, survivor: "5:0", hunter: "2:2", total: "7:2" },
          ],
        },
        {
          week: "W3D2", phase: "深渊四", opponent: "MRC", bv: "BV1Yp4y187D5",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 2, survivor: "3:1", hunter: "2:2", total: "5:3" },
            { n: 3, survivor: "0:5", hunter: "1:3", total: "1:8" },
          ],
        },
        {
          week: "W4D1", phase: "深渊四", opponent: "Tianba", bv: "BV1vZ4y1c7bD", mvp: "Jelly",
          games: [
            { n: 1, survivor: "3:1", hunter: "5:0", total: "8:1" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W4D2", phase: "深渊四", opponent: "MRC", bv: "BV1ub4y1D7eh",
          games: [
            { n: 1, survivor: "3:1", hunter: "0:5", total: "3:6" },
            { n: 2, survivor: "3:1", hunter: "1:3", total: "4:4" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W5D1", phase: "深渊四", opponent: "CPDD", bv: "BV1h54y1b7Kb",
          games: [
            { n: 1, survivor: "2:2", hunter: "2:2", total: "4:4" },
            { n: 2, survivor: "5:0", hunter: "5:0", total: "10:0" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W5D2", phase: "深渊四", opponent: "CPG", bv: "BV1ji4y1A73W",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 2, survivor: "5:0", hunter: "1:3", total: "6:3" },
            { n: 3, survivor: "3:1", hunter: "1:3", total: "4:4" },
          ],
        },
        {
          week: "W5D3", phase: "深渊四", opponent: "Tianba", bv: "BV14Q4y1Z7JR",
          games: [
            { n: 1, survivor: "1:3", hunter: "1:3", total: "2:6" },
            { n: 2, survivor: "5:0", hunter: "1:3", total: "6:3" },
            { n: 3, survivor: "2:2", hunter: "2:2", total: "4:4" },
          ],
        },
        {
          week: "W5D4", phase: "深渊四", opponent: "XROCK", bv: "BV1nQ4y1Z7XM",
          games: [
            { n: 1, survivor: "2:2", hunter: "1:3", total: "3:5" },
            { n: 2, survivor: "2:2", hunter: "1:3", total: "3:5" },
          ],
        },
      ],
    },
  ],
};

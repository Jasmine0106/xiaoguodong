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
  "updated": "2026-12",
  "seasons": [
    {
      "id": "2020-summer",
      "name": "2020 IVL 夏季赛",
      "short": "20 夏",
      "team": "成都 Wolves",
      "stage": "常规赛第六名晋级季后赛：首轮 5 局击败 Weibo，次轮不敌 GG，最终第五名。",
      "roster": {
        "survivors": [
          "唯一",
          "487",
          "果冻",
          "狮子",
          "奶鱼"
        ],
        "hunters": [
          "小绝神",
          "军师酒",
          "抽风（第十二周加入）"
        ]
      },
      "matches": [
        {
          "week": "W1D1",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bv": "BV1Mz411v7RX",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "5:0",
              "total": "8:1",
              "result": "胜",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "17:8",
          "result": "win"
        },
        {
          "week": "W1D2",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bv": "BV1mz411e7Sm",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "0:5",
              "total": "1:8",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "5:0",
              "total": "5:5",
              "result": "平",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "祭司",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "10:17",
          "result": "lose"
        },
        {
          "week": "W2D1",
          "phase": "常规赛",
          "opponent": "GG",
          "bv": "BV1DK4y147GQ",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "0:5",
              "total": "3:6",
              "result": "败",
              "jelly": "先知",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "先知",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "10:15",
          "result": "lose"
        },
        {
          "week": "W2D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bv": "BV1iV411k7RD",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "胜",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "5:0",
              "hunter": "1:3",
              "total": "6:3",
              "result": "胜",
              "jelly": "祭司",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "17:9",
          "result": "win"
        },
        {
          "week": "W3D1",
          "phase": "常规赛",
          "opponent": "Gr",
          "bv": "BV1Cz4y1X7Bm",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "2:2",
              "total": "3:5",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "先知",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "13:11",
          "result": "win"
        },
        {
          "week": "W3D3",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bv": "BV1ST4y177yV",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "10:15",
          "result": "lose"
        },
        {
          "week": "W4D1",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bv": "BV1E5411a7Dx",
          "games": [
            {
              "n": 1,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2",
              "result": "胜",
              "jelly": "先知",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "1:3",
              "total": "6:3",
              "result": "胜",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "13:5",
          "result": "win"
        },
        {
          "week": "W5D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bv": "BV19k4y127Zc",
          "games": [
            {
              "n": 1,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2",
              "result": "胜",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "14:11",
          "result": "win"
        },
        {
          "week": "W5D3",
          "phase": "常规赛",
          "opponent": "MRC",
          "bv": "BV1th411o7So",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "先知",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "4:13",
          "result": "lose"
        },
        {
          "week": "W6D2",
          "phase": "常规赛",
          "opponent": "MRC",
          "bv": "BV1c64y1c7H5",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "祭司",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "0:5",
              "total": "2:7",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "3:1",
              "total": "6:2",
              "result": "胜",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "12:13",
          "result": "lose"
        },
        {
          "week": "W6D3",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bv": "BV1Zi4y137Mb",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "1:3",
              "total": "2:6",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "Dx/红夫人",
              "note": "",
              "decode": "58",
              "kite": "44",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "调香师",
              "oppHunter": "Dx/红夫人",
              "note": "",
              "decode": "83",
              "kite": "15",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            }
          ],
          "bigScore": "4:13",
          "result": "lose"
        },
        {
          "week": "W7D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bv": "BV1ph411d7dJ",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "Ymm/梦之女巫",
              "note": "",
              "decode": "100",
              "kite": "43",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "Ymm/梦之女巫",
              "note": "",
              "decode": "107",
              "kite": "63",
              "rescue": "0",
              "pallet": "2",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "0:5",
              "total": "2:7",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "Ken/小提琴家",
              "note": "",
              "decode": "286",
              "kite": "12",
              "rescue": "1",
              "pallet": "0",
              "heal": "0"
            }
          ],
          "bigScore": "7:19",
          "result": "lose"
        },
        {
          "week": "W8D2",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bv": "BV1mA411J7pc",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "0:5",
              "total": "0:10",
              "result": "败",
              "jelly": "祭司",
              "oppHunter": "Sese/红夫人",
              "note": "",
              "decode": "234",
              "kite": "54",
              "rescue": "1",
              "pallet": "0",
              "heal": "3"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "Sese/红夫人",
              "note": "母凭子贵两台半",
              "decode": "0",
              "kite": "87",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "祭司",
              "oppHunter": "Sese/小提琴家",
              "note": "优秀的博弈和躲弦",
              "decode": "0",
              "kite": "98",
              "rescue": "0",
              "pallet": "1",
              "heal": "0"
            }
          ],
          "bigScore": "8:18",
          "result": "lose"
        },
        {
          "week": "W9D1",
          "phase": "常规赛",
          "opponent": "GG",
          "bv": "BV1Xp4y1v7EQ",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "15:10",
          "result": "win"
        },
        {
          "week": "W10D1",
          "phase": "常规赛",
          "opponent": "Gr",
          "bv": "BV11i4y1M749",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "0:5",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "5:0",
              "total": "5:5",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "11:16",
          "result": "lose"
        },
        {
          "week": "W11D1",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bv": "BV1qK411K7Cx",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "11:14",
          "result": "lose"
        },
        {
          "week": "W12D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bv": "BV15T4y1A7x9",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "15:10",
          "result": "win"
        },
        {
          "week": "W13D1",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bv": "BV1Tz4y1Z7f1",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "16:9",
          "result": "win"
        },
        {
          "week": "D1",
          "phase": "季后赛",
          "opponent": "Weibo",
          "bv": "BV1Y54y117nT",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 4,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            },
            {
              "n": 5,
              "survivor": "3:1",
              "hunter": "5:0",
              "total": "8:1"
            }
          ]
        },
        {
          "week": "D2",
          "phase": "季后赛",
          "opponent": "GG",
          "bv": "BV1zT4y1c7pi",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8"
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7"
            },
            {
              "n": 3,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8"
            }
          ]
        },
        {
          "week": "Day1",
          "phase": "季后赛",
          "opponent": "Weibo",
          "bigScore": "25:16",
          "result": "win",
          "bv": "BV1Y54y117nT",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 4,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 5,
              "survivor": "3:1",
              "hunter": "5:0",
              "total": "8:1",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ]
        },
        {
          "week": "Day2",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "4:23",
          "result": "lose",
          "bv": "BV1Y54y117nT",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ]
        }
      ]
    },
    {
      "id": "2020-autumn",
      "name": "2020 IVL 秋季赛",
      "short": "20 秋",
      "team": "成都 Wolves",
      "stage": "常规赛第九名，未进季后赛。",
      "roster": {
        "survivors": [
          "487",
          "果冻",
          "狮子",
          "幻贺",
          "奶鱼"
        ],
        "hunters": [
          "小绝神",
          "军师酒",
          "小瑞瑞"
        ]
      },
      "matches": [
        {
          "week": "W1D1",
          "phase": "常规赛",
          "opponent": "MRC",
          "bv": "BV19T4y1F7b6",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "0:5",
              "total": "5:5",
              "result": "平",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "5:0",
              "total": "8:1",
              "result": "胜",
              "jelly": "守墓人",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "16:11",
          "result": "win"
        },
        {
          "week": "W1D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bv": "BV1Cy4y1B7mS",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "6:10",
          "result": "lose"
        },
        {
          "week": "W1D5",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bv": "BV15y4y1z7eN",
          "games": [
            {
              "n": 1,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "5:0",
              "total": "10:0",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "17:2",
          "result": "win"
        },
        {
          "week": "W2D2",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bv": "BV1oK4y1Z7e6",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "2:2",
              "total": "3:5",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "5:12",
          "result": "lose"
        },
        {
          "week": "W3D1",
          "phase": "常规赛",
          "opponent": "Gr",
          "bv": "BV1Xt4y1e7hZ",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "1:3",
              "hunter": "5:0",
              "total": "6:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "12:13",
          "result": "lose"
        },
        {
          "week": "W4D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bv": "BV1Mz4y1k7em",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "1:3",
              "total": "6:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "12:14",
          "result": "lose"
        },
        {
          "week": "W4D4",
          "phase": "常规赛",
          "opponent": "GG",
          "bv": "BV1KV411Y7zC",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "3:15",
          "result": "lose"
        },
        {
          "week": "W4D5",
          "phase": "常规赛",
          "opponent": "Dou5",
          "bv": "BV1VD4y1X7Lv",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "3:1",
              "total": "6:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "13:4",
          "result": "win"
        },
        {
          "week": "W5D1",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bv": "BV1hy4y1S7Qb",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "11:15",
          "result": "lose"
        },
        {
          "week": "W5D2",
          "phase": "常规赛",
          "opponent": "Dou5",
          "bv": "BV1Ly4y1S7x6",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "4:14",
          "result": "lose"
        },
        {
          "week": "W6D2",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bv": "BV13K4y1L7Sr",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "0:5",
              "total": "2:7",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "5:0",
              "hunter": "1:3",
              "total": "6:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "13:13",
          "result": "draw"
        },
        {
          "week": "W6D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bv": "BV1ji4y157no",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "3:1",
              "total": "5:3",
              "result": "胜",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "0:5",
              "total": "3:6",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "12:13",
          "result": "lose"
        },
        {
          "week": "W7D1",
          "phase": "常规赛",
          "opponent": "MRC",
          "bv": "BV1v64y1f7sc",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "平",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "0:5",
              "total": "0:10",
              "result": "败",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "",
              "hunter": "",
              "total": "",
              "result": "",
              "jelly": "",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "4:14",
          "result": "lose"
        },
        {
          "week": "W7D2",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bv": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "0:5",
              "total": "2:7"
            }
          ]
        },
        {
          "week": "W7D4",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bv": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 4,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5"
            }
          ]
        },
        {
          "week": "W7D5",
          "phase": "常规赛",
          "opponent": "Gr",
          "bv": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            },
            {
              "n": 2,
              "survivor": "1:3",
              "hunter": "2:2",
              "total": "3:5"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            }
          ]
        },
        {
          "week": "W8D1",
          "phase": "常规赛",
          "opponent": "GG",
          "bv": "BV1rt4y167Vh",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            }
          ]
        },
        {
          "week": "W8D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bv": "BV1ky4y1i75g",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "败",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "机械师",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "平",
              "jelly": "前锋",
              "oppHunter": "",
              "note": "",
              "decode": "",
              "kite": "",
              "rescue": "",
              "pallet": "",
              "heal": ""
            }
          ],
          "bigScore": "11:13",
          "result": "lose"
        }
      ]
    },
    {
      "id": "coa-4",
      "name": "深渊的呼唤 Ⅳ（深渊四）",
      "short": "深渊四",
      "team": "成都 Wolves",
      "stage": "深渊四战队赛程记录（阵容与最终名次待补）。",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "W2D1",
          "phase": "深渊四",
          "opponent": "Tianba",
          "bv": "BV19A411N7wP",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 3,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2"
            }
          ]
        },
        {
          "week": "W3D2",
          "phase": "深渊四",
          "opponent": "MRC",
          "bv": "BV1Yp4y187D5",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3"
            },
            {
              "n": 3,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8"
            }
          ]
        },
        {
          "week": "W4D1",
          "phase": "深渊四",
          "opponent": "Tianba",
          "bv": "BV1vZ4y1c7bD",
          "mvp": "Jelly",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "5:0",
              "total": "8:1"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            }
          ]
        },
        {
          "week": "W4D2",
          "phase": "深渊四",
          "opponent": "MRC",
          "bv": "BV1ub4y1D7eh",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "0:5",
              "total": "3:6"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            }
          ]
        },
        {
          "week": "W5D1",
          "phase": "深渊四",
          "opponent": "CPDD",
          "bv": "BV1h54y1b7Kb",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4"
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "5:0",
              "total": "10:0"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            }
          ]
        },
        {
          "week": "W5D2",
          "phase": "深渊四",
          "opponent": "CPG",
          "bv": "BV1ji4y1A73W",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5"
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "1:3",
              "total": "6:3"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4"
            }
          ]
        },
        {
          "week": "W5D3",
          "phase": "深渊四",
          "opponent": "Tianba",
          "bv": "BV14Q4y1Z7JR",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "1:3",
              "total": "2:6"
            },
            {
              "n": 2,
              "survivor": "5:0",
              "hunter": "1:3",
              "total": "6:3"
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4"
            }
          ]
        },
        {
          "week": "W5D4",
          "phase": "深渊四",
          "opponent": "XROCK",
          "bv": "BV1nQ4y1Z7XM",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5"
            }
          ]
        }
      ]
    },
    {
      "id": "2021-summer",
      "name": "2021 IVL 夏季赛",
      "short": "21 夏",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-06-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-06-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "JHS",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-06-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-06-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-06-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2021-07-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2021-07-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-07-09",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-07-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-07-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2021-07-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "JHS",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-07-24",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2021-07-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2021-08-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2021-08-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2021-08-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2021-08-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2021-08-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "DOU5",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 2,
          "date": "2021-08-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "Gr",
          "bigScore": "3:1",
          "result": "win",
          "draws": 1,
          "date": "2021-08-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "3:0",
          "result": "win",
          "draws": 0,
          "date": "2021-08-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 2,
          "date": "2021-08-29",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "DOU5",
          "bigScore": "3:1",
          "result": "win",
          "draws": 0,
          "date": "2021-08-29",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2021-autumn",
      "name": "2021 IVL 秋季赛",
      "short": "21 秋",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 0,
          "date": "2021-10-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2021-10-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-10-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2021-10-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-10-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-11-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-11-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 2,
          "date": "2021-11-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Reborn",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2021-11-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2021-11-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-11-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-11-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2021-12-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Reborn",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2021-12-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 2,
          "date": "2021-12-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2021-12-11",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2021-12-17",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2021-12-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "3:0",
          "result": "win",
          "draws": 1,
          "date": "2022-01-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "3:1",
          "result": "win",
          "draws": 1,
          "date": "2022-01-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "DOU5",
          "bigScore": "3:0",
          "result": "win",
          "draws": 1,
          "date": "2022-01-16",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2022-summer",
      "name": "2022 IVL 夏季赛",
      "short": "22 夏",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2022-06-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "RB",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2022-06-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-06-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2022-06-11",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2022-06-17",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-06-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2022-06-24",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2022-07-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2022-07-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-07-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-07-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "成都GG",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2022-07-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-07-17",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-07-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Reborn",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-07-24",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-07-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-07-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2022-08-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "WBG",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 1,
          "date": "2022-08-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "1:3",
          "result": "lose",
          "draws": 0,
          "date": "2022-08-19",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2022-autumn",
      "name": "2022 IVL 秋季赛",
      "short": "22 秋",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2022-10-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 1,
          "date": "2022-10-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2022-10-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-10-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2022-10-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "RB",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-10-29",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2022-10-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2022-11-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-11-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-11-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2022-11-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2022-11-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-11-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2022-11-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "RB",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-12-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2022-12-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2022-12-09",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2022-12-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "WBG",
          "bigScore": "3:0",
          "result": "win",
          "draws": 1,
          "date": "2022-12-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "2:3",
          "result": "lose",
          "draws": 0,
          "date": "2022-12-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "2:1",
          "result": "win",
          "draws": 2,
          "date": "2023-01-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 2,
          "date": "2023-01-02",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2023-summer",
      "name": "2023 IVL 夏季赛",
      "short": "23 夏",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2023-06-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2023-06-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2023-06-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2023-06-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2023-06-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2023-06-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2023-07-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2023-07-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2023-07-09",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2023-07-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2023-07-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 2,
          "date": "2023-07-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2023-07-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 1,
          "date": "2023-07-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2023-08-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2023-08-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2023-08-11",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2023-08-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GW",
          "bigScore": "1:0",
          "result": "win",
          "draws": 4,
          "date": "2023-08-24",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "1:3",
          "result": "lose",
          "draws": 1,
          "date": "2023-08-25",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2023-autumn",
      "name": "2023 IVL 秋季赛",
      "short": "23 秋",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2023-10-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2023-10-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2023-10-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2023-10-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2023-10-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2023-10-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2023-10-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "YS",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2023-11-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2023-11-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "YS",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2023-11-11",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2023-11-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2023-11-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2023-11-25",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2023-11-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2023-12-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2023-12-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2023-12-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2023-12-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "3:0",
          "result": "win",
          "draws": 1,
          "date": "2023-12-29",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "0:3",
          "result": "lose",
          "draws": 0,
          "date": "2023-12-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 3,
          "date": "2023-12-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 2,
          "date": "2024-01-01",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2024-summer",
      "name": "2024 IVL 夏季赛",
      "short": "24 夏",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "YS",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2024-06-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2024-06-09",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2024-06-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2024-06-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 2,
          "date": "2024-06-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2024-06-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2024-06-29",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2024-07-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2024-07-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2024-07-14",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "YS",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2024-07-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2024-07-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2024-07-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2024-07-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2024-08-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2024-08-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2024-08-09",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "2:1",
          "result": "win",
          "draws": 1,
          "date": "2024-08-10",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2024-autumn",
      "name": "2024 IVL 秋季赛",
      "short": "24 秋",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2024-10-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2024-10-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2024-10-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2024-10-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2024-10-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2024-10-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2024-10-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2024-10-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2024-11-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2024-11-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2024-11-09",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2024-11-17",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2024-11-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2024-11-24",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2024-11-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2024-12-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2024-12-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2024-12-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "3:0",
          "result": "win",
          "draws": 0,
          "date": "2024-12-29",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 2,
          "date": "2024-12-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "Gr",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 3,
          "date": "2024-12-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 2,
          "date": "2025-01-01",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2025-summer",
      "name": "2025 IVL 夏季赛",
      "short": "25 夏",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2025-06-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2025-06-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2025-06-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-06-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2025-06-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2025-06-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 2,
          "date": "2025-06-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-06-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2025-07-06",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2025-07-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2025-07-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2025-07-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-07-25",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2025-07-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2025-08-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2025-08-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-08-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-08-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "WBG",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 2,
          "date": "2025-08-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "3:1",
          "result": "win",
          "draws": 1,
          "date": "2025-08-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "Gr",
          "bigScore": "3:2",
          "result": "win",
          "draws": 0,
          "date": "2025-08-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "2:1",
          "result": "win",
          "draws": 2,
          "date": "2025-08-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "WBG",
          "bigScore": "2:1",
          "result": "win",
          "draws": 2,
          "date": "2025-08-24",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2025-autumn",
      "name": "2025 IVL 秋季赛",
      "short": "25 秋",
      "team": "成都 Wolves",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2025-10-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2025-10-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2025-10-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-10-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-10-11",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2025-10-17",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2025-10-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "1:0",
          "result": "win",
          "draws": 3,
          "date": "2025-10-25",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2025-10-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2025-11-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "WBG",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2025-11-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2025-11-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2025-11-16",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-11-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2025-11-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2025-11-27",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2025-11-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2025-11-29",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 2,
          "date": "2025-12-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:1",
          "result": "win",
          "draws": 2,
          "date": "2026-01-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "0:3",
          "result": "lose",
          "draws": 2,
          "date": "2026-01-02",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2026-summer",
      "name": "2026 IVL 夏季赛",
      "short": "26 夏",
      "team": "北京 WBG",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Wolves",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2026-06-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2026-06-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2026-06-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 1,
          "date": "2026-06-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2026-06-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-06-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5<!--客场战队-->",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2026-06-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GR",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2026-06-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2026-07-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-07-11",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Wolves",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-07-12",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2026-07-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2026-07-19",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2026-07-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GW",
          "bigScore": "2:0",
          "result": "win",
          "draws": 0,
          "date": "2026-07-26",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 1,
          "date": "2026-07-31",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-08-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GR",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-08-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 3,
          "date": "2026-08-20",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "MRC",
          "bigScore": "2:1",
          "result": "win",
          "draws": 2,
          "date": "2026-08-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "GR",
          "bigScore": "3:1",
          "result": "win",
          "draws": 1,
          "date": "2026-08-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "FPX.ZQ",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 3,
          "date": "2026-08-22",
          "bv": "",
          "games": []
        }
      ]
    },
    {
      "id": "2026-autumn",
      "name": "2026 IVL 秋季赛",
      "short": "26 秋",
      "team": "北京 WBG",
      "stage": "（目前只有比分记录，逐局人/屠与角色数据待补）",
      "roster": {
        "survivors": [],
        "hunters": []
      },
      "matches": [
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GR",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2026-10-02",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2026-10-03",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2026-10-10",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Wolves",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2026-10-17",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "1:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-10-18",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-10-23",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 4,
          "date": "2026-10-25",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2026-10-30",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ASC",
          "bigScore": "1:0",
          "result": "win",
          "draws": 2,
          "date": "2026-11-01",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2026-11-07",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "FPX.ZQ",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2026-11-08",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "0:1",
          "result": "lose",
          "draws": 2,
          "date": "2026-11-13",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "2:1",
          "result": "win",
          "draws": 0,
          "date": "2026-11-15",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ASC",
          "bigScore": "2:0",
          "result": "win",
          "draws": 1,
          "date": "2026-11-21",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "ACT",
          "bigScore": "1:1",
          "result": "draw",
          "draws": 2,
          "date": "2026-11-22",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "Wolves",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 0,
          "date": "2026-11-28",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "TE",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2026-12-04",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "常规赛",
          "opponent": "GR",
          "bigScore": "0:2",
          "result": "lose",
          "draws": 1,
          "date": "2026-12-05",
          "bv": "",
          "games": []
        },
        {
          "week": "",
          "phase": "季后赛",
          "opponent": "Wolves",
          "bigScore": "0:0",
          "result": "draw",
          "draws": 0,
          "date": "2026-12-31",
          "bv": "",
          "games": []
        }
      ]
    }
  ]
};

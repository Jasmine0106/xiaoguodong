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
          "bigScore": "17:8",
          "result": "win",
          "bv": "BV1Mz411v7RX",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "win",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "守墓人",
                "lion": "佣兵",
                "WY": "前锋",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "先知",
                "lion": "祭司",
                "WY": "守墓人",
                "Jelly": "前锋",
                "Jue": "26号守卫"
              },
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "先知",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "黄衣之主"
              },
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
          "week": "W1D2",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "10:17",
          "result": "draw",
          "bv": "BV1mz411e7Sm",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "0:5",
              "total": "1:8",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "守墓人",
                "lion": "佣兵",
                "WY": "前锋",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "佣兵",
                "Jelly": "前锋",
                "Jue": "26号守卫"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "祭司",
                "Jue": "红夫人"
              },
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
          "week": "W2D1",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "10:15",
          "result": "draw",
          "bv": "BV1DK4y147GQ",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "0:5",
              "total": "3:6",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "先知",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "空军",
                "Jelly": "先知",
                "Jiu9": "梦之女巫"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "先知",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "守墓人",
                "WY": "祭司",
                "Jelly": "先知",
                "Jue": "红夫人"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "红夫人"
              },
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
          "week": "W2D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bigScore": "17:9",
          "result": "win",
          "bv": "BV1iV411k7RD",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "win",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "先知",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jiu9": "梦之女巫"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "黄衣之主"
              },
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
              "result": "win",
              "half": "先人后屠",
              "jelly": "祭司",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "杂技演员",
                "WY": "空军",
                "Jelly": "祭司",
                "Jue": "小提琴家"
              },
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
          "week": "W3D1",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "13:11",
          "result": "win",
          "bv": "BV1Cz4y1X7Bm",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "2:2",
              "total": "3:5",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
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
              "result": "win",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "佣兵",
                "lion": "杂技演员",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jue": "小提琴家"
              },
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "先知",
              "oppHunter": "",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "佣兵",
                "Jelly": "先知",
                "Jue": "小提琴家"
              },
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
          "week": "W3D3",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "10:15",
          "result": "draw",
          "bv": "BV1ST4y177yV",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jiu9": "梦之女巫"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "杂技演员",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jue": "红夫人"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "小提琴家"
              },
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
          "week": "W4D1",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bigScore": "13:5",
          "result": "win",
          "bv": "BV1E5411a7Dx",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2",
              "result": "win",
              "half": "先人后屠",
              "jelly": "先知",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "祭司",
                "Jelly": "先知",
                "Jue": "26号守卫"
              },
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "小提琴家"
              },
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
          "week": "W5D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bigScore": "14:11",
          "result": "win",
          "bv": "BV19k4y127Zc",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2",
              "result": "win",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jiu9": "梦之女巫"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "守墓人",
                "WY": "先知",
                "Jelly": "机械师",
                "Jue": "蜘蛛"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "守墓人",
                "lion": "杂技演员",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jue": "小提琴家"
              },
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
          "week": "W5D3",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "4:13",
          "result": "draw",
          "bv": "BV1th411o7So",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "先知",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "先知",
                "Jue": "26号守卫"
              },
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
          "week": "W6D2",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "12:13",
          "result": "draw",
          "bv": "BV1c64y1c7H5",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "祭司",
                "Jue": "26号守卫"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "红夫人"
              },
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "前锋",
                "Jue": "小提琴家"
              },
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
          "week": "W6D3",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "4:13",
          "result": "draw",
          "bv": "BV1Zi4y137Mb",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "1:3",
              "total": "2:6",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "Dx/红夫人",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "调香师",
              "oppHunter": "Dx/红夫人",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "调香师",
                "Jue": "红夫人"
              },
              "note": "",
              "decode": "83",
              "kite": "15",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W7D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bigScore": "7:19",
          "result": "draw",
          "bv": "BV1ph411d7dJ",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "Ymm/梦之女巫",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jiu9": "梦之女巫"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "Ymm/梦之女巫",
              "mates": {
                "487": "前锋",
                "lion": "守墓人",
                "WY": "先知",
                "Jelly": "机械师",
                "Jue": "红夫人"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "Ken/小提琴家",
              "mates": {
                "487": "勘探员",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "黄衣之主"
              },
              "note": "",
              "decode": "286",
              "kite": "12",
              "rescue": "1",
              "pallet": "0",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W8D2",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "8:18",
          "result": "draw",
          "bv": "BV1mA411J7pc",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "0:5",
              "total": "0:10",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "Sese/红夫人",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "祭司",
                "Jiu9": "红夫人"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "Sese/红夫人",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jue": "红夫人"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "Sese/小提琴家",
              "mates": {
                "487": "先知",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "祭司",
                "Jue": "小提琴家"
              },
              "note": "优秀的博弈和躲弦",
              "decode": "0",
              "kite": "98",
              "rescue": "0",
              "pallet": "1",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W9D1",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "15:10",
          "result": "win",
          "bv": "BV1Xp4y1v7EQ",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "win",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "xawm/红夫人",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jiu9": "梦之女巫"
              },
              "note": "开门战冷静博弈砸头，事不过三",
              "decode": "200",
              "kite": "22",
              "rescue": "1",
              "pallet": "1",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "PPXia/红夫人",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
              "note": "",
              "decode": "0",
              "kite": "74",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "win",
              "half": "先屠后人",
              "jelly": "先知",
              "oppHunter": "PPXia/26号守卫",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "佣兵",
                "Jelly": "先知",
                "Jue": "蜘蛛"
              },
              "note": "",
              "decode": "206",
              "kite": "51",
              "rescue": "0",
              "pallet": "0",
              "heal": "1"
            }
          ]
        },
        {
          "week": "W10D1",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "11:16",
          "result": "draw",
          "bv": "BV11i4y1M749",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "0:5",
              "total": "2:7",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "ppx/红夫人",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jiu9": "梦之女巫"
              },
              "note": "",
              "decode": "142",
              "kite": "63",
              "rescue": "2",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "5:0",
              "total": "5:5",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "ppx/梦之女巫",
              "mates": {
                "487": "守墓人",
                "lion": "佣兵",
                "WY": "祭司",
                "Jelly": "机械师",
                "Jue": "红夫人"
              },
              "note": "",
              "decode": "200",
              "kite": "18",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "ppx/小提琴家",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "佣兵",
                "Jelly": "祭司",
                "Jue": "蜘蛛"
              },
              "note": "",
              "decode": "173",
              "kite": "13",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W11D1",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bigScore": "11:14",
          "result": "draw",
          "bv": "BV1qK411K7Cx",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "kuaji/疯眼",
              "mates": {
                "487": "前锋",
                "lion": "先知",
                "Jelly": "机械师",
                "naiyu": "佣兵",
                "Jiu9": "梦之女巫"
              },
              "note": "",
              "decode": "213",
              "kite": "64",
              "rescue": "0",
              "pallet": "1",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "win",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "kuaji/梦之女巫",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "Jelly": "机械师",
                "naiyu": "守墓人",
                "Jue": "红夫人"
              },
              "note": "好配合",
              "decode": "325",
              "kite": "64",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "先知",
              "oppHunter": "kuaji/梦之女巫",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "Jelly": "先知",
                "naiyu": "守墓人",
                "Jue": "黄衣之主"
              },
              "note": "",
              "decode": "229",
              "kite": "86",
              "rescue": "0",
              "pallet": "1",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W12D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bigScore": "15:10",
          "result": "win",
          "bv": "BV15T4y1A7x9",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "Yue./梦之女巫",
              "mates": {
                "487": "先知",
                "lion": "祭司",
                "WY": "佣兵",
                "Jelly": "机械师"
              },
              "note": "",
              "decode": "221",
              "kite": "107",
              "rescue": "1",
              "pallet": "1",
              "heal": "2"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "Yue./红夫人",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "前锋"
              },
              "note": "走位躲镜像 螺旋球 非常灵性的运营",
              "decode": "154",
              "kite": "72",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "win",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "Yue./小提琴家",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "前锋",
                "Jue": "小提琴家"
              },
              "note": "稳健抗压牵制，“一点机会都没有”",
              "decode": "86",
              "kite": "94",
              "rescue": "1",
              "pallet": "0",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W13D1",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "16:9",
          "result": "win",
          "bv": "BV1Tz4y1Z7f1",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "win",
              "half": "先人后屠",
              "jelly": "机械师",
              "oppHunter": "Afu/红夫人",
              "mates": {
                "487": "前锋",
                "lion": "祭司",
                "WY": "佣兵",
                "Jelly": "机械师"
              },
              "note": "一溜娃娃扛刀",
              "decode": "40",
              "kite": "53",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "Afu/红夫人",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "前锋"
              },
              "note": "",
              "decode": "110",
              "kite": "71",
              "rescue": "0",
              "pallet": "0",
              "heal": "1"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "win",
              "half": "先屠后人",
              "jelly": "先知",
              "oppHunter": "Afu/26号守卫",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "佣兵",
                "Jelly": "先知",
                "Jue": "小提琴家"
              },
              "note": "",
              "decode": "200",
              "kite": "0",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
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
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "Sese/梦之女巫",
              "mates": {
                "487": "前锋",
                "lion": "先知",
                "WY": "佣兵",
                "Jelly": "机械师"
              },
              "note": "一溜（？）娃娃扛刀",
              "decode": "184",
              "kite": "57",
              "rescue": "1",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "D/爱哭鬼",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "WY": "守墓人",
                "Jelly": "祭司",
                "Jue": "26号守卫"
              },
              "note": "",
              "decode": "200",
              "kite": "6",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "3:1",
              "hunter": "1:3",
              "total": "4:4",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "D/爱哭鬼",
              "mates": {
                "487": "调香师",
                "lion": "先知",
                "WY": "守墓人",
                "Jelly": "前锋",
                "Jue": "红夫人"
              },
              "note": "撞救+补撞+躲火 保住优势",
              "decode": "134",
              "kite": "41",
              "rescue": "1",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 4,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "win",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "D/爱哭鬼",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "前锋",
                "Jue": "小提琴家"
              },
              "note": "",
              "decode": "100",
              "kite": "21",
              "rescue": "2",
              "pallet": "0",
              "heal": "1"
            },
            {
              "n": 5,
              "survivor": "3:1",
              "hunter": "5:0",
              "total": "8:1",
              "result": "win",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "D/爱哭鬼",
              "mates": {
                "487": "勘探员",
                "lion": "杂技演员",
                "WY": "守墓人",
                "Jelly": "前锋",
                "Jue": "蜘蛛"
              },
              "note": "",
              "decode": "116",
              "kite": "58",
              "rescue": "2",
              "pallet": "0",
              "heal": "1"
            }
          ]
        },
        {
          "week": "Day2",
          "phase": "季后赛",
          "opponent": "GG",
          "bigScore": "4:23",
          "result": "draw",
          "bv": "BV1Y54y117nT",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "PPXia/26号守卫",
              "mates": {
                "487": "先知",
                "lion": "祭司",
                "WY": "佣兵",
                "Jelly": "前锋"
              },
              "note": "",
              "decode": "272",
              "kite": "65",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "PPXia/小提琴家",
              "mates": {
                "487": "调香师",
                "lion": "祭司",
                "WY": "佣兵",
                "Jelly": "前锋",
                "Jue": "红夫人"
              },
              "note": "",
              "decode": "53",
              "kite": "72",
              "rescue": "1",
              "pallet": "0",
              "heal": "0"
            },
            {
              "n": 3,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "祭司",
              "oppHunter": "xawm/26号守卫",
              "mates": {
                "487": "先知",
                "lion": "杂技演员",
                "WY": "佣兵",
                "Jelly": "祭司",
                "Jue": "红夫人"
              },
              "note": "求果冻心理阴影面积",
              "decode": "0",
              "kite": "60",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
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
          "bigScore": "16:11",
          "result": "win",
          "bv": "BV19T4y1F7b6",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "守墓人",
                "lion": "佣兵",
                "huan": "祭司",
                "Jelly": "前锋",
                "XRR": "雕刻家"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "勘探员",
                "lion": "佣兵",
                "huan": "先知",
                "Jelly": "前锋",
                "Jue": "爱哭鬼"
              },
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
              "result": "win",
              "half": "先人后屠",
              "jelly": "守墓人",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "huan": "冒险家",
                "Jelly": "守墓人",
                "Jue": "雕刻家"
              },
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
          "week": "W1D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bigScore": "6:10",
          "result": "draw",
          "bv": "BV1Cy4y1B7mS",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "舞女",
                "lion": "佣兵",
                "huan": "守墓人",
                "Jelly": "前锋",
                "XRR": "雕刻家"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "守墓人",
                "lion": "佣兵",
                "huan": "祭司",
                "Jelly": "前锋",
                "Jue": "雕刻家"
              },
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
          "week": "W1D5",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bigScore": "17:2",
          "result": "win",
          "bv": "BV15y4y1z7eN",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "5:0",
              "hunter": "2:2",
              "total": "7:2",
              "result": "win",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W2D2",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "5:12",
          "result": "draw",
          "bv": "BV1oK4y1Z7e6",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "1:3",
              "hunter": "2:2",
              "total": "3:5",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W3D1",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "12:13",
          "result": "draw",
          "bv": "BV1Xt4y1e7hZ",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "ppx/梦之女巫",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "huan": "祭司",
                "Jelly": "机械师",
                "Jue": "26号守卫"
              },
              "note": "开局盖了个板",
              "decode": "255",
              "kite": "38",
              "rescue": "0",
              "pallet": "1",
              "heal": "0"
            },
            {
              "n": 2,
              "survivor": "1:3",
              "hunter": "5:0",
              "total": "6:3",
              "result": "win",
              "half": "先人后屠",
              "jelly": "冒险家",
              "oppHunter": "ppx/雕刻家",
              "mates": {
                "487": "先知",
                "lion": "佣兵",
                "huan": "祭司",
                "Jelly": "冒险家",
                "Jue": "雕刻家"
              },
              "note": "冒险家狗狗祟祟走地窖",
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "红夫人",
              "mates": {
                "487": "调香师",
                "lion": "守墓人",
                "huan": "冒险家",
                "Jelly": "机械师",
                "Jue": "爱哭鬼"
              },
              "note": "",
              "decode": "84",
              "kite": "45",
              "rescue": "0",
              "pallet": "0",
              "heal": "0"
            }
          ]
        },
        {
          "week": "W4D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bigScore": "12:14",
          "result": "draw",
          "bv": "BV1Mz4y1k7em",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W4D4",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "3:15",
          "result": "draw",
          "bv": "BV1KV411Y7zC",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "1:3",
              "total": "1:8",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W4D5",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "13:4",
          "result": "win",
          "bv": "BV1VD4y1X7Lv",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "win",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W5D1",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "11:15",
          "result": "draw",
          "bv": "BV1hy4y1S7Qb",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "5:0",
              "total": "7:2",
              "result": "win",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W5D2",
          "phase": "常规赛",
          "opponent": "DOU5",
          "bigScore": "4:14",
          "result": "draw",
          "bv": "BV1Ly4y1S7x6",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "0:5",
              "hunter": "2:2",
              "total": "2:7",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W6D2",
          "phase": "常规赛",
          "opponent": "Tianba",
          "bigScore": "13:13",
          "result": "win",
          "bv": "BV13K4y1L7Sr",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "3:1",
              "hunter": "2:2",
              "total": "5:3",
              "result": "win",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "win",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W6D3",
          "phase": "常规赛",
          "opponent": "ZQ",
          "bigScore": "12:13",
          "result": "draw",
          "bv": "BV1ji4y157no",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "3:1",
              "total": "5:3",
              "result": "win",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W7D1",
          "phase": "常规赛",
          "opponent": "MRC",
          "bigScore": "4:14",
          "result": "draw",
          "bv": "BV1v64y1f7sc",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "2:2",
              "total": "4:4",
              "result": "draw",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
              "result": "draw",
              "half": "",
              "jelly": "",
              "oppHunter": "",
              "mates": {},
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
          "week": "W8D2",
          "phase": "常规赛",
          "opponent": "CPG",
          "bigScore": "11:13",
          "result": "draw",
          "bv": "BV1ky4y1i75g",
          "mvp": "",
          "note": "",
          "games": [
            {
              "n": 1,
              "survivor": "2:2",
              "hunter": "1:3",
              "total": "3:5",
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "前锋",
                "lion": "佣兵",
                "huan": "祭司",
                "Jelly": "机械师",
                "XRR": "雕刻家"
              },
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
              "result": "draw",
              "half": "先屠后人",
              "jelly": "机械师",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "huan": "祭司",
                "Jelly": "机械师",
                "Jiu9": "爱哭鬼"
              },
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
              "result": "draw",
              "half": "先人后屠",
              "jelly": "前锋",
              "oppHunter": "",
              "mates": {
                "487": "调香师",
                "lion": "佣兵",
                "huan": "空军",
                "Jelly": "前锋",
                "Jiu9": "宿伞之魂"
              },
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
          "week": "W7D2",
          "phase": "常规赛",
          "opponent": "Weibo",
          "bigScore": "—",
          "result": "draw",
          "bv": "",
          "games": [
            {
              "n": 1,
              "total": "—",
              "survivor": "",
              "hunter": "",
              "jelly": ""
            }
          ]
        },
        {
          "week": "W7D4",
          "phase": "常规赛",
          "opponent": "XROCK",
          "bigScore": "—",
          "result": "draw",
          "bv": "",
          "games": [
            {
              "n": 1,
              "total": "—",
              "survivor": "",
              "hunter": "",
              "jelly": ""
            }
          ]
        },
        {
          "week": "W7D5",
          "phase": "常规赛",
          "opponent": "Gr",
          "bigScore": "—",
          "result": "draw",
          "bv": "",
          "games": [
            {
              "n": 1,
              "total": "—",
              "survivor": "",
              "hunter": "",
              "jelly": ""
            }
          ]
        },
        {
          "week": "W8D1",
          "phase": "常规赛",
          "opponent": "GG",
          "bigScore": "—",
          "result": "draw",
          "bv": "",
          "games": [
            {
              "n": 1,
              "total": "—",
              "survivor": "",
              "hunter": "",
              "jelly": ""
            }
          ]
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

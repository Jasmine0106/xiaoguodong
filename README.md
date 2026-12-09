# 小果冻 · 庄园档案

第五人格职业选手 **小果冻（邹云辉 / Jelly）** 的非官方粉丝资料站。
纯静态：无框架、无构建、无后端，数据都在 `data/` 的 JS 文件里。

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页：Hero、关键数据、速览、五冠、时间线预览、名场面预览 |
| `profile.html` | 档案：基本信息、位置、昵称、趣闻、社交链接 |
| `career.html` | 生涯：完整时间线、五座冠军、亚军、个人荣誉 |
| `records.html` | 战绩：31 条赛事记录，可按 IVL / COA / 其他筛选 |
| `moments.html` | 名场面 6 条 + 图集（照片位） |
| `about.html` | 关于本站、资料来源、版权与纠错 |
| `404.html` | 静态托管的 404 页 |

## 怎么改内容（不用懂代码）

### 改文字
所有内容都在 `data/` 里，用记事本 / VS Code 打开即可：

- `data/profile.js` — 姓名、ID、队伍、生日、简介、昵称、趣闻、社交账号
- `data/career.js` — 时间线（`timeline`）、冠军（`titles`）、亚军（`runnerUps`）、个人荣誉（`personal`）、赛事记录（`records`）
- `data/moments.js` — 名场面（`moments`）与图集（`gallery`）

改完保存，刷新网页就能看到；如果是线上版本，见下面「发布」。

### 加照片
1. 把图片放进 `assets/img/`（建议文件名英文、小写，例如 `match-01.jpg`）
2. 首页/档案页的肖像位：在 `index.html` 和 `profile.html` 里把 `.portrait__inner` 整段替换成
   `<img src="./assets/img/portrait.jpg" alt="小果冻" />`
3. 图集：在 `data/moments.js` 的 `gallery` 数组中把 `src` 改成 `"./assets/img/match-01.jpg"`，`caption` 写图注

> 建议使用有授权的官方返图，并在图注里标注来源；本站为粉丝站，收到权利人异议会移除。

## 本地预览

直接双击 `index.html` 即可（`file://` 可用）。
想用本地服务器：

```powershell
python -m http.server 8123
# 打开 http://127.0.0.1:8123
```

## 发布（免费）

推荐 Netlify（免费子域名、自动 HTTPS）：

1. 注册 <https://app.netlify.com>
2. 新建站点，选择把整个 `xiaoguodong` 文件夹拖进去（或先上传到 GitHub 再连接仓库自动部署）
3. 到 Site settings → Change site name，改成 `xiaoguodong` → 网址变成 `https://xiaoguodong.netlify.app`

如果子域名被占用，可换 `xiaoguodong-idv`、`jelly-archive` 等。

## 资料来源

- 第五人格 BWIKI · 小果冻选手页：<https://wiki.biligame.com/dwrg/小果冻>
- 北京 WBG 官方微博 · 登场 IVL 六周年
- 第五人格赛事官方微博 · IVL 首位 300 胜局（2026-11-15）
- 虎扑 · WBG 人员变动（2026-05-25 转会公告）

成绩与个人信息按公开资料整理，非官方；发现错误欢迎指正。资料更新：2026-12。

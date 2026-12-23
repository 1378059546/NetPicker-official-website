# NetPicker 官方网站

NetPicker（Windows 按应用分流与断网工具）的多语言官方网站源码。站点是**零依赖的静态多页网站**：所有页面在构建时生成完整 HTML，不依赖客户端框架，便于搜索引擎抓取，也方便直接托管在 GitHub Pages 上。

- 在线访问（GitHub Pages）：<https://1378059546.github.io/NetPicker-official-website/>
- 主项目（软件源码）：<https://github.com/1378059546/NetPicker-Windows-Per-App-Router>
- 当前展示版本：`v0.1.0-test`（测试签名内核驱动，仅适合个人测试）

## 语言与页面

支持 8 种语言：

| 代码 | 语言 | 代码 | 语言 |
| --- | --- | --- | --- |
| `en` | English（默认，x-default） | `fr` | Français |
| `zh` | 简体中文 | `es` | Español |
| `ja` | 日本語 | `it` | Italiano |
| `de` | Deutsch | `ko` | 한국어 |

每种语言生成 4 个页面：

- `/{lang}/` — 产品概览（功能、对比、截图、安全提示）
- `/{lang}/download/` — 下载、SHA-256 校验、安装与卸载、系统要求
- `/{lang}/guide/` — 使用指南（工作原理、分流、断网、监控、数据文件、限制、源码构建）
- `/{lang}/faq/` — 常见问题（含安全相关问题锚点 `#safety`）

另外生成根路径语言网关（按浏览器语言跳转）、`404.html`、`sitemap.xml`、`robots.txt`、`site.webmanifest` 和 `.nojekyll`。

## 目录结构

```text
.
├─ brand/
│  └─ logo.png               # 2048×2048 透明底 Logo 源文件（gen_icons.py 读取）
├─ docs/                     # 构建产物（已提交，GitHub Pages 从 main 分支 /docs 发布）
├─ scripts/
│  ├─ build.mjs              # 构建入口：生成 docs/ 下所有 HTML 与索引文件
│  ├─ templates.mjs          # 页面模板、头部 SEO/hreflang/JSON-LD、页脚
│  ├─ site-config.mjs        # 站点 URL、语言、版本、下载地址、哈希等常量
│  ├─ preview.mjs            # 本地预览服务器（模拟 /NetPicker-official-website 子路径）
│  ├─ gen_icons.py           # 由 brand/logo.png 生成网站 Logo、favicon、PWA 图标
│  └─ gen_og.py              # 使用 icon-512.png 生成 8 种语言的 1200×630 OG 图（Pillow）
└─ site/
   ├─ content/               # 8 种语言的内容源文件（en/zh/ja/de/fr/es/it/ko.mjs）
   └─ assets/
      ├─ css/style.css       # 深色 Fluent 主题与响应式样式
      ├─ js/main.js          # 渐进增强：移动菜单、语言菜单、复制按钮、滚动显现
      └─ img/                # Logo、图标、OG 图、应用截图（screens/{zh,en,ja}/）
```

## 本地构建与预览

需要 Node.js 18+（开发时使用 v22）。网站本身没有 npm 依赖，无需 `npm install`。

```powershell
# 完整构建 8 种语言到 docs/
node scripts/build.mjs

# 只构建部分语言（用于写翻译时快速检查；最终提交前必须跑完整构建）
$env:LANGS = 'zh'; node scripts/build.mjs

# 本地预览（http://127.0.0.1:4173/NetPicker-official-website/en/）
node scripts/preview.mjs
```

说明：

- 每次构建会先清空 `docs/` 再重新生成，**不要手工修改 `docs/` 里的文件**。
- 构建会校验非英文内容的结构、数组长度、指南章节 id/顺序等是否与 `en.mjs` 一致；缺失字段或结构不符会导致构建失败。
- 构建过程只拷贝 `site/assets/`，不会执行 `site/assets/` 下的脚本。

## 修改内容

### 文案与翻译

编辑 `site/content/<lang>.mjs`。`en.mjs` 是结构基准，其他语言必须保持相同的键、数组长度和顺序。

- `{{...}}` 标记会在页面上渲染为行内代码（如 `{{ALE_BIND_REDIRECT}}`、`{{C:\\ProgramData\\NetPicker}}`），其中的脚本名、路径、注册表项等技术内容保持原样不翻译。
- 正文中的 `**...**` 会渲染为加粗。
- 简体中文、英文、日文有对应界面截图；其他语言复用英文截图，并通过 `home.screens.languageNote` 说明。
- 修改文案后重新运行 `node scripts/build.mjs`。

### 版本、下载地址与校验值

集中在 `scripts/site-config.mjs`：`VERSION`、`RELEASE_TAG`、`RELEASE_DATE`、`ZIP_NAME`、`ZIP_SIZE_BYTES`、`DOWNLOAD_URL`、`SHA256` 等。发新版本时更新这些常量，并同步各语言文案中出现的版本号、日期、文件大小和哈希值，然后重新构建。

### 替换 Logo（`brand/logo.png`）

站点 Logo 已替换为正式设计稿：源文件为 `brand/logo.png`（2048×2048 透明底高清 PNG，不随 `docs/` 发布）。

更换或调整 Logo 后，按以下顺序重新生成并构建：

1. 用新图覆盖 `brand/logo.png`（建议透明底正方形 PNG）。
2. 运行 `python scripts/gen_icons.py`，按需调整脚本顶部的 `TILE_INSET`、`FULL_INSET`、`TILE_RADIUS`：
   - `logo.png`、`logo-64.png`：透明 Logo，用于页头、页脚与 404 页
   - `favicon.ico`、`favicon-32.png`：深色圆角方块底 + Logo，浅色/深色标签栏都清晰
   - `apple-touch-icon.png`、`icon-192.png`、`icon-512.png`：深色不透明全幅底，Logo 位于安全区
3. 运行 `python scripts/gen_og.py` 重新生成 8 张 1200×630 OG 分享图（使用 `icon-512.png`；需要 Pillow 和 Windows 字体，其他系统可用 `NP_FONT_DIR` 指定字体目录）。
4. 运行 `node scripts/build.mjs` 并检查页头、页脚、favicon、manifest 与 OG 图。

### 截图与 OG 图

- 应用截图位于 `site/assets/img/screens/zh|en|ja/{split,picker,block}.webp`，替换同名文件即可。
- OG 图位于 `site/assets/img/og/<lang>.png`，由 `python scripts/gen_og.py` 生成（依赖 Pillow 和 Windows 自带字体；其他系统可用 `NP_FONT_DIR` 指定字体目录）。
- 新增语言或截图语言时，需要同步更新 `scripts/site-config.mjs` 与 `scripts/gen_og.py` 中的映射。

## 部署到 GitHub Pages

当前仓库的设置是：`main` 分支 / `docs` 目录。每次修改内容后：

```powershell
node scripts/build.mjs
git add -A
git commit -m "Update site content"
git -c http.proxy= -c https.proxy= push origin main
```

推送后等待 1–2 分钟，GitHub Pages 会自动发布 `docs/`。`.nojekyll` 已包含在产物中，避免 Jekyll 处理静态资源。

### 更换自定义域名

站点的 canonical、hreflang、sitemap、OG 图等使用绝对地址，默认是项目地址 `https://1378059546.github.io/NetPicker-official-website`。以后绑定自定义域名（例如 `https://netpicker.example`）时：

```powershell
$env:SITE_URL = 'https://netpicker.example'
$env:BASE_PATH = ''
node scripts/build.mjs
```

然后在仓库 Settings → Pages 中配置 Custom domain，并把生成的 `docs/CNAME`（内容为域名）一并提交。切换前请确认 DNS 与 HTTPS 证书已配置好。

## 内容与免责声明

- 网站如实说明当前内核驱动为**测试签名**，需要关闭 Secure Boot 并开启 Windows 测试模式；不建议用于共享、公司管理或敏感设备。
- 当前版本号、发布日期、文件大小与 SHA-256 以 GitHub Release `v0.1.0-test` 为准。
- 软件以 MIT 许可证开源；ForceBindIP 及其他第三方名称仅用于事实性兼容对比，各自商标归其权利人所有。

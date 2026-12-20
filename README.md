# HALK · 摄影与学术作品集

GitHub Pages 直接发布 main 分支的根目录。首页和公开栏目使用静态 HTML、CSS、JavaScript 和响应式图片。学术资料仍在浏览器本地解锁。

| 入口 | 内容 |
| --- | --- |
| [首页](https://halkxjtu.github.io/) | HALK 作品与学术概览 |
| [摄影](https://halkxjtu.github.io/photography/) | 新疆五组旅行摄影，共 94 幅 |
| [学术](https://halkxjtu.github.io/academic/) | 中英意三语的学术主页，含论文图集、教育经历和项目，需访问密码或邀请码 |
| [研究](https://halkxjtu.github.io/research/) | 两篇已发表论文、DOI、研究经历及项目入口 |
| [设计](https://halkxjtu.github.io/design/) | Group 17 的交互建筑设计作品 |
| [索引](https://halkxjtu.github.io/index/) | 按照片、论文、设计或学术资料浏览 |
| [关于](https://halkxjtu.github.io/about/) · [联系](https://halkxjtu.github.io/contact/) | 简介、ORCID 和公开邮箱 |

登录页使用阿禾公路系列的《Road North 15》。摄影素材均从本站加载，每幅保留三种宽度和两种格式。照片原片、私人名单、发码数据库和发布密钥不随站点发布。

站点根目录保留用于退出旧缓存的 gate-sw.js。学术阅读器位于 academic/，仅在该目录注册自己的服务工作线程。原有 /legacy.html 和章节锚点仍指向对应的学术内容。

## 修改公开页面

维护公开页面时，在 `studio-src/` 下执行 `npm ci`，再执行 `npm run build`。前端源码和构建脚本会生成根目录静态网页以及 `studio/` 下的共享资源。所有图片使用现有 `photos/` 和 `media/` 目录。无需在 GitHub Pages 安装依赖或运行后端。

在仓库根目录执行 `node --test tools/*.test.mjs access-service/*.test.mjs` 检查归档、站内链接和授权工具。学术登录页直接维护在 `academic/`。学术正文及受保护图片仅在私有工作区修改，发布时另行加密。不要向此仓库提交未加密的学术原稿、管理配置和私人名单。

## 访客与计数

- 访客打开 https://halkxjtu.github.io/academic/ 输入访问密码或粘贴邮件中的专属邀请码。共用密码不计入专属邀请次数。新码以 `inv-` 开头，后接收件人的英文姓名和 10 个随机小写英文字母，词间用连字符连接。姓名按收件人使用的顺序填写，例如 `Jing Hao` 在码中写作 `jing-hao`。既有长码也可使用，两种写法共用同一个访问计数。GitHub 上的 `academic/invitation-grants.json` 仅包含随机标识和加密授权。
- 计数服务为 `https://halk-invite-access.kkwanfy.chatgpt.site/access/visits`。浏览器发送由邀请码单独派生的计数凭据和随机事件编号。服务保存匿名计数，包括重试去重所需的记录。收件人备注在站主的电脑上管理。
- 刷新或切换语言、版式会沿用当前会话。统计服务无法连接时仍可解锁，浏览器在条件允许时补报。长期断网、未再次打开或清理浏览器数据可能导致少记。转发邀请码会共用该码的计数。
- GitHub Pages 提供的是可下载的资料。已解锁的访客可以保存已展示的内容，以前公开过的历史提交和缓存也可能保留旧版。

## 本机预览和正式邀请

使用 Node.js 24，运行 `node tools/preview.mjs` 后打开 http://127.0.0.1:4173/ 。该地址使用独立的本机测试库，也支持站主已配置的四位个人密码。正式邀请仍使用个人专属码。

正式管理使用站主电脑上的私有 `operator.json`。在 PowerShell 中，将 `$env:SITE_OPERATOR_CONFIG` 设为该文件的绝对路径，设置 `$env:SITE_OPERATOR_PORT = '4175'`，再运行 `node tools/invitations.mjs`。在 http://127.0.0.1:4175/ 分配邀请码、查看成功次数。默认的本机测试管理位于端口 4174，使用独立数据库。私有配置、邀请码池、名单及发布密钥均应保存在仓库外并由站主备份。

| 操作 | 已选择正式配置后的命令 |
| --- | --- |
| 建立或复用本站的私有邀请码池 | `node tools/invitations.mjs init` |
| 生成本版公开授权文件 | `node tools/invitations.mjs export` |
| 向 Sites 登记匿名计数摘要 | `node tools/invitations.mjs register` |
| 为新收件人分配邀请码，或为旧码绑定英文姓名 | `node tools/invitations.mjs create "收件人备注" "English Name"` |
| 取回已分配的邀请码 | `node tools/invitations.mjs create "收件人备注"` |
| 按收件人查看计数 | `node tools/invitations.mjs list` |
| 停用邀请码 | `node tools/invitations.mjs revoke <标识>`，随后重新导出并发布授权文件 |

从已发布的池中给每位老师分配一个码，每人一封邮件，附同一个主页网址及该收件人的码，并说明主页统计成功解锁次数。新分配不需要逐封重新发布。停用会在更新后的 GitHub 授权文件发布后阻止新的解锁。已有会话可继续使用至到期。

## 更新主页

在独立私有工作区维护 HTML、CSS、脚本与资料。运行 `node tools/pack-site.mjs "私有原稿目录" "新的输出目录"` 创建新的一批密文。若需要计数，打包前将 `SITE_STATS_ENDPOINT` 设为本页所列的 HTTPS 计数接口。发布密钥保存在仓库外的私有 releases 目录。将配套的 `vault/`、`gate-config.json` 放入发布目录下的 academic/，然后用同一私有池执行 `export` 得到与该发布编号匹配的 `academic/invitation-grants.json`。这三者需一起发布。新内容的密钥只在站主机生成，Sites 配置只包含统计管理令牌。

更新内容会更换密钥。需要继续使用原有共用访问密码时，在新版本打包完成后通过私有标准输入执行 `node tools/shared-password.mjs set`。发布前验证密码、邀请码、语言、版式和统计回执。短密码容易被猜中，请勿存放敏感材料。

# OpsProof Forge · 阶段 1 状态

更新时间：2026-12-10（Asia/Shanghai）

## 阶段 2B 状态（已注册并成功部署到 Atlassian Forge 云端 ✅）

| 项目 | 实测状态 | 结论 |
|---|---|---|
| 凭据文件 | 已核验 | `/Users/tom/.orca/forge_codegeist.env` 权限为 600；未读取/打印内容 |
| Developer Space | 已创建 | `OpsProof Space`（归属 `djgarbage@gmail.com`） |
| Forge register | 成功 | `OpsProof` 已注册，App ID：`ari:cloud:ecosystem::app/0f8718c6-b381-40be-8984-ab241d8448a5`（含 `development` / `staging` / `production` 三套环境） |
| 依赖与单测 | 成功 | 补齐 `@forge/react` / `@forge/bridge` / `react`；`node --test` 2/2 通过 |
| Forge lint | 成功 | 修复 `jira:issuePanel.icon` 与 `handler: backend/index.handler` 后 `No issues found.`（0 errors, 0 warnings） |
| Forge deploy | 成功 | `v2.0.0` 已部署至 `development` 与 `production` 双环境，且 CLI 明确提示 **eligible for the Runs on Atlassian program** |
| 免费 Jira 安装 | 成功 ✅ | 已实装至 `https://djgarbage.atlassian.net` Jira Cloud（`production`，Installation ID `a714e289-855d-443f-954b-bfd3e05c295c`，`status: COMPLETED`） |
| Devpost 提交包 | 就绪 ✅ | 英文提交稿与 3 分钟演示脚本已落盘 `DEVPOST_SUBMISSION.md`（10,650 字符） |

## 阶段 2 进展（未完成）

| 项目 | 状态 | 实测结果 |
|---|---|---|
| 指定技能 | 已读取 | 遵守 ¥0、不绑卡、不明文凭据、Orca-only、单里程碑落盘要求 |
| Forge lint | 阻塞 | `HOME=/Users/tom npx forge lint` 首次触发 Forge CLI 用量分析交互，在非 TTY 退出；已将 usage-analytics 设为 false 后重试，返回 `Not logged in`，所以目前未完成 schema lint |
| CLI / Node | 注意 | 本地 Forge CLI 12.22.0，建议升级到 16.1.0；提示仅支持 Node 22/24，本机 Node 26.13.1 不保证兼容 |
| Orca 登录页/API Token | 未操作 | CUA 浏览器宿主不可用，浏览器清单为空；没有查看、创建或传输 token，也未触发安全二次确认 |
| register / deploy / install | 未执行 | 缺 Forge 登录凭据，不能安全继续；app id 保持占位符，开发站点存在性未验证 |

重试前置：恢复 Orca 内置浏览器后，由用户按账号安全流程创建/提供 Forge API Token；Token 仅通过无回显临时环境变量传给 Forge CLI，不写入文件或日志。之后先用 Forge 支持的 Node 版本与当前 CLI 版本执行 lint，再 register/deploy；install 时核对免费开发站点且不选择付款/绑卡升级。

| 项目 | 状态 | 已验证结论 |
|---|---|---|
| 独立工程 | 完成 | `competitions/codegeist-2026-opsproof/`；未改动原静态演示项目 |
| 本机环境 | 完成 | Node v26.13.1、npm 11.20.0 可用；未发现全局 Forge CLI；npm registry 可查询，`@forge/cli` 最新查询版本 16.1.0、`@forge/resolver` 2.0.2 |
| Forge 骨架 | 完成 | 已有 `manifest.yml` Jira issue panel、Forge React UI、resolver、三组离线事故场景、证据账本与破坏性动作阻断 |
| 本地单测 | 完成 | `node --test`：2 项通过；`node --check src/backend/index.js` 通过。未安装依赖，单测在 Forge resolver 缺失时走纯逻辑路径 |
| Atlassian 登录/部署 | 未做 | 需先在 Orca 内置浏览器完成免费的 Atlassian 开发者账号/站点登录；尚未部署或创建云端资源 |

## 阶段 1 实测命令

```sh
cd /Users/tom/Desktop/workspace/competitions/codegeist-2026-opsproof
node --test
node --check src/backend/index.js
```

## 下一步：登录后运行

只使用免费开发者站点；遇到试用收费升级、付款或绑卡页面立即退出。

```sh
npm install
npx forge login
npx forge lint
npx forge register
```

`forge register` 后将 CLI 生成的 app id 写回 `manifest.yml` 的 `app.id`（当前为占位符），再执行：

```sh
npx forge deploy
npx forge install
npx forge tunnel
```

`forge install` 需选择自己的 Jira Cloud 开发站点。登录、注册、部署与安装均未在本阶段执行；部署命令需联网并使用 Atlassian 账号。确认 Codegeist 官方规则及免费站点资格后再提交比赛。

## 需继续处理

- `manifest.yml` 中 `app.id` 是占位值，注册后替换。
- 运行 `npm install` 后执行 `npx forge lint`；按实际 CLI schema 修正兼容性问题。
- Orca 浏览器访问宿主在本次工具调用中显示不可用，故未打开 Atlassian 登录页面。

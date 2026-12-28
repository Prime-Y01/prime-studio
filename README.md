# Primey Studio

Prime-Y01 的中文项目主页，包含 DSH会话联合插件、Coord-JC 插件、DSH 屏幕指导、Family App 和 AstrBot Companion。直接打开 `index.html` 即可本地浏览。安装包指向各自公开发布的版本。

## 选对安装方式

三个 DSH 插件在 DeepSeek Harness 里安装。予其真实在 AstrBot 插件市场安装。Family App 需要手动下载并解压。

### DSH会话联合插件

在 DSH「插件」启用「自定义插件索引」→「发现」→「添加索引源」，填入 `https://github.com/Prime-Y01/coord-bus`，其余留空并保存。找到「DSH会话联合插件」，点「安装」并启用。以后在「发现」刷新并点「更新」。通常不用下载任何文件。[完整步骤与备用手动安装](./coord-bus.html#install)

旧会话进入顾问模式后，新建主会话，选工作区并点「接手会话」，选顾问并确认。新会话会收到前任关于各项工作、文件与待办的答复，无需角色或租约。

### Coord-JC 插件

在同一个会话里选择多个模型参与对话。运行 DSH 的电脑可调用 Git 时，可添加项目仓库作为自定义索引源。也可以手动安装 TGZ。[安装与配置](./coord-jc.html#install)

### DSH 屏幕指导 v0.1.0（Windows x64 预览版）

在运行 DSH 0.4.0-rc.1 的电脑上[下载 TGZ](https://github.com/Prime-Y01/dsh-screen-guide/releases/download/v0.1.0/local-screen-guide-0.1.0.tgz)，保留压缩格式，在「插件 → 添加插件」里填写文件完整路径并安装。打开普通会话，点击标题旁的「屏幕指导」，选择观察范围，核对收图模型，再开始观察。可独立使用，无需安装其他项目。[安装与隐私说明](./screen-guide.html#install)

### 予其真实 · 伴侣引擎（v1.4.0）

先确认 AstrBot 已配置模型、消息平台，并且能正常聊天。在管理面板打开「插件 → 插件市场」，搜「予其真实」或「伴侣引擎」，核对发布者 `prime-y01` 后点安装。回「已安装」确认启用且无加载失败；不用手动下载或上传 ZIP。管理员私聊 bot 发 `/面板`，在运行 AstrBot 的电脑打开它回复的地址。用已绑定的主人账号试聊，并在面板查看活动；主动私聊默认关闭。[安装、服务器访问提示和备选办法](./companion.html#install)

### Family App v0.5.0（Windows）

1. 从 [Python 官网](https://www.python.org/downloads/windows/)安装 Python 3.10 或更高版本，安装时勾选 `Add python.exe to PATH`。新开终端输入 `python --version` 确认版本。
2. [下载 Windows 版 ZIP](https://github.com/Prime-Y01/family-app/releases/download/v0.5.0/family-app-v0.5.0.zip)。文件名是 `family-app-v0.5.0.zip`，不要下载 Source code。
3. 右键 ZIP 选「全部解压」，选普通短路径，例如 `D:\Family`。不要在压缩包里直接启动。
4. 打开解压后的文件夹，双击 `run.bat`，保持黑色窗口开着。
5. 在这台电脑上手动打开浏览器，访问 `http://127.0.0.1:8760/`（以窗口显示为准）。不会自动弹出桌面窗口；关闭黑色窗口就会停止服务。
6. 初次打开没有成员是正常的。点「＋」添加成员，选择供应商模板，填自己的 API Key 和可用模型 ID，保存。与它私聊「报你的模型名」测试。只配一个就能开始；需要联网，安装包不含密钥和额度。[图文页面与排查提示](./family.html#install)

- **私聊绘图**　在「🔑 密钥」填写有调用权限的密钥。点 GPT 或通义千问（Qwen）成员旁的 ✎，打开「绘图模型」，核对模型与服务地址，点「同意并导入绘图模型」，再进入该成员的私聊。填写描述，可选最多 3 张参考图，每次生成 1 张。可用模型、参考图功能及费用取决于接口和账号权限。
- **多模型评审**　在聊天顶部打开「多模型评审」，选择 2–6 个已配置的成员。它们分别收到同一份简报并独立作答，结果按选择顺序展示。
- **数据流向**　密钥保存在本机，调用时用于向导入时确认的服务地址鉴权。绘图描述和所附参考图会发送给该服务。描述和生成的图片保存在本机，私聊记录只保留参考图的数量和校验值。评审简报会分别发送给参加评审的模型。

## 使用 GitHub Pages 上线

1. 在自己的 GitHub 帐号创建公开仓库，可取名 `prime-studio`。如果希望使用帐号根域名，可使用 `Prime-Y01.github.io` 作为仓库名。
2. 解压网站 ZIP，打开其中的 `prime-studio` 文件夹，把里面的文件和 `downloads` 等子目录上传到仓库根目录。确认仓库首页能直接看到 `index.html`。
3. 在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，选 `main` 和 `/(root)`，保存。
4. 等 Pages 部署完成，用设置页的 **Visit site** 打开。普通项目仓库的网址通常是 `https://prime-y01.github.io/prime-studio/`，实际地址以设置页为准。
5. 打开五个项目页，检查首页项目切换、演示、下载与反馈入口，并沿「下一个项目」确认能回到起始页。

## 更新网站

从 DSH会话联合插件 v0.14.0 开始，首页和详情页共用 GitHub 的固定最新版附件名 `local-coord-bus.tgz`。浏览器匿名读取 `/repos/Prime-Y01/coord-bus/releases/latest` 展示正式版本标签，不使用令牌；若 API 限流、断网或禁用 JS，仍保留“最新正式版”发布页与固定下载链接。以后发布正式 Release 并上传同名附件即可，不必再提交网站或复制安装包。该机制仅更新 DSH会话联合插件的版本与下载入口，不自动改写功能指南，也不影响其他产品。交互演示使用合成内容，不调用模型。

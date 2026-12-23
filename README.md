# Primey Studio

Prime-Y01 的中文项目主页，包含协调板、Family App 和 AstrBot Companion。直接打开 `index.html` 即可本地浏览。样式与交互随站提供；安装包指向各自公开发布的版本。

## 下载后怎么用

下载完整网站 ZIP 后，先解压整个压缩包，再双击其中 `prime-studio` 目录下的 `index.html`。在首页选择一个产品，点「下载」取得对应安装包。产品详情页的「安装与首次使用」列出了安装步骤。

### 协调板

在 DSH「插件」启用「自定义插件索引」→「发现」→「添加索引源」，填入 `https://github.com/Prime-Y01/coord-bus`，保存后安装协调板。以后在「发现」刷新并点「更新」。如需手动安装，可[下载最新版 TGZ](https://github.com/Prime-Y01/coord-bus/releases/latest/download/local-coord-bus.tgz)，在「添加插件」输入安装包的完整路径。

旧会话进入顾问模式后，新建主会话，选工作区并点「接手会话」，选顾问并确认。新会话会收到前任关于各项工作、文件与待办的答复，无需角色或租约。

### Family App v0.5.0

从 [v0.5.0 发布页](https://github.com/Prime-Y01/family-app/releases/tag/v0.5.0) 的 Assets 下载 `family-app-v0.5.0.zip` 并完整解压。安装 Python 3.10 或更高版本，确认 `python` 已加入 PATH。双击 `run.bat`，保持窗口打开，用浏览器访问启动窗口显示的本机地址（默认 `http://127.0.0.1:8760/`）。

- **私聊绘图**　在「🔑 密钥」填写有调用权限的密钥。点 GPT 或通义千问（Qwen）成员旁的 ✎，打开「绘图模型」，核对模型与服务地址，点「同意并导入绘图模型」，再进入该成员的私聊。填写描述，可选最多 3 张参考图，每次生成 1 张。可用模型、参考图功能及费用取决于接口和账号权限。
- **多模型评审**　在聊天顶部打开「多模型评审」，选择 2–6 个已配置的成员。它们分别收到同一份简报并独立作答，结果按选择顺序展示。
- **数据流向**　密钥保存在本机，调用时用于向导入时确认的服务地址鉴权。绘图描述和所附参考图会发送给该服务。描述和生成的图片保存在本机，私聊记录只保留参考图的数量和校验值。评审简报会分别发送给参加评审的模型。

## 使用 GitHub Pages 上线

1. 在自己的 GitHub 帐号创建公开仓库，可取名 `prime-studio`。如果希望使用帐号根域名，可使用 `Prime-Y01.github.io` 作为仓库名。
2. 解压网站 ZIP，打开其中的 `prime-studio` 文件夹，把里面的文件和 `downloads` 等子目录上传到仓库根目录。确认仓库首页能直接看到 `index.html`。
3. 在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，选 `main` 和 `/(root)`，保存。
4. 等 Pages 部署完成，用设置页的 **Visit site** 打开。普通项目仓库的网址通常是 `https://prime-y01.github.io/prime-studio/`，实际地址以设置页为准。
5. 打开三个项目页，试用演示，检查下载和反馈入口，然后把正式网址填入征集表。

## 更新网站

从协调板 v0.14.0 开始，首页和详情页共用 GitHub 的固定最新版附件名 `local-coord-bus.tgz`。浏览器匿名读取 `/repos/Prime-Y01/coord-bus/releases/latest` 展示正式版本标签，不使用令牌；若 API 限流、断网或禁用 JS，仍保留“最新正式版”发布页与固定下载链接。以后发布正式 Release 并上传同名附件即可，不必再提交网站或复制安装包。该机制仅更新协调板的版本与下载入口，不自动改写功能指南，也不影响其他产品。交互演示使用合成内容，不调用模型。

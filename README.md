# Primey Studio

Prime-Y01 的中文项目主页，包含协调板、Family App 和 AstrBot Companion。直接打开 `index.html` 即可本地浏览。页面使用相对路径，样式、交互及协调板安装包随站提供。Family App 与 AstrBot 的下载入口指向各自公开发布的版本。

## 下载后怎么用

下载完整网站 ZIP 后，先解压整个压缩包，再双击其中 `prime-studio` 目录下的 `index.html`。在首页选择一个产品，点「下载」取得对应安装包。产品详情页的「开始使用」说明了安装步骤和第一次使用时可以尝试的操作。

## 使用 GitHub Pages 上线

1. 在自己的 GitHub 帐号创建公开仓库，可取名 `prime-studio`。如果希望使用帐号根域名，可使用 `Prime-Y01.github.io` 作为仓库名。
2. 解压网站 ZIP，打开其中的 `prime-studio` 文件夹，把里面的文件和 `downloads` 等子目录上传到仓库根目录。确认仓库首页能直接看到 `index.html`。
3. 在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，选 `main` 和 `/(root)`，保存。
4. 等 Pages 部署完成，用设置页的 **Visit site** 打开。普通项目仓库的网址通常是 `https://prime-y01.github.io/prime-studio/`，实际地址以设置页为准。
5. 打开三个项目页，试用演示，检查下载和反馈入口，然后把正式网址填入征集表。

## 更新网站

首页和各项目页均为静态 HTML。更新协调板时替换 `downloads` 内的包并同步页面链接和版本。其它项目的下载入口指向特定 GitHub Release，发布新版后同步修改项目页。交互演示使用合成内容，在访客浏览器本地运行，不调用模型。

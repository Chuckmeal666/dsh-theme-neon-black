# 让主题出现在插件市场：操作步骤

主题已经发布在 npm（`dsh-theme-neon-black@1.0.0`），别人现在就能装。要让它在
**插件市场 / 精选列表**里出现，还需要你完成下面两件事：建一个 GitHub 仓库、
提交一次收录申请（PR）。

> 这台机器直连 GitHub 会超时，所以这一步只能你在浏览器里做；如果 GitHub 打不开，
> 先开代理/VPN。

---

## 第一部分：把代码传到 GitHub

1. 打开 https://github.com/new
2. **Repository name** 填：`dsh-theme-neon-black`
3. 选 **Public**，其它不用勾（不要勾 "Add a README file"）
4. 点 **Create repository**
5. 在新仓库页面点 **uploading an existing file**（或直接把文件拖进浏览器窗口）
6. 打开本机这个文件夹：

   ```
   C:\Users\admin\Documents\deepseek-harness\default-workspace\dsh-theme-neon-black
   ```

   把它里面的**全部文件和文件夹**拖进 GitHub 的上传区（`publish` 文件夹可以一起传，
   也可以不传）
7. 在下方 **Commit changes** 里写一句：`Add dsh-theme-neon-black 1.0.0`，点提交

传完后，仓库首页应该能看到 `README.md`（会渲染成主题介绍）和 `client.js`、`package.json` 等文件。

### 建议：把仓库地址写回 npm

下次发版时在包目录执行（把 `你的用户名` 换成真实的）：

```powershell
cd C:\Users\admin\Documents\deepseek-harness\default-workspace\dsh-theme-neon-black
npm pkg set repository.type=git
npm pkg set repository.url=git+https://github.com/你的用户名/dsh-theme-neon-black.git
npm version patch
npm publish --access public
```

这样 npm 页面上会显示源码仓库链接，市场条目也会更完整。

---

## 第二部分：提交收录申请（PR）

1. 打开 https://github.com/awesome-dsh-plugin/awesome-dsh-plugin
2. 点右上角 **Fork**
3. 在你 fork 出来的仓库里打开 `README.md`，点右上角铅笔图标（Edit）
4. 搜索 `### Themes & Appearance`，在它下面的条目里**按 owner 名字母序**插入一行
   （具体文字见 `PR-ENTRY.md`，把 `你的用户名` 换成实际的 GitHub 用户名）
5. 页面下方 **Commit changes**，提交到你的 fork
6. 回到原仓库，会出现 **Compare & pull request** 按钮，点它
7. 标题和正文照 `PR-ENTRY.md` 里的内容粘贴，提交

维护者审核通常一天内处理；合并后市场与精选站点会自动收录。
（审核标准：能用 `dsh plugin add` 安装、描述与实际一致、分类正确、有人在维护。）

---

## 申请之后的更新流程

以后改了主题：在包目录改 `version`（例如 `1.0.1`）→ `npm publish` → 在 GitHub 仓库
提交同样的改动。市场里已装的用户就能看到新版本。

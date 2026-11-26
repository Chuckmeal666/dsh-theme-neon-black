# 可直接粘贴的文字

下面所有 `你的用户名` 都要替换成你的 GitHub 用户名（不是 npm 的用户名）。

## 1. 精选列表 `README.md` 里要加的那一行

插入位置：`### Themes & Appearance` 下面，按 owner 名字母序排列。

```markdown
- [你的用户名/dsh-theme-neon-black](https://github.com/你的用户名/dsh-theme-neon-black) - Black DSH theme with neon-green selection frames, an always-on electric composer frame, WeChat-green sent-message bubbles, and a 30% taller composer.
```

## 2. PR 标题

```
Add dsh-theme-neon-black (Themes & Appearance)
```

## 3. PR 正文

```markdown
Adds `dsh-theme-neon-black`, a black Web theme for DeepSeek Harness.

- npm: https://www.npmjs.com/package/dsh-theme-neon-black (1.0.0)
- Install: `dsh plugin --profile <profile> add dsh-theme-neon-black`
- Repository: https://github.com/你的用户名/dsh-theme-neon-black
- Category: Themes & Appearance

What it does:

- One diagonal near-black wash across the whole window (`#0d0d0d` to `#000000`), with the sidebar and conversation column transparent.
- Neon `#8CFF00` for selection frames, the focus ring, the caret, checked switches, and active toolbar frames.
- The composer carries an always-on neon frame: a ring plus two light bands chasing each other around the border, with a flicker and a bloom; focus thickens it. The composer is 30% taller (127px resting instead of 98px).
- Sent messages become WeChat-green `#95EC69` bubbles with near-black ink, dark-green secondary text, and 12px corners.
- Dark mode only: it works as a token override layer, so the Appearance preference stays Dark, Light keeps the stock palette untouched, and disabling the plugin restores the stock dark scheme.
- Verified on DSH 0.2.2-rc.5: it loads, the wash paints across the window, the composer frame and bubble rules apply, and the published tarball installs with `dsh plugin add`.
```

## 4. 提交 GitHub 仓库时的 commit 信息

```
Add dsh-theme-neon-black 1.0.0
```

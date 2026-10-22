# 中英双语网站 / Bilingual Academic Homepage

## 查看与发布 / Preview and deployment

- 直接打开 html_source_file/index.html 查看完整预览。/ Open html_source_file/index.html for the standalone preview.
- 默认中文，顶部 English / 中文 按钮切换整页语言，并记住选择；浏览器禁用存储时仍可切换。/ The default language is Chinese. The top button switches the entire page and remembers the choice when storage is available.
- 将本目录源码上传至原有主页仓库根目录，保留原有 GitHub Pages / Jekyll 部署方式。/ Upload this source directory to the repository root and keep the existing GitHub Pages / Jekyll deployment workflow.
- html_source_file 是独立静态预览副本，已从 Jekyll 构建中排除。/ html_source_file is a standalone preview excluded from Jekyll builds.

## 内容维护 / Content maintenance

| 内容 / Content | 文件 / File |
| --- | --- |
| 首页简介、教育、动态、荣誉、学术服务 / Main page | index.md |
| 精选论文原始数据及中文译名 / Selected papers and translations | _data/selected_publications.yml |
| 精选论文图文模板 / Selected paper cards | _includes/selected-publications.html |
| 按年份排列的规范引用 / References by year | _data/publications.yml, _includes/publications.md |
| 研究方向与中英文示意图 / Research and diagrams | _includes/research.html, assets/img/research/ |
| 项目、学生、招生说明 / Projects, students, admissions | _includes/projects.html, _includes/students.html, _includes/potential-students.html |
| 软件著作权 / Software copyrights | _includes/software-copyrights.html |
| 联系方式 / Contact | _includes/services.md, _config.yml |
| 导航、个人信息栏 / Navigation and sidebar | _layouts/homepage.html |
| 语言切换与样式 / Language switch and styles | assets/js/language-switcher.js, assets/css/academic-sections.css |

## 本次修订 / This revision

- 恢复原始压缩包中全部 10 篇 Selected Publications，置于 Publications 下，保留原图、完整作者及贡献标记、原始论文与代码链接。/ All 10 original Selected Publications are restored within Publications, preserving figures, complete author lists and contribution markers, and original paper/code links.
- 同时保留 News 涉及的全部 14 篇论文的按年份 GB/T 7714—2015 引用。/ All 14 papers from News remain in the references by year.
- 精选论文的历史显示年份保留原始数据；规范引用列表采用核实后的正式出版年份。/ Selected cards retain their original historical year labels; formal references use verified publication years.
- 中文显示论文译名供理解，规范引用保留原始英文题名和作者姓名。原始论文框架图保留其发表时语言。/ Chinese translations aid reading; formal citations and original paper figures retain their source language.
- 全站邮箱统一为 yaoxinjie@kust.edu.cn，所有邮件链接由 _config.yml 中的 email 字段生成。/ All contact links use yaoxinjie@kust.edu.cn from the email field in _config.yml.
- 20 条 News 均保留其事件与时间，并提供中英版本。/ All 20 news events and dates are retained in both languages.

## 重新生成预览 / Regenerate the preview

需要 Node.js。/ Requires Node.js.

    npm install --no-save --package-lock=false liquidjs yaml sass marked
    node scripts/build-preview.cjs

静态预览生成器使用 LiquidJS、marked 和 Sass，不替代原生 Jekyll 构建。/ The preview generator uses LiquidJS, marked and Sass; it does not replace native Jekyll builds.

尚未确认 Droc 的完整出版信息，页面已标注状态。/ Full publication details for Droc remain unconfirmed and are explicitly marked on the page.

## 专利与获奖修订 / Patents and awards revision

- 联系地址已更新为：云南省昆明市呈贡区景明南路727号昆明理工大学，云南省人工智能重点实验室102室；英文同步更新。/ Contact address now specifies Room 102, Yunnan Key Laboratory of Artificial Intelligence.
- 新增 _includes/patents.html，三项中国授权发明专利按 GB/T 7714 专利格式列出，证书位于 assets/files/patents/，点击题名或证书链接直接打开 PDF。/ Three granted invention patents link directly to their original certificates.
- 专利证书的授权公告号与日期：CN119206552B（2026-05-08）、CN119131471B（2026-05-08）、CN114565783B（2025-03-18）；专利权人均为天津大学。/ The patent holder is Tianjin University for all three patents.
- CVPR 2023 的 News 与 Honors 条目均链接至 assets/files/awards/certificate_TJU_MLDM.pdf。/ Both CVPR 2023 award entries link to the supplied certificate.
- 新增 2026-10 News：团队获 ATR 2026 低空智能感知国际挑战赛三等奖，链接至 assets/img/awards/atr2026-third-prize.png。/ A new October 2026 news item announces Third Prize in the ATR 2026 International Challenge on Low-altitude Intelligent Perception.
- 该图片仅旋转以方便阅读；原图另存为 atr2026-third-prize-original.png。/ The linked image is rotated for readability; the original is retained separately.
- 招生说明已删除原第八条，并凝练为七条，中英文同步维护。/ Admissions guidance is condensed into seven bilingual points, with the previous eighth point removed.

## 2026-10-22 内容扩充 / Content expansion

- 科研项目按用户提供的信息扩充为 9 项，逐项列出期限、经费、状态与角色。/ Nine research projects now list period, funding, status and role.
- 团队学生新增 2026 级硕士研究生周润楠，并链接个人主页。/ Runnan Zhou (2026 M.Sc.) and his homepage are added.
- 新增软件著作权模块，双语列出 10 项登记成果。/ A bilingual Software Copyrights module lists ten registrations.
- 荣誉奖励补充 ATR 2026 三等奖、2025 年论坛与校级荣誉、2024 年学业奖学金及 2016 年 MCM 奖项。/ Honors now include the ATR 2026 prize, confirmed 2025 and 2024 awards, and the 2016 MCM award.

# 双语版验证 / Bilingual validation

日期 / Date: 2026-10-22

Chrome 无界面浏览器检查通过。/ The following checks passed in headless Chrome.

- 原始 ZIP 中的 10 篇 Selected Publications 逐字段比对通过：题名、作者、会刊、图片、PDF 与代码地址均完整保留。/ All original fields of the 10 selected papers match the source ZIP.
- 完整引用 14 条，编号连续；News 保留 20 条事件。/ There are 14 consecutively numbered references and 20 news events.
- 中文/英文切换、全页语言一致性、刷新后保留语言选择、禁用存储后的语言切换均通过。/ Switching, language visibility, persistence after reload and switching without storage all passed.
- 所有 mailto 链接均为 yaoxinjie@kust.edu.cn。/ All mailto links use yaoxinjie@kust.edu.cn.
- 每种语言均检查 320、390、768、1024、1200、1440 像素视口，没有横向溢出。/ Neither language overflows at any of the six viewport widths.
- 精选论文原图、四个研究方向的中英文示意图均正常加载。/ Original paper figures and research diagrams load successfully.
- 无重复 HTML id、无失效页面锚点、本地资源齐全。/ IDs are unique, anchors resolve and local resources exist.
- 手机菜单、跳转、高亮、语言切换与深色模式通过。/ Mobile navigation, active links, language switching and dark mode passed.
- 未检测到 JavaScript 页面错误。/ No JavaScript page errors were detected.

本机没有 Ruby/Jekyll，未执行原生 Jekyll 构建，未向 GitHub 推送或部署。预览由同一套模板、数据和样式生成。/ Ruby/Jekyll is unavailable locally, so no native Jekyll build or GitHub deployment was performed. The preview is generated from the same templates, data and styles.

## 专利与获奖追加验证 / Additional validation

- 三项专利的题名、发明人顺序、专利号、授权公告号、授权日期与所提供的证书逐项核对。/ Patent metadata was checked against all three supplied certificates.
- 原始 PDF 以二进制复制，内容未改动；中英文均显示 3 项专利，所有证书链接可用。/ The original PDFs are copied without modification, and all certificate links are available in both languages.
- CVPR 2023 的 News 与 Honors 均连接至所提供的证书。/ Both CVPR entries link to the supplied certificate.
- 新增获奖动态的赛事与奖项依据所提供图片，使用图片落款的月份 2026-10。/ The new award item uses the competition, prize and month shown in the supplied image.
- 招生说明中英文各 7 条，已删除原第八条，保留具体评估周期与考察要求。/ Both versions contain seven admissions points and retain the specified assessment schedules.
- 地址中英文更新，邮箱仍统一为 yaoxinjie@kust.edu.cn。/ Both addresses were updated; the unified email is unchanged.

## 项目、学生与软著追加验证 / Projects, students and software validation

- 科研项目共 9 项；金额、起止时间、状态和角色均按用户材料录入。/ Nine project records preserve the supplied funding, dates, status and role.
- 团队学生中英文各 3 人，三个人主页链接均已保留。/ Both language views list three students with their homepage links.
- 软件著作权共 10 项，登记号逐项核对。/ Ten software registrations and their numbers were checked.
- 荣誉模块保留 CVPR 证书链接，并为 ATR 2026 奖项保留图片链接。/ The CVPR certificate and ATR image links remain available.
- 荣誉奖励按截图逐项扩充并按年份倒序排列；已补入可确认的 2020 年硕士研究生国家奖学金，另一条名称无法辨认的 2020 年记录未作推测性录入。/ Honors were expanded and sorted in reverse chronological order; the verified 2020 national scholarship was added, while the other unreadable 2020 record was not guessed.

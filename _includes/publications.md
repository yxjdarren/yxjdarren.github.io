{%- capture publications_html -%}
<div class="publication-list">
<p class="section-note"><span data-lang="zh" lang="zh-CN">收录 News 中全部 14 篇论文，按正式出版年份倒序排列；已分配未来卷期的论文按卷期年份列出，尚未正式出版的论文按录用年份列出并标注状态。采用 GB/T 7714—2015 顺序编码制：超过三位作者列前三位后加 et al.；[J] 为期刊论文，[C] 为会议论文。中文译名仅供理解，规范引用保留原始题名。</span><span data-lang="en" lang="en">All 14 papers mentioned in News are listed below in descending order of formal publication year. Papers assigned to future volumes are grouped by the volume year; other accepted papers are grouped by acceptance year and marked accordingly. References follow GB/T 7714—2015: the first three authors are followed by et al.; [J] denotes journal articles and [C] conference papers. Chinese title translations are provided for reading; formal citations retain the original titles.</span></p>
<nav class="year-nav" aria-label="Publication years" data-aria-label-zh="论文年份" data-aria-label-en="Publication years">
{% assign publication_years = site.data.publications.main | group_by: 'year' | sort: 'name' | reverse %}
{% for year_group in publication_years %}<a href="#publications-{{ year_group.name }}">{{ year_group.name }}</a>{% endfor %}
</nav>
{% assign publication_number = 0 %}
{% for year_group in publication_years %}
<h3 class="publication-year" id="publications-{{ year_group.name }}">{{ year_group.name }}</h3>
<ol class="reference-list" start="{{ publication_number | plus: 1 }}">
{% for paper in year_group.items %}
{% assign publication_number = publication_number | plus: 1 %}
<li id="{{ paper.id }}" data-number="{{ publication_number }}">
<p class="translated-title" data-lang="zh" lang="zh-CN">{{ paper.title_zh }}</p>
<p class="reference-text" lang="en">{{ paper.citation }}{% if paper.doi %} DOI: <a href="https://doi.org/{{ paper.doi }}" target="_blank" rel="noopener noreferrer">{{ paper.doi }}</a>.{% endif %}</p>
<div class="publication-links">
<span class="venue-tag">{{ paper.venue_short }}</span>
{% if paper.url %}<a href="{{ paper.url }}" target="_blank" rel="noopener noreferrer"><span data-lang="zh" lang="zh-CN">论文 ↗</span><span data-lang="en" lang="en">Paper ↗</span></a>{% endif %}
{% if paper.code %}<a href="{{ paper.code }}" target="_blank" rel="noopener noreferrer"><span data-lang="zh" lang="zh-CN">代码 ↗</span><span data-lang="en" lang="en">Code ↗</span></a>{% endif %}
{% if paper.note %}<span class="publication-note"><span data-lang="zh" lang="zh-CN">{{ paper.note }}</span><span data-lang="en" lang="en">{{ paper.note_en }}</span></span>{% endif %}
</div></li>
{% endfor %}
</ol>
{% endfor %}
</div>
{%- endcapture -%}
{{ publications_html | strip_newlines }}

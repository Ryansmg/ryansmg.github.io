# 글 목록

{% assign pages_by_path = site.pages | sort: "path" %}
{% assign entries = site.posts | concat: pages_by_path %}
{% capture links %}
  {% for entry in entries %}
    {% assign extension = entry.path | split: "." | last | downcase %}
    {% if entry.url != page.url and extension == "md" and entry.unlisted != true %}
      <li><a href="{{ entry.url | relative_url | escape }}">{{ entry.title | default: entry.name | escape }}</a></li>
    {% endif %}
  {% endfor %}
{% endcapture %}
{% assign links = links | strip %}
{% if links == empty %}
아직 발행한 글이 없습니다.
{% else %}
<ul>
{{ links }}
</ul>
{% endif %}

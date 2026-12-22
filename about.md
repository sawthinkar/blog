---
layout: page
title: About
permalink: /about/
---

အ်ှဆံင်းလာဆာ်ကိုဝ်ဟှာဍေ

### More Information

Write til you drop. 

### Contact me

[{{ site.email }}](mailto:{{ site.email }})

### Elsewhere

{% for link in site.social %}
- [{{ link.name }}]({{ link.url }})
{%- endfor %}

---
hero: true
wide: true
---
## News

{% for u in site.data.updates %}- **{{ u.date | date: "%-d %B %Y" }}:** {{ u.text }}
{% endfor %}

## Practical information

<dl class="facts">
<dt>Lectures</dt><dd>Mondays and Tuesdays 08:15–10:00 in KE E&#8209;166.</dd>
<dt>Labs</dt><dd>Mondays 10:15–12:00 in KE D&#8209;201 and Wednesdays 14:15–16:00 in KE D&#8209;301. The first lab is on Monday 11 January.</dd>
<dt>Lab assignments</dt><dd>Three compulsory individual labs, submitted through <a href="{{ '/getting-started.html' | relative_url }}">QuickFeed</a> and approved in the lab.</dd>
<dt>Project</dt><dd>One large <a href="{{ '/project/' | relative_url }}">group project</a> with a report and an oral exam.</dd>
<dt>Grading</dt><dd>The final grade (A–F) is based on the group project and the oral exam. There is no written exam.</dd>
<dt>Discord</dt><dd>{% if site.discord_url %}<a href="{{ site.discord_url }}">Join the course server</a>. Please use your legal name.{% else %}The server link is to be announced.{% endif %}</dd>
</dl>

Rooms and times can change. The [official timetable]({{ site.timetable_url }}) always applies. See also the [course description]({{ site.course_url }}).

## Deadlines

<div class="table" markdown="0"><table>
<thead><tr><th scope="col">Date</th><th scope="col">What is due</th></tr></thead>
<tbody>
{% for a in site.data.assignments %}<tr><td>{{ a.deadline | date: "%a %-d %B" }}</td><td>Lab {{ a.number }}{% if a.title %}: {{ a.title }}{% endif %}</td></tr>
{% endfor %}{% for p in site.data.project %}<tr><td>{{ p.date | date: "%a %-d %B" }}</td><td>{{ p.what }}</td></tr>
{% endfor %}<tr><td>To be announced</td><td>Oral exam</td></tr>
</tbody></table></div>

All deadlines are at 23:59 and may still change. The labs and project topics are to be announced.

## Teaching staff

{% for s in site.data.staff %}- {% if s.url %}[{{ s.name }}]({{ s.url }}){% else %}{{ s.name }}{% endif %}, {{ s.role | downcase }}
{% endfor %}

---
title: Group project
section: Project
---
The final grade is based on the group project and an oral exam. The project covers code, tests, and a report. You must have all three labs approved to take part.
{: .lead}

## Dates

{% for p in site.data.project %}- **{{ p.what }}:** {{ p.date | date: "%A %-d %B" }} at 23:59
{% endfor %}- **Oral exam:** to be announced, probably within two weeks after the project is due

## Project topics

Each group picks one topic. The full descriptions are in the [assignments repository](https://github.com/{{ site.org }}/assignments/tree/main/project), which you can open after [enrolling]({{ '/getting-started.html' | relative_url }}).

- **Board game café:** customers reserve tables and borrow games.
- **Personal finance tracker:** users keep track of their personal finances.
- **Review roulette:** an online pub quiz in real time, about landmarks around the world.
- **Campus Eats:** food delivery on campus.
- **Campus Ride:** ride-sharing on campus.

You can use any language and technology that fits the project requirements.

## Groups

- A group has exactly **five students**. Smaller groups need approval from the teaching staff.
- You form the groups yourselves on Discord. Tell us if you cannot find one.
- Everyone in the group gets the same grade.

## Register your group

Registration is mandatory, because it creates the repository for your code.

1. Open DAT240 in [QuickFeed]({{ site.quickfeed_url }}) and choose **New Group** in the course menu.
2. Enter a group name made from the last names of the members. It becomes the repository name and **cannot be changed later**.
3. Search for each member, including yourself, and add them.
4. Choose **Create**, and wait for the teaching staff to approve the group.

## What you deliver

- **Design document.** It is mandatory but not graded. We explain what makes a good one in a lecture, and use another lecture for feedback.
- **Code** in your group's repository. It should run with a single command after cloning, and have unit tests, integration tests, and CI with GitHub Actions.
- **Report** as a PDF of at most 10 pages, named after your group. You can use Word or the [Overleaf template](https://www.overleaf.com/read/nkhzxdyqhkjn). Explain the reasons behind your choices, how you worked together, and what you learned.

The [project description](https://github.com/{{ site.org }}/assignments/blob/main/project/README.md) lists all the criteria.

## Oral exam

The group presents the project and must be able to explain the implementation in detail. The presentation lasts 30 minutes, and no aids are allowed.

# DAT240 Software Engineering, Spring 2027

The course website is at <https://dat240-2027.github.io/info/>.

## Updating the Site

GitHub Pages rebuilds the site after every push to `main`.

| To change | Edit |
|-----------|------|
| Schedule | `_data/schedule.yml` |
| Announcements | `_data/updates.yml` |
| Lab list and deadlines | `_data/assignments.yml` |
| Project dates | `_data/project.yml` |
| Course staff | `_data/staff.yml` |
| Discord link | `_config.yml` |
| Guides | `getting-started.md`, `submitting.md`, `github-ssh.md` |
| Project description | `project/index.md` |

A lecture with an empty `topic:` is shown as "To be announced".

Lab deadlines are also set in `LabX/assignment.json` in the `tests` repository, which QuickFeed uses, and in the lab texts in the `assignments` repository. Change all three together.

## Local Preview

```bash
gem install jekyll:3.10.0 kramdown-parser-gfm webrick
jekyll serve
```

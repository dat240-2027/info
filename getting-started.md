---
title: Get started with QuickFeed
---
We use [QuickFeed]({{ site.quickfeed_url }}) to hand out labs, run tests, and give feedback. You submit by pushing to a private repository on GitHub. Complete this page before you start on Lab 1.
{: .lead}

## 1. Prepare your GitHub account

1. [Create a GitHub account](https://github.com/signup), or use one you already have. You can make a separate account for this course if you prefer.
2. Use the same account for the whole course, and do not change its username. Your repository and your results are tied to it.

New to Git? Chapters 2.1 and 2.2 of the free book [Pro Git](https://git-scm.com/book) cover what you need for the labs.

## 2. Enroll in QuickFeed

1. Open [QuickFeed]({{ site.quickfeed_url }}) and choose **Sign in with GitHub**.
2. Approve the access QuickFeed asks for.
3. If QuickFeed asks for your profile details, use your real name and university email so that we can match you to the class list.
4. Find **DAT240** for spring 2027 in the list of courses and choose **Enroll**.
5. Wait for the teaching staff to approve you.

Two older videos show the sign-up: [part 1](https://youtu.be/3KJm4ABvTAo) and [part 2](https://youtu.be/kMyH_-8xMGc). QuickFeed was called Autograder then, and some screens have changed.

## 3. Join the GitHub organization

After approval, you get access to the [{{ site.org }}](https://github.com/{{ site.org }}) organization on GitHub. If GitHub shows or emails you an invitation, accept it. You will use these repositories:

| Repository | What it is for |
|------------|----------------|
| [`assignments`](https://github.com/{{ site.org }}/assignments) | Lab texts, starter code, and the project description. You can only read it. |
| `username-labs` | Your private repository, named after your GitHub username. Push your lab solutions here. |
| `groupname` | Your group's repository for the [project]({{ '/project/' | relative_url }}). It is created when your group is approved. |

The links to private repositories show "404" until you have been approved and are signed in to GitHub.

## 4. Install the tools

- [Git](https://git-scm.com/downloads)
- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- An editor, such as [Visual Studio Code](https://code.visualstudio.com/) with the C# extension
- [GitHub CLI](https://cli.github.com/), which is the easiest way to sign in to GitHub from the terminal

Check that .NET works:

```bash
dotnet --version
```

The version should start with `10`.

## 5. Join Discord

{% if site.discord_url %}[Join the course server]({{ site.discord_url }}). We use it for questions and for finding project groups. Please use your legal name so that we know who you are.{% else %}We use Discord for questions and for finding project groups. The link to the 2027 server is to be announced. Please use your legal name there so that we know who you are.{% endif %}

## Next step

[Set up your repository and submit a lab]({{ '/submitting.html' | relative_url }}).

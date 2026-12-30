---
title: Submit a lab
section: Get started
---
You submit by pushing to your own `username-labs` repository. QuickFeed then tests your code and shows the result. [Enroll in QuickFeed]({{ '/getting-started.html' | relative_url }}) first.
{: .lead}

## Set up your repository

Do this once. Sign in to GitHub from the terminal:

```bash
gh auth login
```

You can also use [SSH keys]({{ '/github-ssh.html' | relative_url }}). GitHub does not accept your account password in the terminal.

Then clone your repository and connect it to the course repository. Replace `username` with your GitHub username:

```bash
mkdir {{ site.org }}
cd {{ site.org }}
git clone https://github.com/{{ site.org }}/username-labs.git assignments
cd assignments
git remote add course-assignments https://github.com/{{ site.org }}/assignments.git
git pull --no-rebase course-assignments main
```

## Work on a lab

Each lab has its own folder: `Lab1`, `Lab2`, and `Lab3`. The `README.md` in the folder explains the task. Keep the folder, file, and class names as they are, because the tests look for them.

Run the public tests on your own computer:

```bash
cd Lab1
dotnet test
```

Commit and push when you want to save or test your work:

```bash
git status
git add src
git commit -m "Implement book reservations"
git push
```

Add only source files, not build output such as `bin` and `obj`. `git status` tells you what has changed and often what to do next.

QuickFeed tests the `main` branch after every push. You can push as many times as you like. To save unfinished work without testing it, push to another branch and merge it into `main` when you are ready.

## Check your results

Open the lab in [QuickFeed]({{ site.quickfeed_url }}) to see your score, the result of each test, and the build log. QuickFeed runs more tests than the public ones, so passing the public tests does not guarantee a full score.

If your code does not compile together with the tests, all tests fail. Read the build log first, and check that your names and parameters match the lab text.

## Get your lab approved

1. Reach a score of **100%** in QuickFeed before the deadline.
2. Show your solution to a teaching assistant during lab hours and be ready to explain your code. A full score alone is not an approval.

You can get approved before the deadline, and at the latest in the first lab after it. All three labs must be approved before you can take part in the final project. Changes pushed after the deadline count against your slip days in QuickFeed.

If you are ill or cannot meet a deadline for other reasons, tell the teaching staff as soon as possible.

## Get updates to the labs

We may correct or add to the labs during the semester. Commit your own work first, then run:

```bash
git pull --no-rebase course-assignments main
```

## Solve merge conflicts

If Git reports a conflict, open the files it lists. Git marks the two versions with `<<<<<<<`, `=======`, and `>>>>>>>`. Keep the version you want, or combine them, and remove the marker lines. Then commit and push:

```bash
git add .
git commit
git push
```

## Work in your group repository

The project uses one shared repository per group. Replace `groupname` with your group's name:

```bash
cd {{ site.org }}
git clone https://github.com/{{ site.org }}/groupname.git
cd groupname
```

Run `git pull` before you start working, to get the changes from the rest of your group.

## Videos

Two older videos show the same steps: [part 1](https://youtu.be/Ewoax8goysg) (about 10 minutes) and [part 2](https://youtu.be/rWrrrmgur4g) (about 19 minutes). Where they differ from this page, follow this page.

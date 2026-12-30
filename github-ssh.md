---
title: Use SSH with GitHub
section: Get started
---
With SSH keys, Git can sign in to GitHub without asking you each time. This is optional. `gh auth login` works just as well.
{: .lead}

## 1. Create a key

Skip this step if you already have a key in `~/.ssh`.

```bash
ssh-keygen -t ed25519
```

## 2. Add the public key to GitHub

Print the public key, copy it, and add it under [SSH and GPG keys](https://github.com/settings/keys):

```bash
cat ~/.ssh/id_ed25519.pub
```

Never share the file without `.pub`. That is your private key.

## 3. Test the connection

```bash
ssh -T git@github.com
```

GitHub should greet you with your username.

## 4. Use SSH for all GitHub addresses

This makes Git use SSH even when an address starts with `https://github.com/`, so you can follow the [submission guide]({{ '/submitting.html' | relative_url }}) as written:

```bash
git config --global url."git@github.com:".insteadOf https://github.com/
```

## If access is denied

Check which account GitHub greets you as in step 3. If you have several GitHub accounts, make sure the key belongs to the one you use in QuickFeed.

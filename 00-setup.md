# Setup: Getting Your Machine Ready

Complete this chapter **before day 1**. Budget 2 to 3 hours. Do it on a day when you have
no meetings, because one step requires restarting your computer.

By the end of this chapter you will have a real Linux terminal running on your Windows
laptop, a GitHub account, and the ability to move around your computer by typing instead of
clicking. Everything from day 3 onward depends on this working.

---

## What your manager must arrange first

Send this list to your manager **at least two days before** you start. Do not begin until
these are confirmed.

- [ ] **Administrator rights on your laptop**, or an IT person available for 30 minutes.
      Installing WSL requires admin permission. This is the single most common blocker.
- [ ] **Windows 10 version 2004 or newer, or Windows 11.** Check by pressing `Win + R`,
      typing `winver`, and pressing Enter. If your version is older, IT needs to update it
      first.
- [ ] **Confirmation that WSL is not blocked by company IT policy.** Some corporate laptops
      disable virtualization. If it is blocked, use the Git Bash fallback described at the
      end of this chapter and tell your manager.
- [ ] `[Manager to fill in: which internal systems they will get read-only access to, and by when]`
      **No manager or team right now?** Skip this box. Nothing in this program requires
      access to a private company system — every hands-on task from day 3 onward uses either
      your own machine or a public API (GitHub's and Open-Meteo's), so you can do all eight
      days solo with no internal access at all.

---

## Part 1: Words you need before you can start

Four terms, and then you start typing.

### `terminal`

**In plain words.** A window where you type commands to your computer instead of clicking
on things. Same computer, same files, different door into it.

**Example.** Instead of opening File Explorer windows and double-clicking through four
folders to find a project, you type one line and you are there.

**Why a designer cares.** Every developer on your team lives in this window several hours a
day. Half the words they use are the names of things that happen in it. You do not need to
be fast in it. You need to stop being afraid of it.

### `command`

**In plain words.** One instruction you type into the terminal and run by pressing Enter.

**Example.** `ls` means "list what is in this folder." That is a command.

**Why a designer cares.** When a developer says "just run this command," you will now know
that means "copy this line, paste it into the terminal, press Enter."

### `Linux`

**In plain words.** An operating system, like Windows or macOS, but the one that almost all
servers in the world run on. Your product's code does not run on Windows in production. It
runs on Linux.

**Example.** The machine serving your product's website to customers is a Linux machine
sitting in a data center.

**Why a designer cares.** Because developers write commands assuming Linux. If your terminal
speaks a different language than theirs, every instruction they give you fails for reasons
that have nothing to do with you. Fixing that is the point of the next section.

### `WSL` (Windows Subsystem for Linux)

**In plain words.** A feature built into Windows that runs a real Linux system inside your
Windows machine. Not a separate computer, not a heavy virtual machine. Just Linux, in a
window, sharing your files.

**Example.** After you set it up, you open a window and you are on Ubuntu, one of the most
common flavors of Linux, while Windows keeps running normally underneath.

**Why a designer cares.** This is what makes every instruction in this program, and every
instruction a developer ever gives you, work on your machine exactly as written.

---

## Part 2: Turning your Windows terminal into a standard Linux terminal

This is the most important hour of the setup. Follow it exactly.

### Step 1: Open PowerShell as Administrator

1. Press the **Windows key**
2. Type `PowerShell`
3. **Right-click** on "Windows PowerShell" in the results and choose **Run as
   administrator**
4. Click **Yes** on the permission dialog

A blue or black window opens with a line of text ending in `>`. That blinking cursor is
waiting for you. This is PowerShell, the Windows terminal. You are about to use it once, to
install the Linux one.

### Step 2: Install WSL and Ubuntu

Type this exactly and press Enter:

```powershell
wsl --install
```

**What you should see.** Lines of text scrolling past, mentioning "Virtual Machine
Platform", "Windows Subsystem for Linux", and "Ubuntu", each followed by an installation
progress percentage. This takes 5 to 15 minutes depending on your internet speed.

**What it is doing.** Turning on two Windows features, downloading Ubuntu, and installing
it. `--install` is called a *flag*: an option you attach to a command to modify what it
does.

### Step 3: Restart your computer

When the command finishes it will tell you to restart. Do it. Actually restart, not sleep or
sign out.

### Step 4: Finish the Ubuntu setup

After the restart, an Ubuntu window usually opens by itself. If it does not, press the
Windows key, type `Ubuntu`, and open it.

**What you should see.** `Installing, this may take a few minutes...` followed by:

```
Enter new UNIX username:
```

1. Type a username. Use lowercase letters, no spaces. Your first name is fine.
2. Press Enter.
3. It asks for a password. **As you type the password, nothing appears on screen. No dots,
   no asterisks, nothing.** This is normal and it is the number one thing that makes people
   think their keyboard has stopped working. Type it and press Enter.
4. Type it again to confirm.

**Write this password down somewhere safe.** You will need it every time you install
software inside Ubuntu. It is not your Windows password and it is not your GitHub password.

**What you should see when it succeeds.** A line that looks roughly like this:

```
yourname@LAPTOP-XYZ:~$
```

That line is called the **prompt**. Read it left to right: your username, the machine name,
then `~` which means "your home folder", then `$` which means "your turn to type."

**You now have a standard Linux terminal.** Every command a developer gives you will work
here.

### Step 5: Update Ubuntu

Type this and press Enter:

```bash
sudo apt update && sudo apt upgrade -y
```

It will ask for the password you just created. Type it (again, nothing appears) and press
Enter.

**What you should see.** A wall of text scrolling for 1 to 3 minutes, ending back at your
prompt.

**What it means.** `sudo` means "do this as an administrator." `apt` is Ubuntu's software
installer. `update` refreshes the list of available software, `upgrade` installs the newer
versions. The `&&` means "and then, if the first one worked." The `-y` means "yes to all
questions."

You just ran your first real command. Note that you now understand every piece of it.

### Step 6: Install Windows Terminal (optional but strongly recommended)

The default Ubuntu window is ugly and hard to use. Windows Terminal is better and free.

1. Open the **Microsoft Store**
2. Search for **Windows Terminal**
3. Install it
4. Open it, click the **`v` arrow** next to the `+` tab button, and choose **Ubuntu**

From now on, "open your terminal" means: open Windows Terminal, choose the Ubuntu tab.

### Step 7: Install VS Code and connect it to Ubuntu

VS Code is the text editor most developers use. You will use it to read code, not write it.

1. Download from `https://code.visualstudio.com/` and install it, accepting the defaults
2. Open VS Code
3. Click the **Extensions** icon in the left bar (four squares)
4. Search for **WSL** and install the extension published by Microsoft
5. Close VS Code

Now test the connection. In your Ubuntu terminal, type:

```bash
code .
```

**What you should see.** VS Code opens, and in the bottom-left corner there is a blue box
reading `WSL: Ubuntu`. That blue box means VS Code is editing files inside Linux, not
Windows. If you ever open a project and that box is missing, you are in the wrong place.

The `.` in `code .` means "this folder, the one I am currently in."

---

## Part 3: The six commands you actually need

Open your Ubuntu terminal and run each of these in order. Do not just read them.

### `pwd` — where am I?

```bash
pwd
```

Shows the full path of the folder you are currently in. Expect `/home/yourname`.

### `ls` — what is here?

```bash
ls
```

Lists the contents of the current folder. It is probably empty right now, so nothing
prints. Try:

```bash
ls -la
```

`-la` shows everything including hidden files, one per line. Hidden files start with a dot,
and you will meet an important one on day 5.

### `mkdir` — make a folder

```bash
mkdir practice
```

### `cd` — go into a folder

```bash
cd practice
pwd
```

The `pwd` should now end in `/practice`. To go back up one level:

```bash
cd ..
```

`..` always means "the folder above this one."

### `touch` — create an empty file

```bash
cd practice
touch notes.txt
ls
```

You should see `notes.txt` listed.

### `cat` — show me what is in this file

```bash
cat notes.txt
```

Nothing prints, because the file is empty. That is a correct result, not an error.

### Three shortcuts that save you constantly

- **Tab** completes what you are typing. Type `cd prac` then press Tab and it becomes
  `cd practice/`. Use it every time.
- **Up arrow** brings back your previous command so you do not retype it.
- **Ctrl + C** cancels whatever is running and gives you your prompt back. This is your
  escape hatch when something seems stuck.

---

## Part 4: Accounts and tools

### GitHub account

1. Go to `https://github.com/` and click **Sign up**
2. Use a personal email, not necessarily your work one
3. Choose a username you would be comfortable putting on a CV. Lowercase, no numbers if you
   can avoid it.
4. Verify your email
5. Enable two-factor authentication when prompted. Use an authenticator app on your phone.

You will use this account on days 5 and 6. Do not worry about what GitHub is yet.

### Postman account

1. Go to `https://www.postman.com/downloads/`
2. Download the Windows app and install it
3. Create a free account

You will use this on day 7 to send your first API request.

### Your glossary file

Create the file you will fill in every day for the next eight days:

```bash
cd ~
mkdir dev-vocab
cd dev-vocab
touch my-glossary.md
code .
```

VS Code opens on that folder with the blue `WSL: Ubuntu` box. Type a heading into
`my-glossary.md` and save with `Ctrl + S`:

```markdown
# My Glossary

## Setup
```

This file is yours. Every term goes in it in your own words. Never copy the definitions from
this program.

---

## If WSL is blocked by IT: the Git Bash fallback

If `wsl --install` fails with a permissions or virtualization error and IT cannot enable it,
use Git Bash instead. It is a smaller, more limited Linux-style terminal, but it handles
everything in this program except the `sudo apt` commands.

1. Download Git for Windows from `https://git-scm.com/download/win`
2. Run the installer and accept every default
3. Press the Windows key, type `Git Bash`, and open it

The prompt looks slightly different but `pwd`, `ls`, `cd`, `mkdir`, `touch`, and `cat` all
work identically, and Git is already installed. Tell your manager you are on the fallback so
nobody is surprised on day 5.

---

## Common mistakes

| What happens | What is actually wrong |
|---|---|
| Nothing appears when typing your password | Nothing is supposed to appear. Keep typing, press Enter. |
| `wsl --install` says access denied | PowerShell was not opened as Administrator. Close it and right-click, Run as administrator. |
| `command not found` | A typo, usually. Linux commands are all lowercase and spelling matters. |
| VS Code opens without the blue `WSL: Ubuntu` box | You opened VS Code from Windows instead of typing `code .` in Ubuntu. |
| `cd Practice` fails but `cd practice` works | Linux treats uppercase and lowercase as different. Always match exactly. |

---

## By now you should be able to

- [ ] Open a Linux terminal on your Windows laptop
- [ ] Explain what WSL is in one sentence
- [ ] Say where you are with `pwd` and list what is there with `ls`
- [ ] Create a folder, go into it, and create a file
- [ ] Open a folder in VS Code from the terminal and confirm you are in WSL
- [ ] Log in to GitHub and Postman
- [ ] Use Tab, Up arrow, and Ctrl + C without thinking about it

---

## Resources

- [Microsoft's official WSL install guide](https://learn.microsoft.com/en-us/windows/wsl/install) — the authoritative version of Part 2, useful if a step behaves differently on your machine. 10 minutes.
- [Ubuntu's command line for beginners](https://ubuntu.com/tutorials/command-line-for-beginners) — a gentle expansion of Part 3 with more commands. 30 minutes.
- [VS Code in WSL](https://code.visualstudio.com/docs/remote/wsl-tutorial) — what the blue box means and what else the extension does. 15 minutes.

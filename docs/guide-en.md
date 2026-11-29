# Make Your Personal Website (Step-by-Step Guide)

[العربية](guide-ar.md)

This guide assumes zero coding background. By the end, you will have a finished personal website folder on your computer and a free live link you can share anywhere.

## What to download first

Download these two files from the [Latest Release page](https://github.com/ahmad-ovh/atelier/releases/latest) (save them in your `Downloads` folder for now):

1. [website-planner.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner.zip) — gives Claude the interview assistant *(backup if upload isn't available: [website-planner-prompt.txt](https://github.com/ahmad-ovh/atelier/releases/latest/download/website-planner-prompt.txt))*.
2. [my-website.zip](https://github.com/ahmad-ovh/atelier/releases/latest/download/my-website.zip) — your ready-to-use website project folder.

*(On slow or blocked Wi-Fi? See [Offline & Slow-Internet Setup](offline-setup.md) before starting.)*

## Before you start

1. Create or sign in to free personal accounts on **[Claude](https://claude.ai)** and **[Google Antigravity](https://antigravity.google)**.
2. Install **Google Antigravity** and sign in.
3. Install **Node.js** (free engine Antigravity uses to assemble the pages):
   - Go to [nodejs.org](https://nodejs.org) and download the **LTS** version.
   - Run the installer and keep all default options.
4. Check that Node.js works:
   - **Windows:** Press the Start key, type `powershell`, and open **Windows PowerShell** (or open Command Prompt).
   - **Mac:** Open **Terminal**.
   - Type this command and press **Enter**:

   ```text
   node -v
   ```

   You should see `v22.12.0` or a higher number (for example `v24.11.0`). If it says "not recognized" or "command not found", restart your computer and try again.
5. Gather your materials:
   - Your CV / resume (PDF or text) or a quick note about your work.
   - 1 to 6 photos (a headshot and/or photos of your work) saved as `.jpg` or `.png`. *(Tip: iPhone `.HEIC` photos are converted automatically on Mac; on Windows, export them as JPG first if you can.)*

## Part 1. Plan your words with Claude (about 10–15 minutes)

1. Open [claude.ai](https://claude.ai) and sign in.
2. Open **Settings > Capabilities** and switch on **Code execution and file creation**.
3. Open **Customize > Skills > + > Create skill > Upload a skill**, select `website-planner.zip` (**do not unzip it**), and make sure it is turned on.
4. Start a new chat and write: **`Plan my personal website.`** (You can write in English, Arabic, or any other language.)
5. Answer two short rounds of friendly questions — uploading or pasting your resume makes this even faster.
6. When Claude finishes, download the **`site-brief.md`** file it gives you.

- **Can't see a Skill upload button?** Open `website-planner-prompt.txt`, copy everything inside it, paste it as your first message in a new Claude chat, and continue from step 5.
- **Didn't get a download button?** Copy the text box Claude prints into **Notepad** (Windows) or **TextEdit > Format > Make Plain Text** (Mac) and save it as `site-brief.md`.

## Part 2. Build your site in Antigravity (about 15–20 minutes)

1. Unzip **`my-website.zip`**:
   - **Windows:** Right-click `my-website.zip` > **Extract All...** and choose a short folder path like **`C:\sites\my-website`**.
   - **Mac:** Double-click `my-website.zip` and move the folder to a clean spot like your Desktop or Documents.
2. Put **`site-brief.md`** inside that folder, right next to `START-HERE.txt`. *(If your browser saved it as `site-brief.md.txt` or `site-brief (1).md`, don't worry — that still works.)*
3. Put your photos (and an optional CV PDF if you want visitors to download it) inside the **`assets`** folder.
4. Open **Google Antigravity**, go to **File > Open Folder**, and choose the folder that has `START-HERE.txt` inside it.
5. In the chat box on the right, type: **`/website-designer`** and press **Enter**.
6. Antigravity will ask for your permission to run setup commands — click **Allow** or **Accept**. The first time you run this, it downloads the design kit (~100 MB on disk) and optimizes your photos automatically.
7. When the Designer finishes, it builds your finished website and creates **`publish-site.zip`** right inside your project folder.
   - Ask for any changes in plain words right there in chat (*"make the colors lighter"*, *"make the bio shorter"*, *"swap the second photo"*).
   - Before publishing, check the **Public items** list Antigravity shows you and ask it to remove anything (like a phone number or document) you don't want strangers to see.

## Part 3. Put your site online for free (about 2 minutes)

### Easiest: Netlify Drop (no technical steps)

1. Open **[Netlify Drop](https://app.netlify.com/drop)** (or `https://netlify.app/go`).
2. Create a free account or sign in *(important: signing in keeps your website online permanently instead of expiring after 1 hour)*.
3. Open your project folder and drag **`publish-site.zip`** straight onto the upload box on the Netlify page.
4. Your live website link appears in seconds — ready to share! You can also change the free `.netlify.app` address under **Site configuration > Change site name**.

### Alternative: GitHub Pages

1. Create a free account at [github.com](https://github.com) and create a new public repository named `yourname.github.io`.
2. Choose **uploading an existing file**, unzip **`publish-site.zip`** first, drag everything inside that unzipped folder (`index.html`, `static/`, `assets/`, etc.) into GitHub, and click **Commit changes**.
3. Your site goes live at `https://yourname.github.io` within a couple of minutes.

## Optional: Installing only `website-designer.zip`

If you already downloaded `website-designer.zip` instead of `my-website.zip`:

1. Unzip `website-designer.zip` to get the `website-designer` folder (make sure `SKILL.md` is directly inside it, not nested in an extra folder).
2. Place `website-designer` in **one** of these locations (create missing folders if needed):
   - **Inside one project folder:** `<your-project>/.agents/skills/website-designer/`
   - **Available everywhere (Windows):** `%USERPROFILE%\.gemini\config\skills\website-designer\`
   - **Available everywhere (Mac):** `~/.gemini/config/skills/website-designer/`
3. Open your project folder (with `site-brief.md` and an `assets` folder) in Antigravity and type `/website-designer`.

## If something goes wrong

| What you see | What to do |
|---|---|
| `/website-designer` does nothing | Make sure you opened the exact folder that contains `START-HERE.txt` (not a parent folder). |
| `"node" is not recognized` or Node is too old | Install Node.js **LTS** from [nodejs.org](https://nodejs.org), restart your computer, and reopen Antigravity. |
| The kit download fails or is blocked | See [Offline & Slow-Internet Setup](offline-setup.md) — dropping `atelier-kit.zip` next to `START-HERE.txt` fixes it immediately. |
| Installing fails twice | The Designer automatically builds a simpler fallback page in `site-fallback/` so you are never stuck. |
| Fonts look plain (like Arial or Times) | You are viewing without internet access; fonts load automatically once your browser is online. |
| Clicking menus or image zoom does nothing when double-clicking `index.html` | Normal when opening files directly from your computer disk; everything works once viewed in preview or after uploading `publish-site.zip` to Netlify. |

# Make your personal website (guide)

[العربية](guide-ar.md)

## Before you start

1. Use personal Google (Antigravity) and Claude accounts (free plans work).
2. Install **Google Antigravity** and sign in.
3. Install **Node.js**: go to https://nodejs.org, download the **LTS**
   version, run the installer with the default options.
4. Check it works. Windows: press Start, type `cmd`, open Command Prompt.
   Mac: open Terminal. Type this and press Enter:

   ```
   node -v
   ```

   You should see `v22.12.0` or a higher number (e.g. `v24.11.0`). If you see
   "not recognized" or "command not found", restart the computer and try again.
5. Prepare: your CV (PDF or text) and 1-6 photos (a portrait and/or photos
   of your work) as JPG or PNG. iPhone HEIC photos: export them as JPG.

## Part 1. Plan the content with Claude (about 15 minutes)

1. Go to claude.ai and log in.
2. Settings > Capabilities: switch on **Code execution and file creation**.
3. Customize > Skills > **+** > Create skill > **Upload a skill** > choose
   `website-planner.zip` (do not unzip it). Make sure it is switched on.
4. Start a new chat and write: **Plan my personal website.** (Any language works.)
5. Answer the questions. Pasting or uploading your CV is the fastest way.
6. Claude gives you `site-brief.md`. Download it.

No skill upload available? Open `website-planner-prompt.txt`, copy all of
it, paste it as your first message in a new chat, continue from step 5.
No file appears? Claude prints the text in a box: copy it into Notepad
(Mac: TextEdit, then Format > Make Plain Text) and save it as `site-brief.md`.

## Part 2. Build the site in Antigravity (about 15-25 minutes)

1. Unzip `my-website.zip` (Windows: right-click > Extract All). Best place:
   a short path such as `C:\sites\my-website`.
2. Put `site-brief.md` in that folder, next to `START-HERE.txt`. If it is
   called `site-brief.md.txt` or `site-brief (1).md`, that is fine.
3. Put your photos in the `assets` folder.
4. Antigravity > Open Folder > choose the folder that contains `START-HERE.txt`.
5. In the agent chat type `/website-designer` and press Enter.
6. When Antigravity asks to allow a command, click **Allow / Accept**. The
   first time it downloads the design kit and its parts (about 100 MB on disk).
7. When it is done, the Designer builds your site and packs **`publish-site.zip`** right inside your project folder. You can preview it locally (`http://localhost:4173`) or open `website/publish/index.html`, and ask for any tweaks in plain words (*"make it dark"*, *"shorten my bio"*, *"swap a photo"*).

## Part 3 (optional). Put it online

First check the list of what will be public (emails, numbers, documents) that
the designer shows you, and ask it to remove anything you do not want public.

- **Quickest: Netlify Drop.** Open https://app.netlify.com/drop (or https://netlify.app/go), sign up or log in (free, so the site stays online), and drag **`publish-site.zip`** from your project folder straight onto the upload box. Your live link appears in seconds.
- **Long term: GitHub Pages.** Create a free GitHub account, make a public
  repository named `yourname.github.io`, choose "uploading an existing file",
  drag in everything INSIDE `website/publish` (or unzip `publish-site.zip`), commit. After a few minutes the
  site is at `https://yourname.github.io`.

## Installing only the designer skill (instead of `my-website.zip`)

1. Unzip `website-designer.zip`. You get a folder `website-designer`.
2. Put it in ONE of these places (create missing folders):
   - One project: `<your project folder>/.agents/skills/website-designer/`
   - All projects, Windows: `%USERPROFILE%\.gemini\config\skills\website-designer\`
   - All projects, Mac: `~/.gemini/config/skills/website-designer/`
3. Check that `SKILL.md` is directly inside `website-designer`, not one folder deeper.
4. Open your project folder in Antigravity, add `site-brief.md` and an
   `assets` folder for photos, and type `/website-designer`.

## If something goes wrong

| what you see | what to do |
|---|---|
| `/website-designer` does nothing | You opened the wrong folder: open the one with `START-HERE.txt`. |
| "node is not recognized" / Node too old | Install Node.js LTS (above), restart Antigravity. |
| The download is blocked | Allow network access for the command, or download `atelier-kit.zip` from the GitHub release and place it in your project folder. |
| Installing fails twice | The designer makes a simpler version without the kit (`site-fallback`). |
| Fonts look plain | You are offline; they load when you are online. |
| Menu or image zoom does nothing when opened from the folder | Normal for a file on your computer; they work once the site is online. |

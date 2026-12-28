# personal

CV-style personal site of Nguyễn Đình Hoàng, live at https://hoangdevflutter.github.io/personal/. Plain HTML, CSS and JavaScript with no install or build step.

## Editing content

- `content.js`: about, skills, experience, projects, education, awards and email. Education, awards and email are hidden when left empty.
- `index.html`: name, greeting, illustrated tiles, game feature and GitHub links. Every sentence has a `lang="vi"` and a `lang="en"` version.
- `styles.css`: colors are variables at the top of the file.

## Images and fonts

- `assets/game/`: images and video from the game Ashes of Blackstone (Tro Tàn Hắc Thạch), copied from the `ashes-of-blackstone-page` repository. © HoangDevFlutter, all rights reserved.
- `assets/fonts/`: Be Vietnam Pro, SIL Open Font License 1.1.

## Running locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deployment

GitHub Pages publishes the root folder of the `main` branch on every push.

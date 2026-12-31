# CLAUDE.md

CV-style personal site for a mobile developer, published with GitHub Pages. See `README.md` for where each kind of content lives.

## Project Decisions

- **Goal:** a CV that introduces the owner, their skills, experience and past projects to recruiters and clients.
- **Stack:** plain HTML, CSS and JavaScript. No framework, package manager or build step.
- **Structure:** `content.js` holds CV data, `main.js` renders it and handles interaction, `index.html` holds the page structure and hand-written sections, `styles.css` holds all styling.
- **Hosting:** GitHub Pages from the root of `main`. Keep asset paths relative because the site lives under `/personal/`.
- **Display language:** Vietnamese and English. Every visible sentence needs both versions. Vietnamese belongs only in displayed text.
- **Audience focus:** the owner is a software engineer. Software skills and work projects lead; the game never appears in the hero or above work projects.
- **Page order:** hero, about, skills, experience and projects, education, personal projects, then contact. The game is one small entry in personal projects.
- **Design:** keep the current horizon hero, floating pill menu, tiles and expandable rows, in both light and dark themes. Ask before changing the visual direction.
- **Timeline:** experience and work projects share one section. A year axis runs down the middle and entries branch to alternating sides like a fishbone. On phones the axis moves to the left edge. A filled dot marks a job, a hollow dot a project. Entries show only the year they started, never months or team size.
- **Ending:** the page ends with contact details, not with an oversized name.
- **Color:** cream background, dark ink and one blue accent, as set by the variables at the top of `styles.css`. Do not add a second accent.
- **Shape:** 20px radius for tiles and images, full pills for buttons, menus and tags.
- **Typography:** exactly three typefaces, each with one job. Bricolage Grotesque for the name and headings, Be Vietnam Pro for body text, menus and buttons, JetBrains Mono for technologies and dates. Do not add another typeface.
- **Privacy:** the site and repository are public. The owner approved showing the work email and a Zalo link in the contact section; the phone number appears only inside that link. Never add a home address, birth date or the original CV file.
- **Publishing other projects:** this public repository is where the owner publishes projects, each in its own folder served at `/personal/<project>/`. Only packaged builds may be added, never source code:
  - Build in the project's own repository, which keeps the source, tests, tools and working notes.
  - The build must have minified code with shortened names, no comments and no source maps.
  - Before committing, scan the build for secrets, keys, personal data, local paths and internal notes. Anything sent to a browser can be read, so secrets must never be in a build at all.
  - Test the packaged build itself, not only the source.
  - Tell the owner exactly which files will become public and get a clear yes before pushing, especially when the source repository is private.
- **Naming:** the music app is called "Melofi", not "Melo".
- **Testing:** no test suite or linter. Check changes in a browser at desktop and mobile widths, in both languages and both themes, with no console errors or horizontal overflow.

## Coding Standards

- Write file names, identifiers, comments, documentation, logs and commit messages in clear English.
- Use descriptive names. Avoid abbreviations and vague names such as `data`, `item`, `value` or `el`.
- Start boolean names with `is`, `has`, `can` or `should`, and function names with a verb.
- Name files and folders in kebab-case after their purpose.
- Comment on why, not what. Update or remove comments when the code changes.
- Keep functions focused on one responsibility, and use constants instead of unexplained numbers.
- Handle errors explicitly with clear messages. Do not leave empty `catch` blocks or debug logs.
- Remove unused code and assets, and do not add dependencies without a clear need.
- Keep changes within the scope of the task and follow the existing structure.

## Git Commits

- Use Conventional Commits prefixes: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `perf`, `build`.
- Write one short, high-level subject line, ideally under 72 characters.
- Do not add a description unless it is needed, and never add AI attribution or co-author footers.

## Before Completing a Task

- Review changed files for naming, readability and leftover temporary code.
- Report a check as passed only if it was actually run.

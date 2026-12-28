# CLAUDE.md

CV-style personal site for a mobile developer, published with GitHub Pages. See `README.md` for where each kind of content lives.

## Project Decisions

- **Goal:** a CV that introduces the owner, their skills, experience and past projects to recruiters and clients.
- **Stack:** plain HTML, CSS and JavaScript. No framework, package manager or build step.
- **Structure:** `content.js` holds CV data, `main.js` renders it and handles interaction, `index.html` holds the page structure and hand-written sections, `styles.css` holds all styling.
- **Hosting:** GitHub Pages from the root of `main`. Keep asset paths relative because the site lives under `/personal/`.
- **Display language:** Vietnamese and English. Every visible sentence needs both versions. Vietnamese belongs only in displayed text.
- **Design:** keep the current horizon hero, floating pill menu, tiles and expandable rows, in both light and dark themes. Ask before changing the visual direction.
- **Privacy:** the site and repository are public. Never add an email address, phone number, home address, birth date or the original CV file.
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

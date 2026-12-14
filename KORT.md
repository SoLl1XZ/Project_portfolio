# KORT – portfolio

> Genereret af `build_index.py`. Ret ikke i hånden.

Op: [[INDEKS]] · Noter: [[Projects/portfolio/CLAUDE|CLAUDE]] · [[Projects/portfolio/NOTES|NOTES]] · [[Projects/portfolio/NOTES-arkiv|NOTES-arkiv]]

## Kodefiler (9)

- `app.js` – Renders one card per project from window.PORTFOLIO_DATA, which build.py writes to data/projects.js.
- `build.py` – Scan every project folder next to this one and write data/projects.js for the website.
- `index.html` – Erik Cheng Løkkegaard – Projects
- `publish.py` – Rebuild data/projects.js and push it to GitHub when a project really changed (run weekly by launchd).
- `scan.py` – Extract portfolio metadata from a single project folder.
- `tests/helpers.py` – (ingen beskrivelse)
- `tests/test_build.py` – (ingen beskrivelse)
- `tests/test_publish.py` – (ingen beskrivelse)
- `tests/test_scan.py` – (ingen beskrivelse)

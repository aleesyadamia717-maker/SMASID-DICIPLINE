# SMASID DISCIPLINE — Ready Prototype

## Files
- `index.html`
- `style.css`
- `script.js`
- `assets/logo-smasid.jpeg` (logo rasmi SMASID)

The login pages include a Show/Hide Password button. The official SMASID logo is stored in `assets/logo-smasid.jpeg`.

This version is a single-page website prototype. The homepage, login screens, prefect dashboard, teacher/PK HEM dashboard and their features are rendered inside `index.html`. No extra HTML page is required for each feature.

## Demo accounts
- Pengawas: `pengawas` / `12345`
- Guru: `guru` / `67890`
- PK HEM: `pkhem` / `34567`

## Install in the existing GitHub repository
1. Keep the repository name as it is.
2. Replace the ROOT files `index.html`, `style.css`, and `script.js` with the matching files in this package, and upload the `assets` folder with `logo-smasid.jpeg` while preserving that folder path.
3. Do not move `script.js` into a folder. It must stay beside `index.html`.
4. The old `login/` and `dashboard/` folders can remain; this version does not use them.
5. Commit the three files.
6. Open the GitHub Pages website and refresh it.

## Prototype limitation
Data is stored in LocalStorage on the same browser/device. It is not shared between different phones or users. Use fictional demo data only. Do not enter real student identity numbers or sensitive discipline information. A real school deployment needs a secure backend, database and role-based authentication.

# Orevictor Israel: Portfolio

Personal portfolio site for Orevictor Israel, software engineer and product designer.

**Live:** https://oreisrael.github.io/portfolio/

## Stack

Plain HTML, CSS and a little vanilla JavaScript. No build step and no dependencies. Fonts load from Google Fonts (Archivo, Public Sans, JetBrains Mono).

The design is a minimal take on neubrutalism: ink borders, hard offset shadows and a single yellow accent. It follows the visitor's light or dark system setting.

## Files

```text
index.html               the page
css/style.css            all styles
js/site.js               footer year + scroll reveal
cv-orevictor-israel.pdf  CV for the download button
favicon.svg              main favicon ("OI" on yellow)
favicon.png              32px fallback
apple-touch-icon.png     180px home-screen icon
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Hosted on GitHub Pages from the `main` branch. Push to `main` and the site updates.

## Updating content

All content lives in `index.html`:

- **Experience:** the `.row` blocks in `#work`
- **Projects:** the `<li>` items in `#projects`
- **Skills:** the `<dl class="skills">` rows in `#skills`

To update the CV, replace `cv-orevictor-israel.pdf` with a file of the same name.

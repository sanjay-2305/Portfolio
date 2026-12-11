FONTS DIRECTORY
===============
This portfolio loads Google Fonts ("Space Grotesk", "Poppins", and "Inter")
via HTTPS <link> tags in index.html and projects/*.html.

If you want 100% offline self-hosted fonts:
1. Download Space Grotesk, Poppins, and Inter in .woff2 format from
   https://gwfh.mranftl.com/fonts or Google Fonts.
2. Place the .woff2 files inside this folder (assets/fonts/).
3. Add @font-face rules at the top of style.css pointing to:
   url("assets/fonts/your-font-file.woff2").

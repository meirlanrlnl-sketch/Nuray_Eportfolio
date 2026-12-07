# Ernazarova Nuray · Digital Storytelling
Serve this folder with `python3 -m http.server 8001 --bind 127.0.0.1` and open http://127.0.0.1:8001/. For GitHub Pages, publish the contents of this folder at the chosen branch root. Paths are relative.

## Edit the portfolio
The home page is index.html. Add a transparent portrait as assets/images/hero-portrait.png and an About photograph as assets/images/about-me.jpg. Their labeled placeholders are replaced automatically.

Edit js/data.js to change the 15 weeks. The week number identifies its shareable page, for example week.html?week=10. Update the title, category, description and cover. Set example to false when an assignment is confirmed. Add instructions in assignment, completed writing in work, reflection in reflection, and lists of objectives, tools or skills.

Place downloadable files in assets/documents/week-NN/. In files add an object with type (pdf, docx or pptx), title and src. For Word or PowerPoint, optionally add preview pointing to a PDF. For example:
```json
{"type":"docx","title":"Story draft","src":"assets/documents/week-04/draft.docx","preview":"assets/documents/week-04/draft.pdf"}
```

For images add objects with title, alt and src. Add storyboard images here for a weekly project. For audio add title and src. For videos use type mp4 and a local src or type youtube and a YouTube URL. Add externalLinks with title and url. Replace cover paths with real work when available. Week 10 includes Nuray’s original SSW 10 document. The other topics are editable examples. The cover illustrations and film stills provide editorial imagery.

In finalProject add title, description, targetLearners, cefr, targetLanguage, tools, process, objectives, finalScript, files, videos and storyboard as appropriate. Final project controls activate when their material is available. To publish the 500–700 word reflection, place the actual text in journal[0].text using newline escapes for paragraphs.

Font licenses and vendor licenses are in assets/fonts and js/vendor.

# AnchorWorld project page

A static project page for AnchorWorld. The site is plain HTML, CSS, and JavaScript, so no build step is needed.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Adding or replacing examples

- Put new images in `assets/` and use short, descriptive filenames.
- The large River, Road, and Wall previews are wired in `script.js` in the `cases` object. To replace one, update its `src`, `alt`, and `caption` there; also update the matching image in `index.html` so River is shown on first page load.
- The smaller example cards are in the `.detail-grid` blocks in `index.html`. Update each image `src`, its `alt` text, and the caption together. Duplicate a `<figure>` block to add a card.
- To add another selectable scene, add a `.case-tab` button in `index.html` and a matching entry in the `cases` object in `script.js`.

Keep image captions specific: name the scene or structure and mention the relevant prompt or seed when useful. Use compressed PNG or JPEG images for web examples; keep source renders separately if they are very large.

## Git collaboration

The checked-out project lives at `/root/gpufree-data/AnchorWorld-website` on the GPU server. Commit changes on a feature branch and merge them into `main` when ready. Avoid editing the same card or scene entry in parallel to reduce merge conflicts.

### Clone from the server

```bash
git clone ssh://root@183.147.142.40:31843/root/gpufree-data/AnchorWorld-website.git
cd AnchorWorld-website
git switch -c your-name/case-updates
```

After making changes:

```bash
git add index.html script.js assets/
git commit -m "Add world examples"
git push -u origin your-name/case-updates
```

SSH access to the server is required. For collaboration, use individual SSH accounts or keys; avoid sharing the root password.

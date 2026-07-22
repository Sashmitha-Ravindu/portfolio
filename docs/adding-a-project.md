# Adding a new project

The projects grid lives in the `.work__container` in `index.html`. To add a
project, drop in an optimized image and copy the card template below.

## 1. Add the image

Put a screenshot in `public/` (e.g. `public/my-project.png`), then run:

```bash
npm run images   # generates public/my-project.webp
```

## 2. Copy this card into `.work__container`

Increment the `N` in `work__imageN` / `work__contentN` and add matching CSS in
`styles/components/work.css` for the new number (the file already styles 1–3).

```html
<h3 class="work__project-title">My Project</h3>
<div class="work__img-wrapper work__imageN">
    <picture>
        <source srcset="/my-project.webp" type="image/webp">
        <img alt="My Project screenshot" src="/my-project.png"
             width="1000" height="800" loading="lazy" decoding="async">
    </picture>
</div>
<div class="work__project work__contentN">
    <h3 class="work__project-subtitle">My Project</h3>
    <p class="work__project-description1">One-line summary of what it is.</p>
    <p class="work__project-description2">What you built, the stack, what you learned.</p>
    <a class="btn work__project-btn" href="https://github.com/you/repo"
       target="_blank" rel="noopener">GitHub</a>
</div>
```

Use real intrinsic `width`/`height` (check with `node -e "import('sharp').then(s=>s.default('public/my-project.png').metadata().then(m=>console.log(m.width,m.height)))"`)
so the layout doesn't shift while images load.

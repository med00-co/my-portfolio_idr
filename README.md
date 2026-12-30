<div align="center">

# Mohamed Id irrami — Developer Portfolio

**Full-Stack development student at YouCode (UM6P Safi)**
building clean, responsive and user-friendly web applications.

[**🔗 Live demo**](https://med00-co.github.io/my-portfolio_idr/) ·
[GitHub](https://github.com/med00-co) ·
[LinkedIn](https://www.linkedin.com/in/mohamed-id-irrami-500557334/)

![Portfolio preview](images/preview.png)

</div>

---

## About the project

A personal portfolio presenting my background, skills and projects.
It is a **single-page application built with no framework**: one `index.html` that contains several views (Home, About, Projects, Project details, Contact), switched with JavaScript through URL hashes.

The projects are not written in the HTML: they are rendered dynamically from a data file, so adding a new project only means adding one object to `js/data/projects.js`.

## Features

- **Opening titles** (once per session, skippable), a **travelling sticker** that tells the story and leaves a trail, **hidden photo cards**, and a Lite / Dark switch
- **Request form** with subject suggestions and an image attachment, delivered by email through a Google Apps Script (`apps-script/Code.gs`; paste its web app URL into `js/request.js`)
- **Light and dark themes**, light by default
- **Hash-based routing**: `#home`, `#about`, `#projects`, `#project/<id>`, `#contact`
  - Works with the browser back / forward buttons and with page refresh
  - Unknown routes show a custom 404 view
- **Dynamic projects** rendered from a single data source (grid, category filters and detail pages)
- **Project detail pages** with description, key features, technologies, role, GitHub / live demo links and up to **four screenshots**
  - `third` and `fourth` screenshots are optional: if they are not in the data, they are simply not displayed
  - Missing optional links (for example `liveDemo: null`) are hidden automatically
  - A missing image file falls back to an elegant placeholder
- **Premium design**: light grey, black and red palette with a dark theme, Japanese-inspired drawn stickers
- **Animations**: hero text reveal, scroll-triggered reveals, hover effects, smooth view transitions
  - Respects `prefers-reduced-motion`
- **Fully responsive**: desktop, laptop, tablet and mobile (with a full-screen mobile menu)
- **Accessibility and SEO**: semantic HTML, skip link, ARIA attributes, meta description, Open Graph tags, `noscript` message

## Tech stack

| Area | Technologies |
|---|---|
| Structure | HTML5 (semantic) |
| Styling | Tailwind CSS (Play CDN) + custom CSS |
| Logic | Vanilla JavaScript (ES modules) |
| Icons | Inline SVG sprite + [Devicon](https://devicon.dev/) |
| Fonts | Unbounded, Inter (Google Fonts) |
| Hosting | GitHub Pages |

## Project structure

```text
my-portfolio/
├── index.html            # All views, navbar and footer
├── style.css             # Design system, components, animations
├── journey.css             # Hero, sticker guide, request form
├── theme.css             # Colour themes, hero scene, cards, buttons
├── README.md
├── js/
│   ├── main.js           # Routing, project rendering, filters, project details
│   ├── journey.js          # Sticker guide and form
│   ├── effects.js        # Theme switch, parallax, card tilt
│   ├── ui.js             # Scroll reveals, header behaviour, mobile menu
│   └── data/
│       └── projects.js   # Project data (single source of truth)
├── images/
│   ├── profile.png               # Hero portrait
│   ├── profile-cutout.png        # Transparent portrait (About page)
│   ├── preview.png               # Screenshot used in this README
│   ├── me/                       # Photos on the home cards
│   ├── scene/                    # Home background layers
│   └── screenshots/
│       └── <project-id>/         # <project-id>-main.png, -secondary.png, -third.png, -fourth.png
└── files/
    └── CV_Mohamed_Id-irrami_en.pdf
```

## Getting started

The site uses **ES modules**, which browsers block when a page is opened with `file://`.
Serve the folder with a local server instead.

**With VS Code**

1. Install the **Live Server** extension
2. Right-click `index.html` and choose **Open with Live Server**

**Or with any static server**

```bash
# Python
python -m http.server 5500

# Node.js
npx serve .
```

Then open `http://localhost:5500`.

## Adding or editing a project

Everything lives in `js/data/projects.js`. Add an object to the `projects` array:

```js
{
  id: "my-new-project",               // used in the URL: #project/my-new-project
  title: "My New Project",
  category: "Frontend",               // creates a filter automatically
  shortDescription: "One line shown on the cards.",
  description: "Longer text shown on the detail page.",
  features: ["Feature one", "Feature two"],
  technologies: ["HTML5", "Tailwind CSS", "JavaScript"],
  images: {
    main: "./images/screenshots/my-new-project/my-new-project-main.png",
    secondary: "./images/screenshots/my-new-project/my-new-project-secondary.png",
    third: "./images/screenshots/my-new-project/my-new-project-third.png",     // optional
    fourth: "./images/screenshots/my-new-project/my-new-project-fourth.png"    // optional
  },
  links: {
    github: "https://github.com/med00-co/my-new-project",
    liveDemo: null                    // null hides the button
  },
  status: "Completed",
  featured: false,                    // true shows it on the home page
  role: "Solo Developer",
  year: 2026
}
```

### Recommended screenshot sizes

| Image | Ratio | Example size |
|---|---|---|
| `main`, `secondary` | 16:10 | 1600×1000 |
| `third`, `fourth` (optional) | 16:10 | 1600×1000 |
| `profile.png` | 4:5 | 1200×1500 |
| `profile-cutout.png` (transparent PNG) | 4:5 | 1200×1500 |

## Deployment (GitHub Pages)

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Build and deployment**, choose **Deploy from a branch**
4. Select the `main` branch and the `/ (root)` folder, then save
5. After a minute, the site is available at `https://med00-co.github.io/<repository-name>/`

All paths in the project are **relative**, so it works from a sub-path such as `/<repository-name>/`.

## Roadmap

- [ ] Replace the Tailwind Play CDN with a compiled Tailwind build for production
- [ ] Add a contact form
- [ ] Add a blog or notes section

## Contact

**Mohamed Id irrami**

- Email: [mohamedidirrami@gmail.com](mailto:mohamedidirrami@gmail.com)
- GitHub: [@med00-co](https://github.com/med00-co)
- LinkedIn: [Mohamed Id irrami](https://www.linkedin.com/in/mohamed-id-irrami-500557334/)

---

<div align="center">
Designed and built by Mohamed Id irrami
</div>

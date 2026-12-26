export const projects = [
  {
    id: "floradesk",
    title: "FloraDesk",
    category: "Web Development",
    shortDescription: "Nursery inventory management app with real-time weather and care advice.",
    description: "FloraDesk is a vanilla JavaScript application that digitizes stock tracking for a plant nursery. It replaces paper-based inventory with a searchable, filterable product grid, critical-stock alerts, dynamic KPIs (references, total units, stock value in DH), and a weather widget powered by the Open-Meteo API that provides location-based care recommendations. Data is persisted in localStorage with an initial seed from a local JSON file served by json-server. The architecture cleanly separates API calls, business logic, validation, filtering, and DOM rendering into ES modules.",
    features: [
      "Dynamic dashboard with three KPIs calculated via reduce",
      "Real-time weather widget (Open-Meteo) with city search and care advice",
      "Full CRUD for plants with regex validation",
      "Search, category filter and multi-criteria sort (name, price, quantity)",
      "Critical stock badge (quantity ≤ 5)",
      "localStorage persistence of inventory changes",
      "Loading, empty and error states with accessibility considerations"
    ],
    technologies: [
      "HTML5",
      "JavaScript (ES modules)",
      "Tailwind CSS v4",
      "Fetch API",
      "Open-Meteo API",
      "json-server",
      "localStorage"
    ],
    images: {
      main: "./images/screenshots/floradesk/floradesk-main.png",
      secondary: "./images/screenshots/floradesk/floradesk-secondary.png",
      third: "./images/screenshots/floradesk/floradesk-third.png",
      fourth: "./images/screenshots/floradesk/floradesk-fourth.png"
    },
    links: {
      github: "https://github.com/med00-co/soutenance-croise-1_FloraDesk",
      liveDemo: "https://med00-co.github.io/soutenance-croise-1_FloraDesk/"
    },
    status: "Completed",
    featured: true,
    role: "Solo Developer",
    year: 2026
  },
  {
    id: "mon-dex-api",
    title: "Mon Dex — API Server",
    category: "Frontend",
    shortDescription: "Yu-Gi-Oh! creature dex connected to a local REST API with full CRUD.",
    description: "Evolution of the earlier Mon Dex project. The static data and localStorage layer were replaced by a local REST API powered by json-server. Users can browse, search, filter by attribute, sort, view details, add, edit and delete creatures. All network calls are centralized in a single api module that uses async/await and proper response.ok checking. Form drafts are kept in sessionStorage and the last applied filter is remembered in localStorage. The UI handles loading, empty and error states (including when the API is offline).",
    features: [
      "Full CRUD against a local REST API (json-server)",
      "Server-side search, attribute filter and sort (combinable)",
      "Detailed creature card view",
      "Form validation before POST/PUT",
      "SessionStorage form draft + LocalStorage last filter",
      "Clear error handling for network failures and 404s",
      "Modular architecture (api / rules / storage / ui / main)"
    ],
    technologies: [
      "HTML5",
      "JavaScript (ES modules)",
      "Tailwind CSS",
      "Fetch API",
      "json-server",
      "LocalStorage",
      "SessionStorage"
    ],
    images: {
      main: "./images/screenshots/mon-dex-api/mon-dex-api-main.png",
      secondary: "./images/screenshots/mon-dex-api/mon-dex-api-secondary.png",
      third: "./images/screenshots/mon-dex-api/mon-dex-api-third.png"
    },
    links: {
      github: "https://github.com/med00-co/sp3_brief-2_Dex-API-server",
      liveDemo: "https://med00-co.github.io/sp3_brief-2_Dex-API-server/"
    },
    status: "Completed",
    featured: true,
    role: "Frontend Developer",
    year: 2026
  },
  {
    id: "emperor-citizen-slave",
    title: "Emperor, Citizen, Slave",
    category: "Web Development",
    shortDescription: "Browser card game with player profiles, match history and local persistence.",
    description: "A complete single-player card game based on the classic Emperor / Citizen / Slave rules. Players create profiles, select an avatar, then play 12 rounds against the computer with changing camps and point values. Matches are automatically saved to localStorage and can be filtered by player, result or date. The code is organized into clear modules for game rules, player management, history and UI rendering.",
    features: [
      "Player profile CRUD with avatar selection and nickname validation",
      "12-round duel system with camp switching and special point rules",
      "Card flip animations and turn-based computer play",
      "Full match history with search and multi-filter support",
      "LocalStorage persistence of players and matches",
      "Mobile-first responsive UI built with Tailwind CSS"
    ],
    technologies: [
      "HTML5",
      "JavaScript (ES modules)",
      "Tailwind CSS v4",
      "LocalStorage"
    ],
    images: {
      main: "./images/screenshots/emperor-citizen-slave/emperor-citizen-slave-main.png",
      secondary: "./images/screenshots/emperor-citizen-slave/emperor-citizen-slave-secondary.png",
      third: "./images/screenshots/emperor-citizen-slave/emperor-citizen-slave-third.png"
    },
    links: {
      github: "https://github.com/med00-co/sp2-brief2-game_ECE",
      liveDemo: "https://med00-co.github.io/sp2-brief2-game_ECE/"
    },
    status: "Completed",
    featured: true,
    role: "Solo Developer",
    year: 2026
  },
  {
    id: "mon-dex-connect",
    title: "Mon Dex Connect",
    category: "Frontend",
    shortDescription: "Yu-Gi-Oh! card browser connected to the public YGOPRODeck API.",
    description: "A card encyclopedia that fetches live data from the YGOPRODeck public API. It supports paginated listing (20 cards per page), attribute filtering, name search, detailed card view, loading/empty/error states with retry, and favorites stored in localStorage. Last search is kept in sessionStorage.",
    features: [
      "Paginated card list from YGOPRODeck API",
      "Attribute filter and name search",
      "Detailed card view",
      "Favorites persisted in LocalStorage",
      "Loading, empty and error states with retry button",
      "Last search remembered in SessionStorage"
    ],
    technologies: [
      "HTML5",
      "JavaScript (ES modules)",
      "Tailwind CSS",
      "Fetch API",
      "YGOPRODeck API",
      "LocalStorage",
      "SessionStorage"
    ],
    images: {
      main: "./images/screenshots/mon-dex-connect/mon-dex-connect-main.png",
      secondary: "./images/screenshots/mon-dex-connect/mon-dex-connect-secondary.png",
      third: "./images/screenshots/mon-dex-connect/mon-dex-connect-third.png"
    },
    links: {
      github: "https://github.com/med00-co/sprint-3_brief-1_Dex-Connect-",
      liveDemo: "https://med00-co.github.io/sprint-3_brief-1_Dex-Connect-/"
    },
    status: "Completed",
    featured: false,
    role: "Frontend Developer",
    year: 2026
  },
  {
    id: "mon-dex",
    title: "Mon Dex",
    category: "Frontend",
    shortDescription: "Interactive Yu-Gi-Oh! monster encyclopedia with team building.",
    description: "First version of the Mon Dex project. Cards are loaded from a local data file. Users can search, filter by attribute, view detailed stats with ATK/DEF bars, create new cards with regex validation, and build a team of up to 6 unique cards.",
    features: [
      "Dynamic card display from local data",
      "Real-time search and attribute filter",
      "Detailed card panel with ATK/DEF bars",
      "Create new cards with form validation",
      "Team management (max 6, no duplicates)"
    ],
    technologies: [
      "HTML5",
      "JavaScript (Vanilla + DOM)",
      "Tailwind CSS"
    ],
    images: {
      main: "./images/screenshots/mon-dex/mon-dex-main.png",
      secondary: "./images/screenshots/mon-dex/mon-dex-secondary.png",
      third: "./images/screenshots/mon-dex/mon-dex-third.png"
    },
    links: {
      github: "https://github.com/med00-co/brief1-Dex_YuGiOh",
      liveDemo: "https://med00-co.github.io/brief1-Dex_YuGiOh/"
    },
    status: "Completed",
    featured: false,
    role: "Frontend Developer",
    year: 2026
  },
  {
    id: "fakhart",
    title: "FakhArt",
    category: "Frontend",
    shortDescription: "Responsive e-commerce mockup for Moroccan handicrafts (team project).",
    description: "Team project that converts a Figma design into a fully responsive multi-page e-commerce front-end for Moroccan artisanal products. The site includes home, catalogue, product detail, cart and contact pages. No backend or real payment was required; the focus was on semantic HTML, Tailwind CSS, mobile-first layout, accessibility and collaborative Git workflow. I was responsible for the product detail page and Git management.",
    features: [
      "Five fully responsive pages from Figma design",
      "Semantic HTML5 and shared header/footer",
      "Mobile-first layout (375 / 768 / 1280 breakpoints)",
      "Accessibility basics (alt texts, keyboard focus, contrast)",
      "Component library page for design-system reuse"
    ],
    technologies: [
      "HTML5",
      "Tailwind CSS v4",
      "Git / GitHub"
    ],
    images: {
      main: "./images/screenshots/fakhart/fakhart-main.png",
      secondary: "./images/screenshots/fakhart/fakhart-secondary.png",
      third: "./images/screenshots/fakhart/fakhart-third.png"
    },
    links: {
      github: "https://github.com/med00-co/brief2-ecommerce",
      liveDemo: "https://med00-co.github.io/brief2-ecommerce/"
    },
    status: "Completed",
    featured: false,
    role: "Frontend Developer (Product page + Git lead)",
    year: 2026
  }
];
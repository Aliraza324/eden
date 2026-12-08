# Project Design & Architecture Rules (`eden`)

These rules apply to all code written in this repository. Follow every rule strictly as screenshots, images, and UI sections are implemented incrementally.

---

## 1. File Size Restriction (Max 300 Lines)
- **Hard Limit:** No source file (`.js`, `.jsx`, `.css`, etc.) may exceed **300 lines** of code.
- If any component, page, mock data file, or utility approaches 250–300 lines, split it into smaller, focused child components or helper modules immediately.
- Keep components modular, single-purpose, and readable.

---

## 2. Folder & Component Architecture

```text
src/
├── animations/
│   └── animation.js          # All reusable motion/animation presets
├── assets/
│   ├── icons/                # SVG / icon assets
│   └── images/               # Image assets
├── components/
│   ├── common/               # Shared reusable components (Navbar, Footer, Buttons, etc.)
│   └── home/                 # Child components belonging to the Home page
│       └── ...               # Nested sub-components allowed per section
├── mockData/
│   └── homeMockData.js       # Component/page-specific mock data files
├── pages/
│   └── Home.jsx              # Parent page composing child components from components/home/
├── routes/
│   └── AppRoutes.jsx         # Central route definitions importing pages from src/pages/
├── App.jsx                   # Root app wrapping AppRoutes in BrowserRouter
└── main.jsx
```

### Component Nesting & Linking Rules
- **Parent Pages (`src/pages/`):** Each route renders a parent page in `src/pages/` (e.g., `src/pages/Home.jsx`, `src/pages/About.jsx`).
- **Child Components (`src/components/<pageName>/`):** All child components for a page MUST live inside a matching folder under `src/components/` (e.g., all Home page sections/components go inside `src/components/home/`).
- **Components Inside Components:** Complex sections inside `src/components/<pageName>/` should be broken down into smaller nested child components (either inside a section subfolder like `src/components/home/hero/` or alongside in `src/components/home/`) and imported cleanly to keep every file under 300 lines.
- **Shared Components (`src/components/common/`):** UI elements reused across multiple pages (e.g., Header, Footer, PrimaryButton, SectionTitle) live in `src/components/common/`.
- **Page Composition:** Import child components into their parent page (e.g., `src/pages/Home.jsx`) and link each section in visual order.

---

## 3. Mock Data Rules (`src/mockData/`)
- **No Inline Mock Data in Components:** Do not hardcode large data arrays, card lists, navigation items, testimonials, product catalogs, or repeated content directly inside JSX components.
- **Per-Component/Page Files:** Create a dedicated file inside `src/mockData/` related to the component or page (e.g., `src/mockData/homeMockData.js`, `src/mockData/navbarMockData.js`, `src/mockData/productCardMockData.js`).
- **Import & Consume:** Export named data objects/arrays from `src/mockData/<name>MockData.js` and import them into the corresponding component.
- Keep each mock data file under **300 lines** (split by section/feature if needed).

---

## 4. Centralized Animation Rules (`src/animations/animation.js`)
- **Single Source of Truth:** All reusable animations—such as `fadeIn`, `fadeOut`, `fadeInUp`, `slideInLeft`, `slideInRight`, `scaleIn`, `buttonClick`, `hoverLift`, `staggerContainer`, `staggerItem`, modal transitions, etc.—MUST be defined in `src/animations/animation.js`.
- **Import Where Needed:** Components using `motion` (`motion/react`) must import their variants, props, and transitions from `src/animations/animation.js` instead of duplicating inline animation configs in every component.
- Add any new project-specific animations to `src/animations/animation.js` first, then import them into the target component.

---

## 5. Routing & Navigation Rules (`src/routes/`)
- Define all routes inside `src/routes/AppRoutes.jsx` (and sub-route files in `src/routes/` if the app grows beyond 300 lines).
- Import parent pages from `src/pages/` into `src/routes/AppRoutes.jsx`.
- Import and render `AppRoutes` inside `src/App.jsx` wrapped with `BrowserRouter` from `react-router-dom`.
- **Never Use `<a>` Anchor Tags:** Always use `<Link>` (or `<NavLink>`) from `react-router-dom` for all internal navigation, navbar links, cards, and CTA buttons instead of HTML `<a>` tags.

---

## 6. Responsive Design Rules (Mandatory Across All Breakpoints)
Every component, navbar, section, and page MUST be fully responsive with **zero horizontal overflow** (`320px` and up) across all screen sizes and tablet breakpoints:
- **320px – 479px (Extra-Small Mobile):** Base styles (`min-w-0`, fluid/scaled typography, compact padding, properly sized logos/icons, stacked or full-width action buttons, clean mobile drawer/menu). Never let wide elements or fixed gaps push content past `320px`.
- **480px – 639px (Large Mobile / Phablet):** Balanced spacing, comfortable touch targets, multi-column feature grids where appropriate.
- **640px – 767px (`sm`):** Transitional mobile-to-tablet layout, horizontal button rows, divider-separated feature rows.
- **768px – 1023px (`md` / Tablet Portrait & Landscape):** Dedicated tablet spacing, readable scrim/contrast over background visuals, responsive grid/flex wrapping, and tablet-friendly navigation (hamburger/drawer until links fit cleanly without wrapping).
- **1024px – 1279px (`lg` / Tablet Landscape & Small Desktop):** Compact desktop nav spacing (`gap-4` / `text-sm` scaling up at `xl`) so nav items never wrap or collide, full split hero/section composition.
- **1280px+ (`xl`, `2xl` / Large Screens):** Full reference layout, max-width container (`max-w-[1320px]`), generous whitespace, and crisp typography.

---

## 7. Screenshot-Driven Incremental Workflow
- As screenshots, images, or design specs are shared:
  1. Inspect the visual layout, typography, spacing, colors, assets, and interactive states carefully.
  2. Extract static/mock text, lists, and items into `src/mockData/<componentOrPage>MockData.js`.
  3. Add any needed reusable motion variants to `src/animations/animation.js`.
  4. Build modular child component(s) under `src/components/<pageName>/` (or `src/components/common/`), ensuring **every file is ≤ 300 lines**.
  5. Import and link each completed component into its parent page in `src/pages/` (e.g., `src/pages/Home.jsx`).
  6. Register any new pages in `src/routes/AppRoutes.jsx`.
  7. Verify there are no lint or build errors and no file exceeds 300 lines.

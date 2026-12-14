# Apro
 
A responsive landing page for **Apro**, a fictional business banking platform, built with React and Vite. The project recreates a product-section design from scratch with reusable components, using no UI library. Styling is plain CSS.
 
## Features
 
- Responsive layout: two-column product grid on desktop, single column on mobile
- Mobile navigation menu toggled by a hamburger button
- Interactive "All Accounts" panel: collapse and expand the list, select an account, and the header updates to its name and balance
- Reusable `ProductCard` component, with each card's visual supplied through `children`
- Inline SVG icons (clover, star, triangle, chevron) as small components
- Hover, active and keyboard-focus states on navbar links and buttons
- Light and dark favicon
 
## Tech stack
 
- [React](https://react.dev/) with function components and hooks (`useState`)
- [Vite](https://vitejs.dev/) for the dev server and build
- Plain CSS (Flexbox, Grid, `aspect-ratio`, media queries)
- [Outfit](https://fonts.google.com/specimen/Outfit) font from Google Fonts
 
## Getting started
 
Requires Node.js 18 or newer.
 
```bash
# Install dependencies
npm install
 
# Start the dev server (http://localhost:5173)
npm run dev
 
# Build for production
npm run build
 
# Preview the production build locally
npm run preview
```
 
## Project structure
 
```
apro/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Logo, links, buttons, mobile menu state
│   │   ├── Hero.jsx           # Heading and subheading
│   │   ├── Products.jsx       # Product grid layout
│   │   ├── ProductCard.jsx    # Reusable card (tag, title, description, children)
│   │   ├── visuals.jsx        # Checking, Credit and Treasury visuals, AccountRow
│   │   ├── TriangleMeter.jsx  # Row of triangles driven by total and filled props
│   │   └── Icons.jsx          # Clover, Star, Triangle, Chevron SVG components
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
└── package.json
```
 
## Component overview
 
| Component | Role | Key React concept |
|---|---|---|
| `Navbar` | Navigation and mobile menu | `useState`, list rendering with `key` |
| `ProductCard` | Shared card layout | Props, `children` |
| `CheckingVisual` | Accounts panel | Multiple `useState` calls, lifting state up, derived data |
| `AccountRow` | A single selectable account | Callback props (`onSelect`) |
| `TriangleMeter` | Spend meter | Rendering from a number |
| `Icons` | SVG shapes | Named exports, default props |
 
## How state is organized
 
`CheckingVisual` owns two pieces of state:
 
- `open` (boolean): whether the account list is expanded
- `selectedId` (number or `null`): which account is selected
 
The selected account object is derived on each render with `accounts.find(...)` rather than stored, so there is a single source of truth. `AccountRow` is a presentational component. It receives `isSelected` and `onSelect` as props and holds no state of its own.
 
## Customizing
 
- **Accounts:** edit the `accounts` array at the top of `src/components/visuals.jsx`. The list renders from the data, so no other change is needed.
- **Credit meter:** change `total` and `filled` on `<TriangleMeter />` in `CreditVisual`.
- **Colours and spacing:** all styles live in `src/App.css`.
- **Breakpoint:** the mobile layout starts at `800px`. The media query block must stay at the bottom of `App.css` so it overrides the desktop rules.
 
## Possible next steps
 
- Fetch account data from an API with `useEffect`
- A "Request a demo" modal with a controlled form
- Routing with React Router so the nav links lead to real pages
- Extract a reusable `useToggle` custom hook
 
## Author
 
Yedu Krishnan, [github.com/yedukp](https://github.com/yedukp)
 
## Disclaimer
 
Apro is a fictional brand used for a UI practice project. All account numbers, balances and yields shown are placeholder data.
 
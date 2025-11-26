# 🎨 DWDD 3770 - Svelte 5 Tutorial App

A comprehensive **SvelteKit** tutorial application showcasing Svelte 5's latest features with beautiful UI components powered by Skeleton UI and TailwindCSS. Built as a learning resource for DWDD 3770 with a modern, interactive landing page and complete authentication system.

[![Built with SvelteKit](https://img.shields.io/badge/Built%20with-SvelteKit-FF3E00?style=flat&logo=svelte)](https://kit.svelte.dev/)
[![Styled with Tailwind CSS](https://img.shields.io/badge/Styled%20with-Tailwind%20CSS-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat&logo=vercel)](https://vercel.com/)

**🚀 [Live Demo](https://dwdd-3770-hoyin.vercel.app/)**

---

## 📚 Table of Contents

- [Features](#-features)
- [Landing Page](#-landing-page)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Tutorial Pages](#-tutorial-pages)
- [Components](#-components)
- [Global State & Auth](#-global-state--auth)
- [Configuration](#️-configuration)
- [Tech Stack](#️-tech-stack)
- [Key Learning Points](#-key-learning-points)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎯 **Svelte 5 Runes** | Modern reactivity with `$state`, `$derived`, `$effect`, and `$props` |
| 🎨 **Skeleton UI** | Beautiful pre-built components with the Rose theme |
| 🌊 **TailwindCSS** | Utility-first CSS framework for rapid UI development |
| 📖 **Interactive Tutorials** | Step-by-step guides for learning Svelte concepts |
| 🎭 **Syntax Highlighting** | Code blocks with Shiki for beautiful code display |
| 🚀 **Vercel Ready** | Pre-configured for seamless deployment |
| 🎬 **Motion & Animations** | Svelte transitions, animations, and motion effects |
| 💅 **Dynamic Styling** | Class and style bindings with reactive updates |
| 🔐 **Authentication** | Complete auth system with Kinde Auth integration |
| 📱 **Responsive Design** | Mobile-first approach with modern glass morphism UI |
| ⚡ **Interactive Landing** | Beautiful hero section with live demos and gradient backgrounds |
| 🎮 **Master/Detail Routes** | Pokemon list with detailed view (25+ items, 9+ data points) |
| 🌐 **API Integration** | Real-world API fetching with PokeAPI |
| 📊 **Data Visualization** | Animated progress bars for Pokemon stats |

---

## � Pokemon Master/Detail

A complete implementation of the Master/Detail pattern using the PokeAPI, demonstrating real-world SvelteKit features.

### 🎯 **Master Page** (`/tutorial/pokemon`)
- **25 Random Pokemon** - Fetches random Pokemon from the API
- **Grid Layout** - Responsive button-based design
- **Loading States** - Animated loading indicators
- **Click Navigation** - Each Pokemon button links to its detail page

### 📋 **Detail Page** (`/tutorial/pokemon/[name]`)

Displays comprehensive Pokemon information with **9+ data points**:

1. **🖼️ Official Artwork** - High-quality Pokemon image
2. **🔢 Pokédex Number** - Formatted with leading zeros (#001)
3. **📏 Height** - In meters
4. **⚖️ Weight** - In kilograms
5. **⭐ Base Experience** - Experience points for leveling
6. **🎨 Types** - All Pokemon types with color-coded badges
7. **💪 Abilities** - Regular and hidden abilities with indicators
8. **📊 Base Stats** - 6 stats (HP, Attack, Defense, Sp. Atk, Sp. Def, Speed)
9. **📈 Progress Bars** - Visual representation of stat values (0-255 scale)

### 🔧 **Technical Features**
- **Client-Side Fetching** - Uses `onMount()` to fetch data in the browser
- **Error Handling** - Graceful error states for failed API calls or missing Pokemon
- **Dynamic Routes** - SvelteKit's `[name]` parameter syntax
- **Loading States** - Smooth loading animations with emoji indicators
- **Responsive Design** - Works perfectly on all devices
- **Type Safety** - TypeScript types for API responses

---

## �🎨 Landing Page

The redesigned landing page features:

### 🌟 **Modern Hero Section**
- **Gradient Background** - Beautiful gradient from primary to tertiary colors
- **Glass Morphism** - Frosted glass effects with backdrop blur
- **Interactive Counter** - Live demo of Svelte 5's `$state` reactivity
- **Feature Badges** - Highlighting the tech stack (SvelteKit, Svelte 5, Skeleton UI, TailwindCSS)

### 🗺️ **Tutorial Navigation**
- **Card-based Layout** - Each tutorial is presented as an interactive card
- **Emoji Icons** - Visual indicators for each tutorial topic
- **Hover Effects** - Cards lift and animate on interaction
- **Responsive Grid** - Adapts to mobile, tablet, and desktop screens

### 🔐 **Authentication Demo**
- **Kinde Auth Integration** - Login, register, and logout functionality
- **Visual Feedback** - Clear authentication status indicators
- **Secure Implementation** - Production-ready auth patterns

### 📱 **Mobile Experience**
- **Responsive Design** - Mobile-first approach
- **Touch-friendly** - Large tap targets and smooth animations
- **Sticky Navigation** - Easy access to all tutorial sections

---

## 📁 Project Structure

```
DWDD3770/
└── my-skeleton-app/
    ├── src/
    │   ├── app.css                    # Global styles with Skeleton UI imports
    │   ├── app.html                   # HTML template with Rose theme
    │   ├── hooks.server.ts            # Server-side hooks for authentication
    │   ├── lib/
    │   │   ├── components/
    │   │   │   └── CodeBlock/         # Reusable UI components
    │   │   │       ├── Counter.svelte # Global state demo
    │   │   │       ├── CodeBlock.svelte # Syntax highlighting
    │   │   │       ├── Bigintro.svelte # Welcome component
    │   │   │       └── ...other components
    │   │   ├── global/
    │   │   │   └── globalState.svelte.ts # Global state & auth management
    │   │   └── utils/
    │   │       └── delayFunction.ts   # Utility functions
    │   └── routes/
    │       ├── +layout.server.ts      # Server-side layout logic
    │       ├── +layout.svelte         # Root layout with navigation
    │       ├── +page.svelte           # Modern landing page with hero section
    │       ├── api/auth/              # Authentication API endpoints
    │       └── tutorial/              # Tutorial pages
    │           ├── +layout.svelte     # Tutorial navigation layout
    │           ├── reactivity/        # Svelte 5 reactivity tutorial
    │           ├── props/             # Props tutorial
    │           ├── logic/             # Control flow tutorial
    │           ├── events/            # Events tutorial
    │           ├── bindings/          # Bindings tutorial
    │           ├── classes-styles/    # Dynamic styling tutorial
    │           ├── motion/            # Animations tutorial
    │           └── pokemon/           # Pokemon Master/Detail
    │               ├── +page.svelte   # Master: List of 25 Pokemon
    │               └── [name]/
    │                   ├── +page.server.ts # Server load function
    │                   └── +page.svelte # Detail: Individual Pokemon info
    ├── static/                        # Static assets
    ├── vite.config.ts                 # Vite configuration
    ├── svelte.config.js               # SvelteKit configuration
    ├── tailwind.config.ts             # Tailwind configuration
    └── package.json                   # Dependencies & scripts
```

### Key Directories

- **[src/routes/](my-skeleton-app/src/routes/)** - All application pages and routing logic
- **[src/lib/components/CodeBlock/](my-skeleton-app/src/lib/components/CodeBlock/)** - Reusable Svelte components
- **[src/lib/global/](my-skeleton-app/src/lib/global/)** - Global state and authentication management
- **[src/lib/utils/](my-skeleton-app/src/lib/utils/)** - Helper functions and utilities
- **[src/routes/api/auth/](my-skeleton-app/src/routes/api/auth/)** - Authentication API endpoints
- **[src/routes/tutorial/pokemon/](my-skeleton-app/src/routes/tutorial/pokemon/)** - Pokemon Master/Detail implementation

---

## 🚀 Getting Started

### Prerequisites

- Node.js (version specified in .npmrc)
- npm, pnpm, or yarn

### Installation

```sh
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser (with auto-open)
npm run dev -- --open
```

### Building for Production

```sh
# Create production build
npm run build

# Preview production build
npm run preview
```

---

## 📖 Tutorial Pages

The app includes comprehensive tutorials covering Svelte 5 fundamentals:

| Tutorial | Route | Key Concepts | Source Code |
|----------|-------|--------------|-------------|
| 🏠 **Landing Page** | `/` | Modern hero section, interactive demos, auth integration | [+page.svelte](my-skeleton-app/src/routes/+page.svelte) |
| 📘 **Tutorial Home** | `/tutorial` | Introduction and overview | [tutorial/+page.svelte](my-skeleton-app/src/routes/tutorial/+page.svelte) |
| ⚡ **Reactivity** | `/tutorial/reactivity` | `$state`, `$derived`, `$effect` | [reactivity/+page.svelte](my-skeleton-app/src/routes/tutorial/reactivity/+page.svelte) |
| 📦 **Props** | `/tutorial/props` | Component props with `$props()` | [props/+page.svelte](my-skeleton-app/src/routes/tutorial/props/+page.svelte) |
| 🔀 **Logic** | `/tutorial/logic` | `{#if}`, `{#each}`, `{#await}` blocks | [logic/+page.svelte](my-skeleton-app/src/routes/tutorial/logic/+page.svelte) |
| 🖱️ **Events** | `/tutorial/events` | Event handling and delegation | [events/+page.svelte](my-skeleton-app/src/routes/tutorial/events/+page.svelte) |
| 🔗 **Bindings** | `/tutorial/bindings` | Two-way data binding with `bind:` | [bindings/+page.svelte](my-skeleton-app/src/routes/tutorial/bindings/+page.svelte) |
| 💅 **Classes & Styles** | `/tutorial/classes-styles` | Dynamic class and style bindings | [classes-styles/+page.svelte](my-skeleton-app/src/routes/tutorial/classes-styles/+page.svelte) |
| 🎬 **Motion** | `/tutorial/motion` | Transitions, animations, and motion | [motion/+page.svelte](my-skeleton-app/src/routes/tutorial/motion/+page.svelte) |
| 🎮 **Pokemon** | `/tutorial/pokemon` | Master/Detail routes, API integration, client-side fetching (25+ items, 9+ data points) | [pokemon/+page.svelte](my-skeleton-app/src/routes/tutorial/pokemon/+page.svelte) |

### Tutorial Features

- **Interactive Code Examples** - Live code snippets with syntax highlighting
- **Step-by-Step Explanations** - Clear, beginner-friendly instructions  
- **Consistent Navigation** - Shared layout across all tutorial pages ([+layout.svelte](my-skeleton-app/src/routes/tutorial/+layout.svelte))
- **Live Demos** - Real-time examples you can interact with
- **Mobile Responsive** - Works perfectly on all device sizes

---

## 🧩 Components

### Core Components

| Component | Path | Purpose |
|-----------|------|---------|
| **Counter** | `Counter.svelte` | Global state counter demo |
| **CodeBlock** | `CodeBlock.svelte` | Syntax-highlighted code display |
| **Child** | `Child.svelte` | Props demonstration |
| **Stepper** | `Stepper.svelte` | Increment/decrement controls |
| **BigGreenButton** | `BigGreenButton.svelte` | Event prop spreading demo |
| **InsecureQuestion** | `InsecureQuestion.svelte` | Form bindings example |
| **Bigintro** | `Bigintro.svelte` | Welcome component |

### CodeBlock Component

The `CodeBlock` component uses **Shiki** for syntax highlighting and supports:

- Multiple languages: `console`, `html`, `css`, `js`
- Dark Plus theme
- Customizable styling via props (see `types.ts`)

**Example Usage:**
```svelte
<CodeBlock code={exampleHtml} lang="html" />
```

---

## 🌐 Global State & Auth

### Global State Management
Global state is managed using Svelte 5's `$state` rune in [globalState.svelte.ts](my-skeleton-app/src/lib/global/globalState.svelte.ts):

```typescript
export const counter = $state({ count: 0 });

export const authState = $state<{
    user: any,
    isAuthenticated: boolean
}>({
    user: null,
    isAuthenticated: false
});

export function setAuthState(user: any, isAuthenticated: boolean) {
    authState.user = user;
    authState.isAuthenticated = isAuthenticated;
}
```

This reactive state includes:
- **Counter**: Shared across multiple components throughout the app
- **Authentication**: User login state management
- **Type Safety**: Properly typed state with TypeScript

### Authentication System
The app includes a complete authentication system:

- **Kinde Auth Integration** - Modern OAuth provider
- **Server-Side Hooks** - Secure session management via [hooks.server.ts](my-skeleton-app/src/hooks.server.ts)
- **Layout Integration** - Auth state available in [+layout.server.ts](my-skeleton-app/src/routes/+layout.server.ts)
- **API Endpoints** - Login/logout/register via [api/auth/](my-skeleton-app/src/routes/api/auth/)

**Used in**: [Landing Page](my-skeleton-app/src/routes/+page.svelte) and [Reactivity Tutorial](my-skeleton-app/src/routes/tutorial/reactivity/+page.svelte)

---

## 🌐 API Integration

### PokeAPI Integration

The Pokemon Master/Detail pages demonstrate real-world API integration:

```typescript
// Fetch 25 random Pokemon
const randomOffset = Math.floor(Math.random() * 800)
const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${randomOffset}&limit=25`)
const data = await res.json()

// Fetch individual Pokemon details
const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
const pokemon = await response.json()
```

**Key Features:**
- **Client-Side Fetching** - Uses `onMount()` for browser-based data fetching
- **Error Handling** - Graceful fallbacks for failed requests
- **Loading States** - User-friendly loading indicators
- **Type Safety** - TypeScript types for API responses

**Why Client-Side?**  
The Pokemon data is fetched client-side to bypass potential DNS issues with server-side Node.js fetch, demonstrating the flexibility of SvelteKit's hybrid approach.

---

## 📊 Data Visualization

### Pokemon Stats Progress Bars

The Pokemon detail page features animated progress bars for stat visualization:

```svelte
<div class="progress-bar">
  <div 
    class="progress-bar-fill"
    style="width: {Math.min((stat.base_stat / 255) * 100, 100)}%"
  ></div>
</div>
```

**Features:**
- **Animated Fills** - Smooth CSS transitions (0.5s ease)
- **Percentage-Based** - Stats scaled to 0-100% (max stat = 255)
- **Color-Coded** - Rose theme gradient (#ec4899 to #f472b6) for visual appeal
- **Responsive** - Adapts to container width

---

## ⚙️ Configuration

### Build & Development

| File | Purpose |
|------|---------|
| vite.config.ts | Vite configuration with TailwindCSS and SvelteKit plugins |
| svelte.config.js | SvelteKit config with Vercel adapter |
| tsconfig.json | TypeScript configuration |
| eslint.config.js | ESLint rules for TypeScript and Svelte |

### Styling

- **Global Styles**: app.css
- **Theme**: Rose theme from Skeleton UI (configured in `src/app.html`)
- **Prettier**: Code formatting rules in .prettierrc

### Deployment

The app is configured for **Vercel** deployment using `@sveltejs/adapter-vercel`.

---

## 🛠️ Tech Stack

### Core Framework
- **[SvelteKit](https://kit.svelte.dev/)** - Full-stack Svelte framework
- **[Svelte 5](https://svelte.dev/)** - Latest version with runes

### Styling
- **[TailwindCSS](https://tailwindcss.com/)** - Utility-first CSS
- **[Skeleton UI](https://www.skeleton.dev/)** - Svelte component library
- **[@tailwindcss/forms](https://github.com/tailwindlabs/tailwindcss-forms)** - Form styling
- **[@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin)** - Typography utilities

### Development Tools
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Vite](https://vitejs.dev/)** - Build tool and dev server
- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Shiki](https://shiki.style/)** - Syntax highlighting

### APIs & Data
- **[PokeAPI](https://pokeapi.co/)** - RESTful Pokemon API
- **[@faker-js/faker](https://fakerjs.dev/)** - Generate fake data (used in `logic`)
- **[marked](https://marked.js.org/)** - Markdown parser (used in `bindings`)

---

## 📝 Scripts

```json
{
  "dev": "Start development server",
  "build": "Create production build",
  "preview": "Preview production build locally",
  "check": "Run TypeScript and Svelte checks",
  "format": "Format code with Prettier",
  "lint": "Lint code with ESLint and Prettier"
}
```

Run any script with: `npm run <script-name>`

---

## 🎯 Key Learning Points

This project demonstrates:

1. **✅ Svelte 5 Reactivity** - Using `$state`, `$derived`, and `$effect` in `reactivity`
2. **✅ Component Props** - Modern `$props()` syntax in `props`
3. **✅ Control Flow** - Conditional rendering and loops in `logic`
4. **✅ Event Handling** - Mouse, keyboard, and custom events in `events`
5. **✅ Two-Way Bindings** - Form inputs and bindings in `bindings`
6. **✅ Dynamic Styling** - Class and style bindings in `classes-styles`
   - `class:` directive for conditional classes
   - Dynamic style attributes
   - Reactive CSS properties
7. **✅ Motion & Animations** - Transitions and animations in `motion`
   - Svelte transitions (`fade`, `fly`, `slide`, etc.)
   - Custom transitions
   - Animation lifecycle
   - Motion parameters and easing
8. **✅ Global State** - Shared reactive state via `globalState.svelte.ts`
9. **✅ Authentication** - Complete auth system with Kinde Auth
   - Login/logout/register functionality
   - Session management
   - Protected routes and state
10. **✅ Modern UI Design** - Glass morphism and responsive landing page
    - Gradient backgrounds
    - Interactive components
    - Mobile-first responsive design
11. **✅ Master/Detail Pattern** - Pokemon list and detail pages
    - Dynamic routing with `[name]` parameters
    - Data fetching and state management
    - Error handling and loading states
12. **✅ API Integration** - Real-world data fetching
    - RESTful API consumption (PokeAPI)
    - Client-side vs server-side fetching
    - Async data handling with `onMount()`
13. **✅ Data Visualization** - Animated progress bars and charts
    - Percentage-based calculations
    - CSS animations and transitions
    - Responsive data displays

---

## 🎨 New Features

### Classes & Styles Tutorial (`/tutorial/classes-styles`)

Learn how to dynamically control component styling:

- **Conditional Classes**: Use `class:active={isActive}` syntax
- **Dynamic Styles**: Bind inline styles reactively
- **CSS Variables**: Control CSS custom properties with Svelte
- **Computed Classes**: Generate class names based on state

### Motion Tutorial (`/tutorial/motion`)

Explore Svelte's built-in animation capabilities:

- **Transitions**: Smooth enter/exit animations (`in:`, `out:`, `transition:`)
- **Built-in Effects**: `fade`, `fly`, `slide`, `scale`, `blur`
- **Custom Transitions**: Create your own animation functions
- **Animation Parameters**: Control duration, delay, and easing
- **Deferred Transitions**: Coordinate animations across components

### Pokemon Master/Detail (`/tutorial/pokemon`)

Real-world application demonstrating:

- **Master Page**: List of 25 random Pokemon with grid layout
- **Detail Page**: Comprehensive Pokemon information (9+ data points)
- **Dynamic Routes**: SvelteKit's file-based routing with `[name]` parameters
- **API Integration**: Fetching from external RESTful API (PokeAPI)
- **Error Handling**: Graceful fallbacks for network issues or missing Pokemon
- **Loading States**: User feedback during data fetching
- **Data Visualization**: Animated progress bars for Pokemon base stats

---

## � Deployment

This app is deployed on **Vercel** with automatic deployments from the main branch.

**Live URL**: [https://dwdd-3770-hoyin.vercel.app/](https://dwdd-3770-hoyin.vercel.app/)

### Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/hoyin12440/DWDD3770)

The app uses [`@sveltejs/adapter-vercel`](my-skeleton-app/svelte.config.js) for optimized Vercel deployment with:
- ✅ Automatic builds on push
- ✅ Preview deployments for PRs
- ✅ Edge function support for authentication
- ✅ Optimized static assets

---

## 📚 Resources

### Official Documentation
- [Svelte 5 Documentation](https://svelte.dev/docs/svelte/overview)
- [SvelteKit Documentation](https://kit.svelte.dev/docs)
- [Skeleton UI Documentation](https://www.skeleton.dev/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Kinde Auth Documentation](https://kinde.com/docs/)
- [PokeAPI Documentation](https://pokeapi.co/docs/v2)

### Tutorials Used
- [Svelte 5 Tutorial](https://svelte.dev/tutorial/svelte/welcome-to-svelte)
- [SvelteKit Tutorial](https://learn.svelte.dev/)

---

## �📄 License

This project is set to `"private": true` in [package.json](my-skeleton-app/package.json) and is for educational purposes only.

---

## 👨‍💻 Author

**Hoyin Wong**  
DWDD 3770 - Web Development Course

---

**Happy coding! 🎉**

*Built with ❤️ using Svelte 5, SvelteKit, and modern web technologies*

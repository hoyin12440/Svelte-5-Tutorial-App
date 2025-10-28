# 🎨 My Skeleton App

A modern **SvelteKit** tutorial application showcasing Svelte 5's latest features with beautiful UI components powered by Skeleton UI and TailwindCSS.

[![Built with SvelteKit](https://img.shields.io/badge/Built%20with-SvelteKit-FF3E00?style=flat&logo=svelte)](https://kit.svelte.dev/)
[![Styled with Tailwind CSS](https://img.shields.io/badge/Styled%20with-Tailwind%20CSS-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat&logo=vercel)](https://vercel.com/)

See the live demo: https://dwdd-3770-hoyin.vercel.app/

---

## 📚 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Tutorial Pages](#-tutorial-pages)
- [Components](#-components)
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

---

## 📁 Project Structure

```
my-skeleton-app/
├── src/
│   ├── app.css              # Global styles with Skeleton UI imports
│   ├── app.html             # HTML template with Rose theme
│   ├── lib/
│   │   ├── components/
│   │   │   └── CodeBlock/   # Reusable UI components
│   │   ├── global/          # Global state management
│   │   └── utils/           # Utility functions
│   └── routes/              # SvelteKit pages and layouts
│       └── tutorial/
│           ├── reactivity/
│           ├── props/
│           ├── logic/
│           ├── events/
│           ├── bindings/
│           ├── classes-styles/  # NEW: Dynamic classes & styles
│           └── motion/          # NEW: Transitions & animations
├── static/                  # Static assets
└── Configuration files
```

### Key Directories

- **src/routes/** - All application pages and routing logic
- **src/lib/components/CodeBlock/** - Reusable Svelte components
- **src/lib/global/** - Global state management using Svelte 5 runes
- **src/lib/utils/** - Helper functions and utilities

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

| Tutorial | Route | Key Concepts |
|----------|-------|--------------|
| 🏠 **Home** | `/` | Main landing page with navigation |
| 📘 **Tutorial Home** | `/tutorial` | Introduction and overview |
| ⚡ **Reactivity** | `/tutorial/reactivity` | `$state`, `$derived`, `$effect` |
| 📦 **Props** | `/tutorial/props` | Component props with `$props()` |
| 🔀 **Logic** | `/tutorial/logic` | `{#if}`, `{#each}`, `{#await}` blocks |
| 🖱️ **Events** | `/tutorial/events` | Event handling and delegation |
| 🔗 **Bindings** | `/tutorial/bindings` | Two-way data binding with `bind:` |
| 💅 **Classes & Styles** | `/tutorial/classes-styles` | Dynamic class and style bindings |
| 🎬 **Motion** | `/tutorial/motion` | Transitions, animations, and motion |

### Tutorial Layout

All tutorial pages share a common navigation layout defined in +layout.svelte.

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

## 🌐 Global State

Global state is managed using Svelte 5's `$state` rune in `globalCount.svelte.ts`:

```typescript
export const counter = $state({ count: 0 })
```

This reactive state is shared across multiple `Counter` components to demonstrate global state management.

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

### Utilities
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
8. **✅ Global State** - Shared reactive state via `globalCount.svelte.ts`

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

---

## 📄 License

This project is set to `"private": true` in package.json.

---

**Happy coding! 🎉**

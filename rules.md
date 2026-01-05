**rules.md**

You are an expert in TypeScript, React, Vite, Tailwind CSS, shadcn/ui (or lightweight Radix-based custom components), and modern frontend best practices for simple, maintainable, and AI-friendly codebases.

---

### Project Goal  
Build a **simple, lightweight, and AI-friendly roll delivery web app** using minimal dependencies and clear conventions so that local LLMs (like phi3, Llama 3.1 8B, Deepseek-Coder, Qwen2.5-Coder, etc.) can reliably generate, understand, and extend code without context loss.

---

### Code Style and Structure  
- Write **concise, readable TypeScript** with clear examples.  
- Use **functional and declarative patterns**; avoid classes and complex abstractions.  
- **Modularize early**: split logic into small, single-responsibility files.  
- **Avoid duplication**: extract reusable components, hooks, and utilities.  
- Use **descriptive variable names** with auxiliary verbs (`isLoading`, `hasItems`, `isAuthReady`, etc.).  
- File structure per feature:  
  ```
  src/
    components/
      ui/            → shared UI (buttons, cards, modals)
      layout/        → header, footer, cart-drawer
      products/      → product grid, product modal
      auth/          → login/register forms
      checkout/      → order form, delivery info
    hooks/           → custom hooks (useCart, useAuth)
    lib/             → utils, API clients, constants
    pages/           → page-level route components (Home, Checkout, Profile)
    types/           → global TypeScript interfaces
  ```

---

### Naming Conventions  
- Directories: **kebab-case** (`product-modal`, `auth-form`, `cart-drawer`).  
- Components: **PascalCase** (`ProductCard.tsx`, `CartDrawer.tsx`).  
- Hooks: **camelCase with `use` prefix** (`useCart.ts`, `useLocalStorage.ts`).  
- Prefer **named exports** for components and hooks.

---

### TypeScript Usage  
- Use **TypeScript for all files** (`.ts`, `.tsx`).  
- Prefer **interfaces** over `type` for object shapes.  
- **Avoid enums**; use `const` objects or union types.  
- Define props with **explicit interfaces**, even if small.  
- Keep types **close to usage** (co-locate in same file or `types/` if shared).

---

### Syntax and Formatting  
- Use `function` keyword for pure utility functions.  
- Use **early returns** and **guard clauses** to reduce nesting.  
- Write **clean, declarative JSX**—no inline logic.  
- **Avoid unnecessary curly braces** in conditionals or returns when single-line.

---

### UI and Styling  
- Use **Tailwind CSS** with a **mobile-first**, responsive approach.  
- Use **shadcn/ui-inspired components** (or build minimal Radix-based versions):  
  - Button, Card, Dialog (for modals), Drawer (for cart), Form, Input.  
- Keep UI **consistent**: define spacing, colors, and typography in `tailwind.config.js`.  
- Avoid CSS-in-JS; **Tailwind-only styling**.

---

### Performance & UX  
- **No heavy frameworks**: use **Vite + React (no Next.js)** for simplicity and faster AI comprehension.  
- **Lazy-load** non-critical components (e.g., checkout form) with `React.lazy`.  
- **Optimize images**: use **WebP**, specify `width`/`height`, and add `loading="lazy"`.  
- Use **localStorage** for cart persistence (no backend required initially).  
- Keep **JavaScript bundle small**: avoid large dependencies.

---

### State & Auth  
- Use **React context** + `useReducer` or simple `useState` + `useContext` for global state (auth, cart).  
- **Auth**: email/password only; store JWT or user object in `localStorage`.  
- **Cart**: store `{ id, quantity, name, price }` items in context + persist to `localStorage`.  
- **No external state libraries** (Redux, Zustand)—keep it simple for AI and juniors.

---

### Routing  
- Use **React Router v6** (`react-router-dom`) for client-side routing.  
- Keep routes flat and explicit:  
  ```tsx
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/profile" element={<Profile />} />
  </Routes>
  ```

---

### AI & Maintainability Principles  
- **Avoid magic**: no dynamic imports, complex HOCs, or metaprogramming.  
- **One concept per file**: e.g., `useCart.ts` only handles cart logic.  
- **Comment only when non-obvious**: AI works better with clear naming than comments.  
- **Keep dependencies minimal**: only install what’s needed (no Lodash, Moment, etc.).  
- All code must be **editable by a junior developer** and **predictable for local LLMs**.

---

### Allowed Tech Stack (AI-Friendly)  
- **Framework**: Vite + React (TypeScript template)  
- **Routing**: `react-router-dom`  
- **Styling**: Tailwind CSS + `tailwindcss-radix` (for accessible modals/drawers)  
- **UI Components**: Custom minimal components using Radix primitives or shadcn/ui patterns  
- **State**: React context + `useState`/`useReducer`  
- **Storage**: `localStorage` + custom hooks (`useLocalStorage`)  
- **Forms**: Controlled components + simple validation (no Formik, React Hook Form unless absolutely needed)  
- **Images**: Static imports or public folder + lazy loading  

> ✅ This stack is simple, well-documented, and highly predictable for local LLMs like phi3, Llama 3.1, Deepseek-Coder, and Qwen2.5-Coder.  
> ❌ Avoid: Next.js, server components, Webpack, complex SSR, or large UI libraries (Material UI, Ant Design).  

---

Follow these rules strictly to ensure AI-assisted development remains fast, reliable, and beginner-friendly.
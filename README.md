# Onepage Tagline Editor

This is a Front-end Engineer test task for Onepage. It implements an interactive editor for the Tagline element using React, TypeScript, and MobX.

## Features

- **Preview Area**: Visualizes tags with customizable styles, sizes, and radius. Supports flex wrapping.
- **Tag Management**: Add, edit, and delete tags.
- **Customization**:
  - 4 Style Variants (Default, Outline, Soft, Ghost)
  - 5 Sizes (XS to XL)
  - 5 Radius Options (0 to 12px, plus Round)
  - Alignment Control (Left, Center, Right)
- **Persistence Simulation**: Logs state changes to the console as `POST` requests.

## Tech Stack

- **React** + **TypeScript** (Vite)
- **MobX** (State Management)
- **CSS Modules** (Styling)
- **Lucide React** (Icons)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Architecture Decisions

- **MobX Store**: A single `TaglineStore` manages the state for tags, settings, and the active view in the panel.
- **Component Structure**:
  - `TaglineElement`: Main container separating Preview and Settings Panel.
  - `Preview`: Renders the output based on current store settings.
  - `SettingsContainer`: Dynamically switches between Main, Create, Edit, and Styles views.
- **Styling**: Used CSS Modules to keep styles scoped and organized. CSS variables can be added for theming.

## Design Notes

- Icons provided by `lucide-react`.
- Colors and spacing are approximated from the Figma screenshots.
- "Persistence" is implemented as a console log in the `saveData` action of the store.


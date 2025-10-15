# XMBL Developer Tool

A modern, terminal-inspired development console for building decentralized applications with composition-based architecture.

## Features

- 🖥️ Terminal-style AI prompt interface
- 🧩 Drag-and-drop component selection
- ✅ Real-time build task tracking
- 👁️ Live preview of generated apps
- 🌐 P2P network integration ready

## Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Navigate to the project directory:
```bash
cd xmbl-UX
```

2. Install dependencies:
```bash
pnpm install
```

3. Start development server:
```bash
pnpm run dev
```

4. Open browser to `http://localhost:5173`

### Build for Production

```bash
pnpm run build
```

Output will be in `dist/` folder.

## Usage

1. Type a prompt in the terminal (e.g., "create an e-commerce marketplace")
2. Watch AI select components automatically
3. View build progress in real-time
4. See live preview when build completes

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)

## Project Structure

- `/src/components` - React components
- `/src/data` - Data files and constants
- `/src/App.jsx` - Main app component
- `/public` - Static assets

## Customization

### Adding New Components
Edit `src/data/components.js` and add to the array.

### Styling
Modify `tailwind.config.js` for theme changes.

### AI Logic
Update `Terminal.jsx` for prompt handling.

## License

MIT
# XMBL-UX

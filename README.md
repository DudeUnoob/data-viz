# Financial Data Visualization Portfolio

A production-ready, comprehensive data visualization portfolio showcasing advanced D3.js techniques with financial and economic data.

## Features

### 1. Live Market Dashboard
- Real-time stock price charts with candlestick and line visualizations
- Interactive controls for time range and stock selection
- Multi-chart synchronized views
- Performance metrics and indicators

### 2. Economic Story (Scrollytelling)
- Narrative-driven visualization exploring economic trends
- Scroll-triggered animations and transitions
- Contextual data insights with beautiful graphics

### 3. Portfolio Explorer
- Interactive tool to analyze investment portfolios
- Asset allocation visualizations (pie, treemap)
- Performance tracking over time
- Risk vs. return scatter plots

### 4. Visualization Gallery
- Showcase of diverse D3.js techniques:
  - Candlestick charts
  - Area charts with gradients
  - Animated bar charts
  - Force-directed graphs
  - Sankey diagrams
  - Heatmaps
  - And more!

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Visualization**: D3.js v7
- **Styling**: TailwindCSS
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Testing**: Vitest + React Testing Library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the application.

### Build

```bash
npm run build
```

### Test

```bash
npm test
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── charts/         # D3 chart components
│   ├── layout/         # Layout components
│   └── ui/             # Generic UI components
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Story.tsx
│   ├── Explorer.tsx
│   └── Gallery.tsx
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── data/               # Data files and generators
├── types/              # TypeScript type definitions
└── styles/             # Global styles
```

## Data Sources

This project uses:
- Simulated real-time data for demonstration purposes
- Historical economic data (public domain)
- Generated sample datasets for portfolio analysis

## Performance Optimizations

- Code splitting by route and library
- Lazy loading of heavy visualizations
- Memoization of expensive calculations
- Efficient D3 update patterns
- Optimized bundle size

## Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- Color-blind friendly palettes
- Semantic HTML structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Author

Built with D3.js, React, and TypeScript

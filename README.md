# WaveTone - Premium Headphones UI

A modern, responsive landing page for WaveTone, a fictional premium headphones brand. Built as a UI/UX showcase project focusing on smooth animations, clean design, and great user experience.

## About This Project

This project is a personal exploration of modern web design and front-end development. WaveTone doesn't exist as a real brand — it's a creative exercise to push my UI/UX skills, experiment with animations, and craft a polished, professional-grade interface from scratch.

As a full-stack developer, I wanted to focus purely on the visual and interactive aspects of web development, applying clean code principles and creating an engaging user experience without the complexity of a backend.

## Features

- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Section-based animations for an engaging scroll experience
- **Modern UI Components**: Hero section, product showcase, pricing tables, FAQ accordion, and more
- **CSS Modules**: Scoped styling for maintainable and conflict-free code
- **Type-Safe**: Built with TypeScript for reliability and better developer experience

## Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.17 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/yourusername/wave-tone-website.git
   cd wave-tone-website
```

2. **Install dependencies**
```bash
   npm install
```

3. **Run the development server**
```bash
   npm run dev
```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the result.

### Build for Production

To create an optimized production build:
```bash
npm run build
npm start
```

The production build will be optimized with automatic static optimization, code splitting, and image optimization.

## 📁 Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── UI/                # Reusable UI components
│   ├── common/            # Shared components (Button, Header, Footer)
│   └── sections/          # Page sections (Hero, About, Product, etc.)
├── lib/
│   └── assets/            # Images and videos
└── styles/                # Global styles and design tokens
    ├── variables.css      # CSS custom properties
    ├── components.css     # Component base styles
    └── grid.css           # Layout system
```

## 🎨 Design Philosophy

- **Minimalist & Modern**: Clean interfaces with purposeful whitespace
- **User-Centric**: Intuitive navigation
- **Performance-First**: Optimized assets and efficient rendering

## 🧑‍💻 Development Approach

This project follows clean code principles:
- **DRY (Don't Repeat Yourself)**: Reusable components and styles
- **Component-Based Architecture**: Modular and maintainable code
- **CSS Modules**: Scoped styling to prevent conflicts

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Run production server
- `npm run lint` - Run ESLint for code quality

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Note**: WaveTone is a fictional brand created solely for this UI/UX project. All product names, images, and descriptions are part of the creative exercise.
# 🌎 Nation Explorer

A beautiful, responsive web application that allows users to explore information about countries around the world. Built with React and featuring smooth animations, dark/light mode toggle, and comprehensive country data.

## ✨ Features

### 🔍 Search & Filter
- **Real-time Search**: Search for countries by name with instant results
- **Filter by Region**: Filter countries by continent (Africa, Americas, Asia, Europe, Oceania)
- **Show All**: Quickly reset filters to view all countries

### 🌍 Country Information
- **Comprehensive Data**: View detailed information about each country including:
  - Population
  - Region and Sub-region
  - Capital city
  - Top Level Domain
  - Currencies
  - Languages
  - Border Countries (clickable to navigate)
- **Flag Display**: High-quality country flags
- **Interactive Cards**: Hover effects and smooth animations

### 🎨 User Experience
- **Dark/Light Mode**: Toggle between dark and light themes for comfortable viewing
- **Responsive Design**: Fully responsive layout that works seamlessly on:
  - Mobile devices (320px and up)
  - Tablets (768px and up)
  - Desktops (1024px and up)
  - Large screens (1200px and up)
- **Smooth Animations**: CSS keyframe animations including:
  - Fade-in effects
  - Slide-in transitions
  - Scale animations
  - Hover effects

### 🎯 Navigation
- **Country Details**: Click on any country to view detailed information
- **Border Navigation**: Click on border countries to explore neighboring nations
- **Back Button**: Easy navigation back to the main country list

## 🛠️ Tech Stack

- **React** - Frontend framework
- **CSS3** - Styling with custom properties and keyframe animations
- **REST Countries API** - Country data source
- **Custom Hooks** - For state management and data fetching
- **Nunito Sans** - Google Fonts typography

## 📱 Responsive Breakpoints

- **Extra Small**: ≤ 320px (Small phones)
- **Mobile**: ≤ 480px (Standard phones)
- **Tablet**: 481px - 768px (Tablets and small laptops)
- **Desktop**: 769px - 1199px (Standard desktops)
- **Large Desktop**: ≥ 1200px (Large screens)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ovie-best/Nations-Explorer.git
cd nation-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📦 Available Scripts

### `npm start`
Runs the app in development mode. The page will reload when you make changes.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized for best performance.

## 🎨 CSS Animations

The application features 6 custom CSS keyframe animations:
- **fadeIn** - Smooth opacity transitions
- **slideInFromLeft** - Horizontal slide from left
- **slideInFromRight** - Horizontal slide from right
- **slideInFromTop** - Vertical slide from top
- **pulse** - Attention-grabbing scale effect
- **scaleIn** - Zoom-in entrance animation

## 🌙 Theme Support

Toggle between dark and light modes:
- **Dark Mode**: Deep blue background with white text
- **Light Mode**: Clean white background with dark text
- Theme preference persists during your session

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Ovie Best**
- GitHub: [@ovie-best](https://github.com/ovie-best)

## 🙏 Acknowledgments

- Country data provided by [REST Countries API](https://restcountries.com/)
- Icons from Font Awesome
- Fonts from Google Fonts

---

Made with ❤️ using React

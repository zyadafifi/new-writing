# SNA Writing Tool

A modern React application for guided reflection and writing practice. This tool helps users explore topics through structured reading, questioning, and writing exercises using the 5W1H framework.

## ✨ Features

- **25 Topic Categories**: Choose from diverse reflection topics including Personal Growth, Career Development, Relationships, Health & Wellness, and Finance
- **Article Reading**: Read comprehensive 300-word articles about selected topics
- **Guided Questions**: Answer structured questions using the 5W1H framework (Why, What, When, Where, Who, How)
- **Article Compilation**: Automatically compile answers into a coherent article
- **Grammar Feedback**: Receive writing feedback and corrections with scoring
- **Print/Save**: Export your compiled articles for future reference
- **Responsive Design**: Beautiful, mobile-first interface with TailwindCSS

## 🛠️ Tech Stack

- **React 19** with JavaScript (no TypeScript)
- **Vite** for fast development and building
- **React Router v7** for client-side navigation
- **TailwindCSS v4** for modern styling
- **PostCSS** and **Autoprefixer** for CSS processing

## 📁 Project Structure

```
SNA-Writing-Tool/
├── public/
│   └── data.json          # Articles data
├── src/
│   ├── components/
│   │   └── Layout.jsx     # Shared layout with navigation
│   ├── pages/
│   │   ├── Home.jsx       # Topic selection (25 topics)
│   │   ├── Article.jsx    # Article reading page
│   │   ├── Questions.jsx  # 5W1H question framework
│   │   └── Results.jsx    # Compiled article with feedback
│   ├── App.jsx            # Main app with routing
│   ├── main.jsx           # Application entry point
│   └── index.css          # TailwindCSS imports
├── tailwind.config.js     # TailwindCSS configuration
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd SNA-Writing-Tool
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📖 Usage

### 1. Select a Topic

- Browse 25 different reflection topics on the home page
- Each topic has a unique color scheme and illustration
- Click on any topic card to begin

### 2. Read the Article

- Read the comprehensive article about your selected topic
- Articles are approximately 300 words and provide context
- Click "Next - Answer Questions" when ready

### 3. Answer Questions

- Complete the 5W1H framework with 18 total questions:
  - **Why** (3 questions): Personal importance and motivation
  - **What** (3 questions): Learning and interests
  - **When** (3 questions): Timing and experience
  - **Where** (3 questions): Impact and context
  - **Who** (3 questions): People and influences
  - **How** (3 questions): Application and explanation
- Track your progress with the visual progress bar
- Answer as many or as few questions as you'd like

### 4. Review Results

- View your compiled article with automatic formatting
- See grammar feedback and writing score
- Toggle between original and corrected versions
- Print or save your article

## 🎨 Customization

### Adding New Topics

1. Edit `public/data.json` to add new articles
2. Update the topics array in `src/pages/Home.jsx`
3. Add corresponding article content in `src/pages/Article.jsx`

### Styling

The application uses TailwindCSS with a custom SNA color palette:

- Primary: `#63a29b` (sna-500)
- Dark: `#275151` (sna-800)
- Custom colors: sna-400, sna-600, sna-700

### Configuration

- **TailwindCSS**: Modify `tailwind.config.js` for theme customization
- **Vite**: Update `vite.config.js` for build configuration
- **Routing**: Add new routes in `src/App.jsx`

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- ESLint configuration for code consistency
- Prettier formatting (recommended)
- Clean, readable JavaScript code
- Component-based architecture

## 📦 Dependencies

### Core

- `react` - UI library
- `react-dom` - DOM rendering
- `react-router-dom` - Client-side routing

### Styling

- `tailwindcss` - Utility-first CSS framework
- `@tailwindcss/vite` - Vite plugin for TailwindCSS
- `autoprefixer` - CSS vendor prefixing

### Development

- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React support for Vite
- `eslint` - Code linting

## 🌟 Key Features

### User Experience

- **Intuitive Navigation**: Clear flow from topic selection to results
- **Progress Tracking**: Visual indicators for completion
- **Responsive Design**: Works on all device sizes
- **Accessibility**: Proper cursor states and keyboard navigation

### Writing Tools

- **Structured Reflection**: 5W1H framework for comprehensive thinking
- **Article Compilation**: Automatic formatting of responses
- **Grammar Feedback**: Writing improvement suggestions
- **Export Options**: Print and save functionality

### Technical Features

- **Modern React**: Hooks, functional components, and best practices
- **Fast Development**: Vite for instant hot reload
- **Optimized Build**: Production-ready bundle
- **Clean Architecture**: Separated concerns and reusable components

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.

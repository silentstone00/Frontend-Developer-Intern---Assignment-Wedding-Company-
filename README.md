# Interactive Quiz Application

A modern, animated quiz application built with React, TypeScript, and Framer Motion featuring smooth transitions, rolling counter animations, and a responsive design.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd quiz-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5174`

### Build for Production
```bash
npm run build
```

## 🛠 Tech Stack Used

### Core Technologies
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Framer Motion** - Advanced animation library for smooth transitions

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing and optimization
- **Custom CSS** - Hand-crafted styles for specific components

### Development Tools
- **ESLint** - Code linting and quality assurance
- **TypeScript Compiler** - Type checking and compilation
- **Vite Dev Server** - Hot module replacement and fast development

## ✨ Key Features Implemented

### 🎯 Core Quiz Functionality
- **4 Interactive Questions** - Multiple choice questions with single selection
- **Progress Tracking** - Visual progress bars showing completion status
- **Answer Validation** - Real-time answer selection and deselection
- **Score Calculation** - Automatic scoring based on correct answers

### 🎨 Advanced UI/UX
- **Responsive Design** - Fixed 1920x1080 layout optimized for desktop
- **Custom Progress Bars** - Segmented progress indicators with smooth transitions
- **Navigation Controls** - Previous/Next buttons with proper state management
- **Visual Feedback** - Hover effects and selection states

### 🎬 Animation Features
- **Rolling Counter Animation** - Smooth number counting effect on results page
- **Smart Animate Transitions** - Figma-inspired page transitions (1000ms, ease-out)
- **Framer Motion Integration** - GPU-accelerated animations for 60fps performance
- **Accessibility Support** - Respects `prefers-reduced-motion` settings

### 🎭 Results Page
- **Clean Design** - Frameless layout with #F4FDFF background
- **Animated Score Display** - Rolling counter with digit-by-digit animation
- **Custom Styling** - Precise typography and spacing matching design specs
- **Restart Functionality** - Smooth transition back to first question

### 🔧 Technical Implementation
- **TypeScript Interfaces** - Strongly typed components and props
- **State Management** - React hooks for quiz state and navigation
- **Error Handling** - Graceful fallbacks for missing assets
- **Performance Optimization** - Efficient re-renders and animation handling

## 📋 Assumptions Made

### Design Specifications
- **Fixed Viewport** - Designed for 1920x1080 resolution (desktop-first)
- **Font Loading** - Assumes Google Fonts (DM Serif Display, Inter, Manrope) are available
- **Asset Availability** - Cat paw GIF and Group SVG assets are in public folder

### User Interaction
- **Single Selection** - Users can only select one answer per question
- **Linear Navigation** - Users progress through questions sequentially
- **No Time Limits** - Quiz can be completed at user's own pace
- **Browser Support** - Modern browsers with ES6+ and CSS Grid support

### Animation Behavior
- **Reduced Motion** - Fallback animations for accessibility (150ms vs 1000ms)
- **Performance** - Assumes hardware acceleration is available
- **Smart Animate** - Simplified implementation of Figma's Smart Animate concept

### Data Structure
- **Static Questions** - Questions are hardcoded (not fetched from API)
- **Client-Side Only** - No backend integration or data persistence
- **Score Calculation** - Simple percentage-based scoring system

## ⏱ Time Spent on Assignment

### Development Breakdown
- **Initial Setup & Structure** - 2 hours
  - Project scaffolding with Vite + React + TypeScript
  - Basic component architecture and routing logic
  - Question data structure and state management

- **Core Quiz Logic** - 3 hours
  - Question navigation and answer selection
  - Progress tracking and score calculation
  - Form validation and state persistence

- **UI/UX Implementation** - 4 hours
  - Custom CSS styling and Tailwind integration
  - Progress bar design and segmented indicators
  - Button states and hover effects
  - Responsive layout adjustments

- **Animation Development** - 5 hours
  - Framer Motion integration and setup
  - Rolling counter animation with digit transitions
  - Smart Animate transition system
  - Performance optimization and accessibility

- **Results Page & Styling** - 2 hours
  - Frameless results page design
  - Typography and spacing precision
  - Custom button styling and gradients
  - Final polish and refinements

- **Testing & Debugging** - 2 hours
  - Cross-browser compatibility testing
  - Animation performance optimization
  - Edge case handling and error states
  - Code cleanup and documentation

**Total Time: ~18 hours**

## 🎯 Future Enhancements

- **Question Randomization** - Shuffle questions for each quiz attempt
- **Timer Functionality** - Add optional time limits per question
- **Score History** - Track and display previous quiz attempts
- **Question Categories** - Support for different quiz topics
- **Mobile Responsiveness** - Adapt layout for mobile devices
- **Backend Integration** - API for dynamic question loading
- **User Profiles** - Save progress and achievements
- **Sound Effects** - Audio feedback for interactions

## 📝 Notes

This project demonstrates modern React development practices with a focus on smooth animations, TypeScript safety, and user experience. The implementation balances performance with visual appeal while maintaining accessibility standards.

The Smart Animate transition system is a simplified recreation of Figma's Smart Animate feature, showcasing how design tools concepts can be translated into production code using Framer Motion's powerful animation primitives.
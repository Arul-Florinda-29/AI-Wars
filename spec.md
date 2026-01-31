# Multi Page Accessibility Web App

## Overview
A multi-page web application designed to improve accessibility and reading skills through interactive tools and activities. The app features a clean, accessible design with customizable themes and engaging visuals.

## Pages and Navigation

### Home Page
- Hero banner with welcome message and app overview
- Introduction text explaining the app's educational purpose
- Feature overview highlighting Reading Tool, Games, and Accessibility options
- Navigation buttons linking to all other pages
- Visually engaging layout with graphics

### Reading Tool Page
- **Text-to-Speech Feature**: Text input area where users can type text and click "Read Aloud" button to have it spoken using browser Web Speech API
- **Speech-to-Text Feature**: "Start Recording" button that allows users to speak into their microphone and see live transcription of their words on screen
- Visual icons for both text-to-speech and speech-to-text features
- Clear, accessible controls with large readable text display areas

### Accessibility Page
- Collection of interactive mini-games focused on reading skills improvement:
  - **Word Matching Game**: Match words with their definitions or synonyms
  - **Sentence Builder**: Drag and drop words to construct proper sentences
  - **Reading Speed Challenge**: Timed reading exercises to improve reading speed
- Colorful, engaging graphics and hero images
- Progress feedback for completed activities
- Accessible game interfaces with keyboard navigation

### About Page
- App description and mission statement explaining educational intent
- Background information about accessibility and reading improvement
- **Terms and Conditions section** with collapsible panel
- **Privacy Information section** with collapsible panel
- Contact or support information

## Design and Theming

### Default Theme
- Navy blue background with white text for high contrast and readability
- Clean, accessible typography with large readable fonts

### Theme Customization
- Dropdown theme selector in navigation with live color switching
- Multiple theme options available:
  - Navy (default)
  - Forest green
  - Sunset orange/red
  - Lavender purple
  - Ocean blue
- User theme preference saved locally in browser
- Maintains text contrast for accessibility across all themes

### Visual Design
- Rich graphics and engaging visuals throughout all pages using provided assets
- Consistent visual language across pages
- Accessible color combinations with smooth transitions
- Responsive design for different screen sizes

## Layout and Navigation

### Navigation Layout
- Clear navigation bar with links to all pages (Home, Reading Tool, Accessibility, About)
- Theme selector dropdown integrated into navigation
- Footer with copyright information
- Consistent layout structure across all pages

## Technical Requirements

### Frontend Features
- Multi-page navigation with React routing
- Browser-based text-to-speech using Web Speech API
- Browser-based speech-to-text with live transcription using Web Speech API
- Local storage for user theme preferences
- Interactive mini-games with JavaScript
- Collapsible panels for Terms and Privacy sections
- Responsive design with keyboard navigation support

### Data Storage
No backend data storage required - all functionality runs in the browser with local storage for user preferences only.

## Accessibility Features
- High contrast color schemes across all themes
- Large, readable fonts throughout the application
- Keyboard navigation support for all interactive elements
- Screen reader compatible interface
- Clear visual hierarchy and accessible form controls
- Live transcription feedback for speech-to-text feature

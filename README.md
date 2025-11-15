# PjM Assistant - Prototype

A dark mode wireframe AI chatbot prototype for a project management assistant app.

## Setup

This is a simple static website that can be run locally or deployed to GitHub Pages.

### Local Development

1. Open `index.html` in a web browser, or
2. Use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server)
   npx http-server
   ```

Then navigate to `http://localhost:8000`

### GitHub Pages Deployment

1. Push this repository to GitHub
2. Go to Settings → Pages
3. Select the branch and folder (usually `main` and `/root`)
4. The site will be available at `https://[username].github.io/PjM-assistant/`

## Structure

- `index.html` - Main HTML structure
- `styles/main.css` - Dark mode wireframe design system
- `scripts/app.js` - Application logic and state management
- `scripts/chat.js` - Chat interface (to be implemented)
- `scripts/workflows.js` - Workflow implementations (to be implemented)

## Features

- Dark mode wireframe design
- Responsive layout with sidebars and navigation
- Interactive chat interface (in progress)
- Two main workflows:
  1. Status Update Email creation
  2. Timeline Artifact creation


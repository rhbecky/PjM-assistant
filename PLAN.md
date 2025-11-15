# Project Management Assistant - Prototype Plan

## Overview
A dark mode wireframe AI chatbot prototype demonstrating two workflows for a project management assistant app.

## Architecture

### Technology Stack
- **HTML/CSS/JavaScript** (vanilla) - Simple, GitHub Pages compatible
- **Single Page Application** with state management
- **No build tools required** - can be served directly

### File Structure
```
/
├── index.html          # Main entry point
├── styles/
│   └── main.css        # Dark mode wireframe design system
├── scripts/
│   ├── app.js          # Main application logic & state
│   ├── chat.js         # Chat interface & message handling
│   └── workflows.js    # Workflow 1 & 2 implementations
└── README.md           # Setup instructions
```

## Design System

### Colors
- **Background**: Black (#000000 or #0a0a0a)
- **Text**: White (#FFFFFF)
- **Links**: Pale Blue (#6BB6FF or similar)
- **Cards**: Dark gray (#1a1a1a or #2a2a2a)
- **Borders**: Light gray (#333333)
- **Accent Colors**: 
  - Positive/Status: Green (#00FF88)
  - Negative/Warning: Red (#FF4444)
  - Charts: Various bright colors as needed

### Typography
- Minimalist, high contrast
- Sans-serif font stack
- Clear hierarchy

### Components
- Chat bubbles (user/assistant)
- Clickable cards
- Buttons
- Input fields
- Status indicators
- Progress indicators

## Workflow 1: Status Update Email

### Steps
1. **Homepage** → Select existing project
2. **Project Dashboard** → View project details, choose "Create Status Update"
3. **Step 1**: Project context confirmation
4. **Step 2**: Stakeholder selection
5. **Step 3**: Time period selection
6. **Step 4**: Key achievements input
7. **Step 5**: Blockers/risks input
8. **Step 6**: Review & generate email

### State Management
- Current workflow (1 or 2)
- Current step within workflow
- Selected project
- User inputs collected through steps

## Workflow 2: Timeline Artifact

### Steps
1. **Homepage** → Choose "Create Artifact" (independent of project)
2. **Artifact Landing Page** → Choose "Create Timeline"
3. **Step 1**: Template selection
4. **Step 2**: Timeline parameters
5. **Step 3**: Milestone definition
6. **Step 4**: Review & generate timeline

### State Management
- Current workflow
- Current step
- Selected template
- Timeline data

## Chat Interface Features

### Message Types
- **User messages**: Right-aligned, user styling
- **Assistant messages**: Left-aligned, assistant styling
- **Cards**: Interactive cards with clickable elements
- **Buttons**: Action buttons within messages
- **Input prompts**: Forms or input fields within chat

### Interaction Model
- Click on card elements → sends text to chat, advances workflow
- Type in input box → sends message, advances workflow
- Both interactions move to next step in current workflow

## Implementation Approach

### Phase 1: Foundation
1. Set up HTML structure
2. Create dark mode design system (CSS)
3. Build basic chat interface
4. Implement state management

### Phase 2: Workflow 1
1. Homepage with project selection
2. Project dashboard
3. 6-step status update email flow
4. Mock email generation

### Phase 3: Workflow 2
1. Artifact landing page
2. Timeline creation flow
3. 4-step timeline process
4. Mock timeline visualization

### Phase 4: Polish
1. Smooth transitions
2. Loading states
3. Error handling (minimal for demo)
4. Responsive design

## State Structure

```javascript
{
  currentWorkflow: null | 1 | 2,
  currentStep: 0,
  workflow1: {
    selectedProject: null,
    stakeholders: [],
    timePeriod: null,
    achievements: [],
    blockers: []
  },
  workflow2: {
    selectedTemplate: null,
    parameters: {},
    milestones: []
  }
}
```

## Next Steps
1. Review and refine this plan
2. Start with Phase 1 (Foundation)
3. Implement workflows incrementally
4. Test interactions and flow


// Main application state and initialization
const app = {
    state: {
        currentPage: 'homepage',
        currentWorkflow: null,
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
    },
    
    init: function() {
        // Initialize chat
        chat.init();
        
        // Show homepage
        this.showHomepage();
        
        // Initialize message input handler
        const messageInput = document.getElementById('messageInput');
        const sendButton = document.getElementById('sendButton');
        
        // Auto-resize textarea
        messageInput.addEventListener('input', () => {
            this.autoResizeTextarea(messageInput);
            this.updateSendButtonState(messageInput, sendButton);
        });
        
        // Handle Enter key
        messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleMessageSend();
            }
        });
        
        // Handle send button click
        sendButton.addEventListener('click', () => {
            this.handleMessageSend();
        });
        
        // Handle logo click to return to homepage
        const homeLogo = document.getElementById('homeLogo');
        if (homeLogo) {
            homeLogo.addEventListener('click', () => {
                this.showHomepage();
            });
        }
        
        // Handle home nav link click to return to homepage
        const homeNavLink = document.getElementById('homeNavLink');
        if (homeNavLink) {
            homeNavLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showHomepage();
            });
        }
        
        // Handle Artifacts nav link click to go to artifact landing page
        const navLinks = document.querySelectorAll('.nav-center .nav-link');
        navLinks.forEach(link => {
            if (link.textContent.trim() === 'Artifacts') {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showArtifactLandingPage();
                });
            }
        });
        
        // Handle plus nav link click to toggle create menu
        const plusNavLink = document.getElementById('plusNavLink');
        const createMenu = document.getElementById('createMenu');
        if (plusNavLink && createMenu) {
            plusNavLink.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                createMenu.classList.toggle('show');
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!createMenu.contains(e.target) && !plusNavLink.contains(e.target)) {
                    createMenu.classList.remove('show');
                }
            });
            
            // Handle menu item clicks
            const menuItems = createMenu.querySelectorAll('.create-menu-item');
            menuItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const action = item.getAttribute('data-action');
                    createMenu.classList.remove('show');
                    // Handle the action (can be extended later)
                    if (action === 'Create Artifact') {
                        this.showArtifactLandingPage();
                    }
                    // Add other actions as needed
                });
            });
        }
        
        // Focus input on load
        messageInput.focus();
    },
    
    showHomepage: function() {
        this.state.currentPage = 'homepage';
        homepage.render();
    },
    
    handleCardClick: function(action) {
        // Add user message without clearing current content
        chat.addUserMessage(action);
        
        // If "Let's do it" on step 3, update recommendations to accepted state
        if (action === "Let's do it" && (this.state.currentStep === 3 || workflow.currentStep === 3)) {
            const approveButtons = document.querySelectorAll('.recommendation-action.approve');
            approveButtons.forEach(button => {
                button.classList.add('accepted');
            });
        }
        
        // Handle navigation based on action after 1.4 seconds
        setTimeout(() => {
            if (action === 'Awesome project') {
                // Navigate to project page
                this.showProjectPage('Awesome project');
            } else if (action === 'Create new artifact') {
                // Navigate to artifact landing page
                this.showArtifactLandingPage();
            } else if (action === 'View all artifacts and agents for this project template') {
                // Navigate to artifacts and agents page
                this.showArtifactsAgentsPage('Awesome project');
            } else if (action === '+ status update email' || action === 'status update email' || action === 'Status update email') {
                // Navigate to artifact builder page
                this.showArtifactBuilder('Status update email');
            } else if (action === 'Timeline' || action === 'Timeline / milestones') {
                // Navigate to timeline template selection
                this.showTimelineTemplateSelection();
            } else if (action === 'Migration timeline') {
                // Navigate to visual artifact builder workflow step 1
                this.showVisualWorkflow(1, 'Migration timeline');
            } else if (action === 'Accept sources and continue') {
                // Navigate to visual workflow step 2
                this.showVisualWorkflow(2, 'Migration timeline');
            } else if (action === 'Accept changes' && this.state.currentPage === 'visual-workflow') {
                // Only handle if on substep 3 (revised version)
                if (visualWorkflow.draftSubstep === 3) {
                    // User message already added at start of handleCardClick, just navigate to step 4
                    setTimeout(() => {
                        this.showVisualWorkflow(4, 'Migration timeline');
                    }, 1400);
                }
                // On substep 1, "Accept changes" is disabled, so do nothing
                return; // Don't continue with normal navigation
            } else if (action === 'Project stakeholders') {
                // Navigate to workflow step 1 (Sources)
                this.showWorkflow(1, 'Project stakeholders');
            } else if (action === 'Draft and schedule the next stakeholder status update email with the latest from Slack, Jira, and Gemini meeting notes.') {
                // Navigate to workflow step 1 (Sources) with Project stakeholders template
                this.showWorkflow(1, 'Project stakeholders');
            } else if (action === 'Select and sync all') {
                // Sync all sources first
                const chatContainer = document.getElementById('chatContainer');
                const workflowSection = chatContainer.querySelector('.workflow-page');
                if (workflowSection) {
                    workflow.syncAllSources(workflowSection);
                }
                // Show validated state after syncing
                setTimeout(() => {
                    workflow.renderValidatedState('Project stakeholders');
                }, 500);
            } else if (action === 'Go for it') {
                // Sync all sources first
                const chatContainer = document.getElementById('chatContainer');
                const workflowSection = chatContainer.querySelector('.workflow-page');
                if (workflowSection) {
                    workflow.syncAllSources(workflowSection);
                }
                // Show validated state after syncing and approving
                setTimeout(() => {
                    workflow.renderValidatedState('Project stakeholders');
                }, 500);
            } else if (action === 'Accept selections') {
                // Navigate to next step based on current step
                if (this.state.currentWorkflow === 'status-update-email') {
                    const currentStep = this.state.currentStep || workflow.currentStep || 1;
                    if (currentStep === 2) {
                        // Navigate to step 3 (Audience)
                        this.showWorkflow(3, 'Project stakeholders');
                    } else if (currentStep === 1) {
                        // Navigate to step 2 (Visuals)
                        this.showWorkflow(2, 'Project stakeholders');
                    } else if (currentStep === 3) {
                        // Navigate to step 4 (Voice) - placeholder for now
                        this.showWorkflow(4, 'Project stakeholders');
                    }
                } else {
                    // Default: navigate to step 2 (Visuals)
                    this.showWorkflow(2, 'Project stakeholders');
                }
            } else if (action === "Let's do it") {
                // Navigate to next step from step 3
                if (this.state.currentWorkflow === 'status-update-email') {
                    const currentStep = this.state.currentStep || workflow.currentStep || 3;
                    if (currentStep === 3) {
                        // Navigate to step 4 (Voice)
                        this.showWorkflow(4, 'Project stakeholders');
                    }
                }
            } else if (action === 'Accept voice') {
                // Navigate to next step from step 4
                if (this.state.currentWorkflow === 'status-update-email') {
                    const currentStep = this.state.currentStep || workflow.currentStep || 4;
                    if (currentStep === 4) {
                        // Navigate to step 5 (Draft)
                        this.showWorkflow(5, 'Project stakeholders');
                    }
                }
            } else if (action === 'Accept changes') {
                // Navigate to next step from step 5
                if (this.state.currentWorkflow === 'status-update-email') {
                    const currentStep = this.state.currentStep || workflow.currentStep || 5;
                    if (currentStep === 5) {
                        // Navigate to step 6 (Send)
                        this.showWorkflow(6, 'Project stakeholders');
                    }
                }
            } else if (action === 'Skip to draft') {
                // Navigate to step 5 (Draft) from any earlier step
                if (this.state.currentWorkflow === 'status-update-email') {
                    this.showWorkflow(5, 'Project stakeholders');
                }
            } else if (action === "Let's go") {
                // Navigate back to homepage from step 6 or visual workflow step 4
                // User message already added at start of handleCardClick
                if (this.state.currentPage === 'visual-workflow') {
                    // Wait 1.4s, then show homepage
                    setTimeout(() => {
                        this.showHomepage();
                    }, 1400);
                } else {
                    // Navigate back to homepage from step 6
                    this.showHomepage();
                }
            } else if (action === 'Update template') {
                // Show user chat bubble, then bot message with "Let's go" button
                // User message already added at start of handleCardClick
                setTimeout(() => {
                    const messageDiv = chat.addAssistantMessage("Thanks for trying out this demo! I'll take you back to the home page now.");
                    // Add class for specific styling
                    if (messageDiv) {
                        messageDiv.classList.add('demo-thanks-message');
                    }
                    
                    // Add "Let's go" button
                    setTimeout(() => {
                        const chatContainer = document.getElementById('chatContainer');
                        const buttonContainer = document.createElement('div');
                        buttonContainer.className = 'assistant-suggestion-workflow lets-go-button-container';
                        buttonContainer.style.marginTop = '0';
                        buttonContainer.innerHTML = `
                            <button class="suggestion-button-workflow" data-action="Let's go">
                                <span class="suggestion-button-text">Let's go</span>
                            </button>
                        `;
                        chatContainer.appendChild(buttonContainer);
                        
                        // Scroll to show the button
                        setTimeout(() => {
                            buttonContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
                        }, 50);
                        
                        // Add click handler for "Let's go" button
                        const letsGoButton = buttonContainer.querySelector('.suggestion-button-workflow');
                        if (letsGoButton) {
                            letsGoButton.addEventListener('click', () => {
                                const action = letsGoButton.getAttribute('data-action');
                                if (action) {
                                    app.handleCardClick(action);
                                }
                            });
                        }
                    }, 100);
                }, 1400);
                return; // Don't continue with normal navigation
            }
        }, 1400);
    },
    
    autoResizeTextarea: function(textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    },
    
    updateSendButtonState: function(messageInput, sendButton) {
        if (messageInput.value.trim()) {
            sendButton.classList.add('has-text');
        } else {
            sendButton.classList.remove('has-text');
        }
    },
    
    handleMessageSend: function() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (message) {
            // Add user message (don't clear homepage if it's showing)
            chat.addUserMessage(message);
            
            // Clear input
            messageInput.value = '';
            this.autoResizeTextarea(messageInput);
            this.updateSendButtonState(messageInput, document.getElementById('sendButton'));
            
            // Check if this is the timeline revision message
            if (message.includes('Can you add phase labels') && this.state.currentPage === 'visual-workflow') {
                // Wait 1.4s, then clear canvas and user bubble, then show loading screen (substep 2)
                setTimeout(() => {
                    // Clear the chat container to remove canvas and user message
                    const chatContainer = document.getElementById('chatContainer');
                    chatContainer.innerHTML = '';
                    
                    // Now render the loading screen (substep 2) - this will show header, bot message, and spinner
                    visualWorkflow.draftSubstep = 2;
                    visualWorkflow.render(3, 'Migration timeline');
                }, 1400);
                return;
            }
            
            // Handle navigation based on message after 1.4 seconds
            setTimeout(() => {
                if (message === 'Awesome project') {
                    // Navigate to project page
                    this.showProjectPage('Awesome project');
                } else if (message === 'Create new artifact') {
                    // Navigate to artifact landing page
                    this.showArtifactLandingPage();
                } else if (message === 'View all artifacts and agents for this project template') {
                    // Navigate to artifacts and agents page
                    this.showArtifactsAgentsPage('Awesome project');
                } else if (message === '+ status update email' || message === 'status update email' || message === 'Status update email') {
                    // Navigate to artifact builder page
                    this.showArtifactBuilder('Status update email');
                } else if (message === 'Project stakeholders') {
                    // Navigate to workflow step 1 (Sources)
                    this.showWorkflow(1, 'Project stakeholders');
                } else if (message === 'Draft and schedule the next stakeholder status update email with the latest from Slack, Jira, and Gemini meeting notes.') {
                    // Navigate to workflow step 1 (Sources) with Project stakeholders template
                    this.showWorkflow(1, 'Project stakeholders');
                } else if (message === 'Select and sync all') {
                    // Show validated state after syncing
                    workflow.renderValidatedState('Project stakeholders');
                } else if (message === 'Go for it') {
                    // Show validated state after syncing and approving
                    workflow.renderValidatedState('Project stakeholders');
                }
            }, 1400);
        }
    },
    
    showProjectPage: function(projectName) {
        this.state.currentPage = 'project';
        projectPage.render(projectName);
    },
    
    showArtifactsAgentsPage: function(projectName) {
        this.state.currentPage = 'artifacts-agents';
        artifactsAgentsPage.render(projectName);
    },
    
    showArtifactLandingPage: function() {
        this.state.currentPage = 'artifact-landing';
        artifactLandingPage.render();
    },
    
    showTimelineTemplateSelection: function() {
        this.state.currentPage = 'timeline-template-selection';
        artifactBuilder.render('Timeline');
    },
    
    showArtifactBuilder: function(artifactType) {
        this.state.currentPage = 'artifact-builder';
        artifactBuilder.render(artifactType);
    },
    
    showWorkflow: function(stepNumber, templateName) {
        this.state.currentPage = 'workflow';
        this.state.currentWorkflow = 'status-update-email';
        this.state.currentStep = stepNumber;
        workflow.render(stepNumber, templateName);
    },
    
    showVisualWorkflow: function(stepNumber, templateName) {
        this.state.currentPage = 'visual-workflow';
        this.state.currentWorkflow = 'visual-artifact';
        this.state.currentStep = stepNumber;
        visualWorkflow.render(stepNumber, templateName);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});


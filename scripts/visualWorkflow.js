// Visual Artifact Builder Workflow
const visualWorkflow = {
    currentStep: 1,
    totalSteps: 4,
    steps: ['Sources', 'Data', 'Draft', 'Export'],
    sourceAdded: false, // Track if source has been added in step 1
    draftSubstep: 1, // Track draft substep: 1 = first version, 2 = loading, 3 = revised version
    
    render: function(stepNumber = 1, templateName = 'Migration timeline', revised = false) {
        // Reset sourceAdded if navigating to step 1 from a different step
        if (stepNumber === 1 && this.currentStep !== 1) {
            this.sourceAdded = false;
        }
        
        // Reset draft substep if navigating to step 3 from a different step
        if (stepNumber === 3 && this.currentStep !== 3) {
            this.draftSubstep = 1;
        }
        
        this.currentStep = stepNumber;
        this.revised = revised || false;
        
        // If revised is true, we're on substep 3
        if (revised && stepNumber === 3) {
            this.draftSubstep = 3;
        }
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create workflow page content
        const workflowSection = document.createElement('div');
        workflowSection.className = 'workflow-page';
        
        workflowSection.innerHTML = `
            <div class="workflow-sticky-header">
                <div class="workflow-header-left">
                    <h1 class="workflow-title">Visual artifact builder</h1>
                    <p class="workflow-subtitle">${this.escapeHtml(templateName)} <span class="workflow-pill workflow-pill-gray">Custom</span></p>
                </div>
                <div class="workflow-header-right">
                    ${this.renderProgressBar()}
                </div>
            </div>
            
            ${this.renderStepContent(stepNumber)}
        `;
        
        chatContainer.appendChild(workflowSection);
        
        // Add event listeners
        this.attachEventListeners(workflowSection);
        
        // Update app state
        app.state.currentStep = stepNumber;
        
        // For step 2, disable input and auto-navigate after 10 seconds
        if (stepNumber === 2) {
            this.disableInputBar();
            setTimeout(() => {
                this.enableInputBar();
                app.showVisualWorkflow(3, templateName);
            }, 10000);
        }
        
        // For step 3, substep 1: auto-populate input box
        if (stepNumber === 3 && this.draftSubstep === 1) {
            setTimeout(() => {
                const messageInput = document.getElementById('messageInput');
                const message = 'Can you add phase labels on the left? "Pilot" for salad and cookie, "Sunset" for the rest. Also, please display the pilot initiatives in pastel pink and the rest in yellow. And those dates look good to me for now.';
                messageInput.value = message;
                app.autoResizeTextarea(messageInput);
                app.updateSendButtonState(messageInput, document.getElementById('sendButton'));
            }, 100);
        }
        
        // For step 3, substep 2: auto-transition to substep 3 after 6 seconds
        if (stepNumber === 3 && this.draftSubstep === 2) {
            setTimeout(() => {
                this.draftSubstep = 3;
                this.render(3, templateName, true);
            }, 6000);
        }
        
        // Scroll to top
        setTimeout(() => {
            chatContainer.scrollTop = 0;
        }, 100);
    },
    
    renderProgressBar: function() {
        let progressHTML = '<div class="workflow-progress">';
        progressHTML += '<div class="progress-steps">';
        
        this.steps.forEach((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === this.currentStep;
            const isCompleted = stepNumber < this.currentStep;
            
            progressHTML += `
                <div class="progress-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" data-step="${stepNumber}">
                    ${index > 0 ? '<div class="step-connector"></div>' : ''}
                    <div class="step-dot"></div>
                    <span class="step-label">${this.escapeHtml(step)}</span>
                </div>
            `;
        });
        
        progressHTML += '</div>';
        
        // Show "Almost there!" on step 4
        if (this.currentStep === 4) {
            progressHTML += '<div class="skip-link almost-there">Almost there!</div>';
        }
        
        progressHTML += '</div>';
        
        return progressHTML;
    },
    
    renderStepContent: function(stepNumber) {
        switch(stepNumber) {
            case 1:
                return this.renderSourcesStep();
            case 2:
                return this.renderDataStep();
            case 3:
                return this.renderDraftStep();
            case 4:
                return this.renderExportStep();
            default:
                return this.renderSourcesStep();
        }
    },
    
    renderSourcesStep: function() {
        // Stage A: Only "Add new" card
        // Stage C: Show uploaded source, "Add new" card, and "Accept sources and continue"
        const sourcesHTML = this.sourceAdded ? `
            <div class="sources-grid sources-grid-centered">
                <div class="source-box source-uploaded">
                    <div class="source-content">
                        <span class="source-eyebrow">GOOGLE DRIVE</span>
                        <h3 class="source-name">Cool Project Scope Doc</h3>
                    </div>
                </div>
                
                <div class="source-box add-source-box clickable-add-source" data-action="add-source">
                    <div class="add-source-content">
                        <span class="add-source-text">Add new</span>
                        <svg class="add-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </div>
                </div>
            </div>
            <div class="accept-sources-section">
                <a href="#" class="accept-sources-link" data-action="Accept sources and continue">Accept sources and continue</a>
            </div>
        ` : `
            <div class="sources-grid sources-grid-centered">
                <div class="source-box add-source-box clickable-add-source" data-action="add-source">
                    <div class="add-source-content">
                        <span class="add-source-text">Add new</span>
                        <svg class="add-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                    </div>
                </div>
            </div>
        `;
        
        return `
            <div class="workflow-content">
                <div class="workflow-main">
                    <div class="step-section">
                        <h2 class="section-title">Sources</h2>
                        ${sourcesHTML}
                    </div>
                </div>
                
                <div class="workflow-sidebar-right">
                    <h3 class="workflow-panel-title">Recommendations</h3>
                    <div class="recommendations-panel">
                        <div class="recommendation-item">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon" width="24" height="24" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <span class="recommendation-text">Upload or link any document, image, or Jira ticket, and I'll scan it for all required fields: Title, milestones, dates, and Jira references.</span>
                            </div>
                        </div>
                        
                        <div class="recommendation-item">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon" width="24" height="24" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <span class="recommendation-text">I'll create an editable draft on a canvas that you can review and adjust before exporting.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderAddSourceModal: function() {
        const modal = document.createElement('div');
        modal.className = 'add-source-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close-button" aria-label="Close modal">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="upload-section">
                    <svg class="upload-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="17 8 12 3 7 8"></polyline>
                        <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                    <h3 class="upload-title">Upload sources</h3>
                    <p class="upload-hint">Drag & drop or <span class="choose-file-link-disabled">choose file</span> to upload.</p>
                    <p class="supported-types">Supported file types: PDF, .txt, Markdown, Audio (e.g. mp3)</p>
                </div>
                
                <div class="source-options">
                    <div class="source-option-card">
                        <div class="source-option-header">
                            <svg class="source-option-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <text x="12" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">G</text>
                            </svg>
                            <span class="source-option-title">Google Workspace</span>
                        </div>
                        <button class="source-option-button" data-action="google-drive">
                            <svg class="button-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                            </svg>
                            Google Drive
                        </button>
                    </div>
                    
                    <div class="source-option-card">
                        <div class="source-option-header">
                            <svg class="source-option-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                            </svg>
                            <span class="source-option-title">Link</span>
                        </div>
                        <div class="source-option-buttons">
                            <button class="source-option-button" data-action="website">
                                <svg class="button-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="2" y1="12" x2="22" y2="12"></line>
                                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                                </svg>
                                Website
                            </button>
                            <button class="source-option-button" data-action="youtube">
                                <svg class="button-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                                </svg>
                                YouTube
                            </button>
                        </div>
                    </div>
                    
                    <div class="source-option-card">
                        <div class="source-option-header">
                            <svg class="source-option-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                            </svg>
                            <span class="source-option-title">Paste text</span>
                        </div>
                        <button class="source-option-button" data-action="copied-text">
                            <svg class="button-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <path d="M14 2v6h6"></path>
                                <path d="M16 13H8"></path>
                                <path d="M16 17H8"></path>
                                <path d="M10 9H8"></path>
                            </svg>
                            Copied text
                        </button>
                    </div>
                </div>
                
                <div class="source-limit">
                    <span class="source-limit-label">Source limit</span>
                    <div class="source-limit-bar">
                        <div class="source-limit-fill" style="width: 0%"></div>
                    </div>
                    <span class="source-limit-text">0/100</span>
                </div>
            </div>
        `;
        
        // Add event listeners to all buttons (except choose-file-link which is disabled)
        const buttons = modal.querySelectorAll('.source-option-button');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // Close modal and update to stage C (show uploaded source)
                this.closeModal();
                this.sourceAdded = true;
                // Re-render step 1 to show the uploaded source
                this.render(1, 'Migration timeline');
            });
        });
        
        // Add close button handler (returns to stage A)
        const closeButton = modal.querySelector('.modal-close-button');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                // Close modal and return to stage A (reset sourceAdded)
                this.closeModal();
                this.sourceAdded = false;
                // Re-render step 1 to show only "Add new" card
                this.render(1, 'Migration timeline');
            });
        }
        
        // Close modal when clicking overlay (returns to stage A)
        const overlay = modal.querySelector('.modal-overlay');
        overlay.addEventListener('click', () => {
            this.closeModal();
            this.sourceAdded = false;
            // Re-render step 1 to show only "Add new" card
            this.render(1, 'Migration timeline');
        });
        
        return modal;
    },
    
    showModal: function() {
        const modal = this.renderAddSourceModal();
        document.body.appendChild(modal);
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    },
    
    closeModal: function() {
        const modal = document.querySelector('.add-source-modal');
        if (modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    },
    
    renderDataStep: function() {
        // Generate unique ID for gradient
        const gradientId = `paint0_linear_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        return `
            <div class="assistant-suggestion-workflow">
                <div class="message assistant-message">
                    <div class="message-avatar ai-avatar ai-avatar-animated">
                        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 1C36.7029 1 47 11.2945 47 23.9922C46.9998 36.6897 36.7027 46.9834 24 46.9834C11.2973 46.9834 1.00023 36.6897 1 23.9922C1 11.2945 11.2971 1 24 1Z" fill="#1E1E1E" stroke="url(#${gradientId})" stroke-width="2"/>
                            <path d="M34.5832 24.4843L27.9286 23.0714L26.5157 16.4168C26.4662 16.1695 26.2473 16 26 16C25.7527 16 25.5338 16.1766 25.4843 16.4168L24.0714 23.0714L17.4168 24.4843C17.1695 24.5338 17 24.7527 17 25C17 25.2473 17.1766 25.4662 17.4168 25.5157L24.0714 26.9286L25.4843 33.5832C25.5338 33.8305 25.7527 34 26 34C26.2473 34 26.4662 33.8234 26.5157 33.5832L27.9286 26.9286L34.5832 25.5157C34.8305 25.4662 35 25.2473 35 25C35 24.7527 34.8234 24.5338 34.5832 24.4843Z" fill="white"/>
                            <path d="M17 21C17.2439 21 17.4599 20.8258 17.5087 20.5888L18.0453 18.0453L20.5888 17.5087C20.8328 17.4599 21 17.2439 21 17C21 16.7561 20.8258 16.5401 20.5888 16.4913L18.0453 15.9547L17.5087 13.4111C17.4599 13.1672 17.2439 13 17 13C16.7561 13 16.5401 13.1742 16.4913 13.4111L15.9547 15.9547L13.4111 16.4913C13.1672 16.5401 13 16.7561 13 17C13 17.2439 13.1742 17.4599 13.4111 17.5087L15.9547 18.0453L16.4913 20.5888C16.5401 20.8328 16.7561 21 17 21Z" fill="white"/>
                            <defs>
                                <linearGradient id="${gradientId}" x1="0" y1="23.9917" x2="48" y2="23.9917" gradientUnits="userSpaceOnUse">
                                    <stop stop-color="#F56E6E" class="rainbow-stop-1"/>
                                    <stop offset="1" stop-color="#5E40BE" class="rainbow-stop-2"/>
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <div class="message-content">
                        <div class="message-bubble assistant-bubble">
                            <div class="warning-messages">
                                <div class="warning-item">
                                    <svg class="warning-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                                        <line x1="12" y1="9" x2="12" y2="13"></line>
                                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                                    </svg>
                                    <span class="warning-text">Some milestones were missing due dates - I'll provide a best guess and flag them for you to review.</span>
                                </div>
                                <div class="warning-item">
                                    <svg class="warning-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                                        <line x1="12" y1="9" x2="12" y2="13"></line>
                                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                                    </svg>
                                    <span class="warning-text">Some milestones were missing Jira ticket references. If you link the Jira project as a source, I can include them.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="loading-spinner-container">
                    <div class="loader loader-step2"></div>
                    <p class="loading-text">Generating artifact</p>
                </div>
            </div>
        `;
    },
    
    getAIAvatarSVG: function() {
        // Generate unique ID for gradient
        const gradientId = `paint0_linear_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        return `
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 1C36.7029 1 47 11.2945 47 23.9922C46.9998 36.6897 36.7027 46.9834 24 46.9834C11.2973 46.9834 1.00023 36.6897 1 23.9922C1 11.2945 11.2971 1 24 1Z" fill="#1E1E1E" stroke="url(#${gradientId})" stroke-width="2"/>
                <path d="M34.5832 24.4843L27.9286 23.0714L26.5157 16.4168C26.4662 16.1695 26.2473 16 26 16C25.7527 16 25.5338 16.1766 25.4843 16.4168L24.0714 23.0714L17.4168 24.4843C17.1695 24.5338 17 24.7527 17 25C17 25.2473 17.1766 25.4662 17.4168 25.5157L24.0714 26.9286L25.4843 33.5832C25.5338 33.8305 25.7527 34 26 34C26.2473 34 26.4662 33.8234 26.5157 33.5832L27.9286 26.9286L34.5832 25.5157C34.8305 25.4662 35 25.2473 35 25C35 24.7527 34.8234 24.5338 34.5832 24.4843Z" fill="white"/>
                <path d="M17 21C17.2439 21 17.4599 20.8258 17.5087 20.5888L18.0453 18.0453L20.5888 17.5087C20.8328 17.4599 21 17.2439 21 17C21 16.7561 20.8258 16.5401 20.5888 16.4913L18.0453 15.9547L17.5087 13.4111C17.4599 13.1672 17.2439 13 17 13C16.7561 13 16.5401 13.1742 16.4913 13.4111L15.9547 15.9547L13.4111 16.4913C13.1672 16.5401 13 16.7561 13 17C13 17.2439 13.1742 17.4599 13.4111 17.5087L15.9547 18.0453L16.4913 20.5888C16.5401 20.8328 16.7561 21 17 21Z" fill="white"/>
                <defs>
                    <linearGradient id="${gradientId}" x1="0" y1="23.9917" x2="48" y2="23.9917" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#F56E6E" class="rainbow-stop-1"/>
                        <stop offset="1" stop-color="#5E40BE" class="rainbow-stop-2"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
    },
    
    renderDraftStep: function() {
        // Handle substep 2: loading screen
        if (this.draftSubstep === 2) {
            return this.renderDraftLoadingStep();
        }
        
        const isRevised = this.draftSubstep === 3;
        
        // Determine colors and phase labels based on revision
        const saladColor = isRevised ? '#F6A6A6' : '#FF8C42'; // pastel pink when revised
        const cookieColor = isRevised ? '#F6A6A6' : '#FF8C42'; // pastel pink when revised
        const sundaeColor = isRevised ? '#EBDD61' : '#FF8C42'; // pastel yellow when revised
        const bananaColor = isRevised ? '#EBDD61' : '#FF8C42'; // pastel yellow when revised
        const artichokeColor = isRevised ? '#EBDD61' : '#FF8C42'; // pastel yellow when revised
        
        // Disable "Accept changes" on substep 1 (but keep full opacity and color)
        const acceptChangesDisabled = this.draftSubstep === 1 ? 'style="pointer-events: none; cursor: not-allowed;"' : '';
        
        return `
            <div class="draft-container draft-container-wide">
                <div class="draft-canvas">
                    <div class="canvas-header">
                        <span class="canvas-label">CANVAS</span>
                        <span class="canvas-hint">Click anywhere to edit</span>
                        <button class="canvas-expand-button">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
                            </svg>
                            EXPAND
                        </button>
                    </div>
                    
                    <div class="draft-content">
                        <div class="timeline-visualization">
                            <div class="timeline-content">
                                <h2 class="timeline-title">Cool Project migration timeline</h2>
                                
                                ${isRevised ? `
                                <div class="timeline-phases">
                                    <div class="phase-header">Phase</div>
                                    <div class="phase-label phase-pilot">Pilot</div>
                                    <div class="phase-label phase-sunset">Sunset</div>
                                </div>
                                ` : ''}
                                
                                <div class="timeline-years">
                                    <div class="timeline-year">2025</div>
                                    <div class="timeline-year">2026</div>
                                </div>
                                
                                <div class="timeline-quarters">
                                    <div class="timeline-quarter-section">
                                        <div class="quarter-label">Q4</div>
                                        <div class="quarter-divider"></div>
                                    </div>
                                    <div class="timeline-quarter-section">
                                        <div class="quarter-label">Q1</div>
                                        <div class="quarter-divider"></div>
                                    </div>
                                    <div class="timeline-quarter-section">
                                        <div class="quarter-label">Q2</div>
                                        <div class="quarter-divider"></div>
                                    </div>
                                    <div class="timeline-quarter-section">
                                        <div class="quarter-label">Q3</div>
                                    </div>
                                </div>
                                
                                <div class="timeline-current-date">
                                    <div class="current-date-dot"></div>
                                    <div class="current-date-line"></div>
                                </div>
                                
                                <div class="timeline-bars">
                                    <div class="timeline-bar" style="top: 0; left: 0%; width: 23%; background-color: ${saladColor};">
                                        <span class="bar-name">salad</span>
                                        <span class="bar-id">COOLP-187</span>
                                        <span class="bar-dates">Sep 1 - Dec 19</span>
                                    </div>
                                    
                                    <div class="timeline-bar" style="top: 60px; left: 5%; width: 20%; background-color: ${cookieColor};">
                                        <span class="bar-name">cookie</span>
                                        <span class="bar-dates">Oct 13 - Dec 30</span>
                                        ${!isRevised ? `
                                        <svg class="bar-warning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <line x1="12" y1="8" x2="12" y2="12"></line>
                                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                                        </svg>
                                        ` : ''}
                                    </div>
                                    
                                    ${isRevised ? '<div class="timeline-phase-separator"></div>' : ''}
                                    
                                    <div class="timeline-bar" style="top: 120px; left: 25%; width: 50%; background-color: ${sundaeColor};">
                                        <span class="bar-name">sundae</span>
                                        <span class="bar-id">WHIP-210</span>
                                        <span class="bar-dates">Jan 1 - Jun 30</span>
                                    </div>
                                    
                                    <div class="timeline-bar" style="top: 180px; left: 25%; width: 50%; background-color: ${bananaColor};">
                                        <span class="bar-name">banana</span>
                                        <span class="bar-dates">Jan 1 - Jun 30</span>
                                        ${!isRevised ? `
                                        <svg class="bar-warning" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <line x1="12" y1="8" x2="12" y2="12"></line>
                                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                                        </svg>
                                        ` : ''}
                                    </div>
                                    
                                    <div class="timeline-bar" style="top: 240px; left: 25%; width: 75%; background-color: ${artichokeColor};">
                                        <span class="bar-name">artichoke</span>
                                        <span class="bar-id">PENT-549</span>
                                        <span class="bar-dates">Jan 1 - Sep 30</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="draft-actions">
                        <a href="#" class="accept-changes-link" data-action="Accept changes" ${acceptChangesDisabled}>Accept changes</a>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderDraftLoadingStep: function() {
        return `
            <div class="assistant-suggestion-workflow">
                <div class="message assistant-message">
                    <div class="message-avatar ai-avatar ai-avatar-animated">
                        ${this.getAIAvatarSVG()}
                    </div>
                    <div class="message-content">
                        <div class="message-bubble assistant-bubble">
                            <span class="message-text">Thanks for confirming those dates. I'll add those phases and colors and spin up a revised version.</span>
                        </div>
                    </div>
                </div>
                
                <div class="loading-spinner-container">
                    <div class="loader loader-step3"></div>
                    <p class="loading-text">Generating artifact</p>
                </div>
            </div>
        `;
    },
    
    renderExportStep: function() {
        return `
            <div class="workflow-content">
                <div class="workflow-main">
                    <div class="send-options-container">
                        <div class="send-column">
                            <h3 class="send-column-title">Draft</h3>
                            <ul class="send-options-list">
                                <li class="send-option">Keep as draft</li>
                                <li class="send-option">Return to editing</li>
                            </ul>
                        </div>
                        
                        <div class="send-column">
                            <h3 class="send-column-title">Export / Share</h3>
                            <ul class="send-options-list">
                                <li class="send-option">Save as Google sheet</li>
                                <li class="send-option">Export as .png</li>
                                <li class="send-option">More options</li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <div class="workflow-sidebar-right">
                    <h3 class="workflow-panel-title">Recommendations</h3>
                    <div class="recommendations-panel">
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text"><span style="color: #92C5F9;">Link to a Google drive folder and export as a spreadsheet.</span></p>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text">Pro tip: You can come back to this chat to pick up work on a draft no matter where you are in the process - your work will be saved.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="assistant-suggestion-workflow">
                <div class="message assistant-message">
                    <div class="message-avatar ai-avatar ai-avatar-animated">
                        ${this.getAIAvatarSVG()}
                    </div>
                    <div class="message-content">
                        <div class="message-bubble assistant-bubble">
                            <span class="message-text">This is a solid migration timeline for Cool Project. Would you like to add "phases" to your custom template so I'll be sure to scan for those next time?</span>
                        </div>
                    </div>
                </div>
                <button class="suggestion-button-workflow" data-action="Update template">
                    <span class="suggestion-button-text">Update template</span>
                </button>
            </div>
        `;
    },
    
    attachEventListeners: function(workflowSection) {
        // Make progress steps clickable
        const progressSteps = workflowSection.querySelectorAll('.progress-step');
        progressSteps.forEach(step => {
            step.addEventListener('click', () => {
                const stepNumber = parseInt(step.getAttribute('data-step'));
                if (stepNumber !== this.currentStep) {
                    app.state.currentStep = stepNumber;
                    this.render(stepNumber, 'Migration timeline');
                }
            });
        });
        
        // Add click handler to "Add new" card
        const addSourceCard = workflowSection.querySelector('.clickable-add-source');
        if (addSourceCard) {
            addSourceCard.addEventListener('click', () => {
                this.showModal();
            });
        }
        
        // Add click handler to "Accept sources and continue" link
        const acceptSourcesLink = workflowSection.querySelector('.accept-sources-link');
        if (acceptSourcesLink) {
            acceptSourcesLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = acceptSourcesLink.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Add click handler to "Accept changes" link (step 3)
        const acceptChangesLink = workflowSection.querySelector('.accept-changes-link');
        if (acceptChangesLink) {
            acceptChangesLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = acceptChangesLink.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Add click handler to suggestion button (step 4)
        const suggestionButton = workflowSection.querySelector('.suggestion-button-workflow');
        if (suggestionButton) {
            suggestionButton.addEventListener('click', () => {
                const action = suggestionButton.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
    },
    
    disableInputBar: function() {
        const messageInput = document.getElementById('messageInput');
        const sendButton = document.getElementById('sendButton');
        const inputContainer = document.querySelector('.input-container');
        
        if (messageInput) {
            messageInput.disabled = true;
            messageInput.style.opacity = '0.5';
            messageInput.style.cursor = 'not-allowed';
        }
        
        if (sendButton) {
            sendButton.disabled = true;
            sendButton.style.opacity = '0.5';
            sendButton.style.cursor = 'not-allowed';
        }
        
        if (inputContainer) {
            inputContainer.style.opacity = '0.5';
            inputContainer.style.pointerEvents = 'none';
        }
    },
    
    enableInputBar: function() {
        const messageInput = document.getElementById('messageInput');
        const sendButton = document.getElementById('sendButton');
        const inputContainer = document.querySelector('.input-container');
        
        if (messageInput) {
            messageInput.disabled = false;
            messageInput.style.opacity = '1';
            messageInput.style.cursor = 'text';
        }
        
        if (sendButton) {
            sendButton.disabled = false;
            sendButton.style.opacity = '1';
            sendButton.style.cursor = 'pointer';
        }
        
        if (inputContainer) {
            inputContainer.style.opacity = '1';
            inputContainer.style.pointerEvents = 'auto';
        }
    },
    
    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};


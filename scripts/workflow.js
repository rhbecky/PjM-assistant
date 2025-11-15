// Status Update Email Workflow
const workflow = {
    currentStep: 1,
    totalSteps: 6,
    steps: ['Sources', 'Visuals', 'Audience', 'Voice', 'Draft', 'Send'],
    
    render: function(stepNumber = 1, templateName = 'Project stakeholders') {
        this.currentStep = stepNumber;
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create workflow page content
        const workflowSection = document.createElement('div');
        workflowSection.className = 'workflow-page';
        
        let assistantSuggestion = '';
        if (stepNumber === 1) {
            assistantSuggestion = `
                <div class="assistant-suggestion-workflow">
                    <div class="message assistant-message">
                        <div class="message-avatar ai-avatar ai-avatar-animated">
                            ${this.getAIAvatarSVG()}
                        </div>
                        <div class="message-content">
                            <div class="message-bubble assistant-bubble">
                                <span class="message-text">Would you like to sync all sources and approve all recommendations?</span>
                            </div>
                        </div>
                    </div>
                    
                    <button class="suggestion-button-workflow" data-action="Go for it">
                        <span class="suggestion-button-text">Go for it</span>
                    </button>
                </div>
            `;
        } else if (stepNumber === 2) {
            assistantSuggestion = `
                <div class="assistant-suggestion-workflow">
                    <div class="message assistant-message">
                        <div class="message-avatar ai-avatar ai-avatar-animated">
                            ${this.getAIAvatarSVG()}
                        </div>
                        <div class="message-content">
                            <div class="message-bubble assistant-bubble">
                                <span class="message-text">I suggest including the burnup chart and the team photo. You add more visuals or accept these selections.</span>
                            </div>
                        </div>
                    </div>
                    
                    <button class="suggestion-button-workflow" data-action="Accept selections">
                        <span class="suggestion-button-text">Accept selections</span>
                    </button>
                </div>
            `;
        } else if (stepNumber === 3) {
            assistantSuggestion = `
                <div class="assistant-suggestion-workflow">
                    <div class="message assistant-message">
                        <div class="message-avatar ai-avatar ai-avatar-animated">
                            ${this.getAIAvatarSVG()}
                        </div>
                        <div class="message-content">
                            <div class="message-bubble assistant-bubble">
                                <span class="message-text">Would you like accept all changes and approve all recommendations?</span>
                            </div>
                        </div>
                    </div>
                    
                    <button class="suggestion-button-workflow" data-action="Let's do it">
                        <span class="suggestion-button-text">Let's do it</span>
                    </button>
                </div>
            `;
        } else if (stepNumber === 4) {
            assistantSuggestion = `
                <div class="assistant-suggestion-workflow">
                    <div class="message assistant-message">
                        <div class="message-avatar ai-avatar ai-avatar-animated">
                            ${this.getAIAvatarSVG()}
                        </div>
                        <div class="message-content">
                            <div class="message-bubble assistant-bubble">
                                <span class="message-text">Suggested tone:<br><br>Based on your past updates and this stakeholder group, I recommend Formal + Balanced Energy + Concise. You can adjust these sliders or upload a writing sample for a custom tone.</span>
                            </div>
                        </div>
                    </div>
                    
                    <button class="suggestion-button-workflow" data-action="Accept voice">
                        <span class="suggestion-button-text">Accept voice</span>
                    </button>
                </div>
            `;
        }
        
        // Convert template name to lowercase for "project stakeholders"
        const displayTemplateName = templateName === 'Project stakeholders' ? 'project stakeholders' : templateName;
        
        workflowSection.innerHTML = `
            <div class="workflow-sticky-header">
                <div class="workflow-header-left">
                    <h1 class="workflow-title">Written artifact builder</h1>
                    <p class="workflow-subtitle">Status update email to ${this.escapeHtml(displayTemplateName)} <span class="workflow-pill workflow-pill-gray">Ongoing</span> <span class="workflow-pill workflow-pill-gray">Agent</span></p>
                </div>
                <div class="workflow-header-right">
                    ${this.renderProgressBar()}
                </div>
            </div>
            
            ${this.renderStepContent(stepNumber)}
            
            ${assistantSuggestion}
        `;
        
        chatContainer.appendChild(workflowSection);
        
        // Add event listeners
        this.attachEventListeners(workflowSection);
        
        // Update app state
        app.state.currentStep = stepNumber;
        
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
        
        // Show "Skip to draft" link on steps 1-4, or "Almost there!" on step 6
        if (this.currentStep >= 1 && this.currentStep <= 4) {
            progressHTML += '<a href="#" class="skip-link" data-action="Skip to draft">Skip to draft</a>';
        } else if (this.currentStep === 6) {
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
                return this.renderVisualsStep();
            case 3:
                return this.renderAudienceStep();
            case 4:
                return this.renderVoiceStep();
            case 5:
                return this.renderDraftStep();
            case 6:
                return this.renderSendStep();
            default:
                return '<div class="step-content">Step content coming soon...</div>';
        }
    },
    
    renderSourcesStep: function() {
        return `
            <div class="workflow-content">
                <div class="workflow-main">
                    <div class="step-section">
                        <h2 class="section-title">Connected Sources</h2>
                        
                        <div class="sources-grid">
                            <div class="source-box">
                                <div class="source-content">
                                    <span class="source-eyebrow">Google Drive</span>
                                    <span class="source-name">Awesome docs folder</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon clickable-sync-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="23 4 23 10 17 10"/>
                                                <polyline points="1 20 1 14 7 14"/>
                                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync yesterday</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box">
                                <div class="source-content">
                                    <span class="source-eyebrow">Google Drive</span>
                                    <span class="source-name">Meeting notes folder</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon clickable-sync-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="23 4 23 10 17 10"/>
                                                <polyline points="1 20 1 14 7 14"/>
                                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync yesterday</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box">
                                <div class="source-content">
                                    <span class="source-eyebrow">Slack</span>
                                    <span class="source-name">#awesome-project-core</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon clickable-sync-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="23 4 23 10 17 10"/>
                                                <polyline points="1 20 1 14 7 14"/>
                                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync 15 min ago</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box">
                                <div class="source-content">
                                    <span class="source-eyebrow">Jira</span>
                                    <span class="source-name">AWESOME-972</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon clickable-sync-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="23 4 23 10 17 10"/>
                                                <polyline points="1 20 1 14 7 14"/>
                                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync 1 hour ago</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box add-source-box">
                                <div class="source-content">
                                    <span class="add-source-text">Add source</span>
                                    <svg class="add-icon large-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="12" y1="5" x2="12" y2="19"/>
                                        <line x1="5" y1="12" x2="19" y2="12"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="select-all-section">
                            <a href="#" class="select-all-link">Select and sync all</a>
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
                                <p class="recommendation-text">A highlight and a link to the slide deck of early wins (added to the project folder by Scruffy McData) would tell a great story.</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text">The Vice President of engineering's praise posted in Slack in #awesome-project-core might be worth quoting: 'The Awesome Project team's commitment to Open Source solutions is an inspiration for us all.'</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderVisualsStep: function() {
        return `
            <div class="workflow-visuals-container">
                <div class="step-section">
                    <h2 class="section-title">Select visuals</h2>
                    
                    <div class="visuals-grid">
                            <div class="visual-card visual-selected">
                                <div class="visual-content">
                                    <div class="visual-header">
                                        <span class="visual-type">Graph</span>
                                    </div>
                                    <div class="visual-name">Burnup</div>
                                    <div class="visual-icon">
                                        <img src="img/burnup.webp" alt="Burnup chart" style="width: 200px; height: 100px; object-fit: contain;">
                                    </div>
                                </div>
                            </div>
                            
                            <div class="visual-card">
                                <div class="visual-content">
                                    <div class="visual-header">
                                        <span class="visual-type">Chart</span>
                                    </div>
                                    <div class="visual-name">Stakeholders</div>
                                    <div class="visual-icon">
                                        <img src="img/stakeholder.webp" alt="Stakeholders" style="width: 200px; height: 100px; object-fit: contain;">
                                    </div>
                                </div>
                            </div>
                            
                            <div class="visual-card">
                                <div class="visual-content">
                                    <div class="visual-header">
                                        <span class="visual-type">Graph</span>
                                    </div>
                                    <div class="visual-name">Story points</div>
                                    <div class="visual-icon">
                                        <img src="img/story.webp" alt="Story points" style="width: 200px; height: 100px; object-fit: contain;">
                                    </div>
                                </div>
                            </div>
                            
                            <div class="visual-card visual-selected">
                                <div class="visual-content">
                                    <div class="visual-header">
                                        <span class="visual-type">Photo</span>
                                    </div>
                                    <div class="visual-name">Team photo</div>
                                    <div class="visual-icon">
                                        <img src="img/team.webp" alt="Team photo" style="width: 200px; height: 100px; object-fit: contain;">
                                    </div>
                                </div>
                            </div>
                            
                            <div class="visual-card visual-add">
                                <div class="visual-content">
                                    <div class="visual-name" style="color: #92C5F9;">Add new</div>
                                    <div class="visual-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <line x1="12" y1="5" x2="12" y2="19"/>
                                            <line x1="5" y1="12" x2="19" y2="12"/>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    <div class="accept-selections-section">
                        <a href="#" class="accept-selections-link" data-action="Accept selections">Accept selections</a>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderAudienceStep: function() {
        return `
            <div class="workflow-content">
                <div class="workflow-main">
                    <div class="step-section">
                        <h2 class="section-title">Select recipients</h2>
                        
                        <div class="recipients-section">
                            <div class="recipient-field">
                                <label class="recipient-label">To:</label>
                                <div class="recipient-tags">
                                    <div class="recipient-tag tag-green">
                                        <svg class="tag-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                            <circle cx="9" cy="7" r="4"/>
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                        </svg>
                                        <span class="tag-text">Awesome Project list</span>
                                        <button class="tag-remove">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18"/>
                                                <line x1="6" y1="6" x2="18" y2="18"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="recipient-field">
                                <label class="recipient-label">CC:</label>
                                <div class="recipient-tags">
                                    <div class="recipient-tag tag-purple">
                                        <svg class="tag-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                            <circle cx="12" cy="7" r="4"/>
                                        </svg>
                                        <span class="tag-text">Ruby Von Rails</span>
                                        <button class="tag-remove">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18"/>
                                                <line x1="6" y1="6" x2="18" y2="18"/>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="recipient-tag tag-orange">
                                        <svg class="tag-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                            <circle cx="12" cy="7" r="4"/>
                                        </svg>
                                        <span class="tag-text">Cindy Clawford</span>
                                        <button class="tag-remove">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18"/>
                                                <line x1="6" y1="6" x2="18" y2="18"/>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="recipient-tag tag-cyan">
                                        <svg class="tag-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                            <circle cx="12" cy="7" r="4"/>
                                        </svg>
                                        <span class="tag-text">Wesson Possum</span>
                                        <button class="tag-remove">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18"/>
                                                <line x1="6" y1="6" x2="18" y2="18"/>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="recipient-tag tag-pink">
                                        <svg class="tag-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                            <circle cx="12" cy="7" r="4"/>
                                        </svg>
                                        <span class="tag-text">Pizza The Hutt</span>
                                        <button class="tag-remove">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18"/>
                                                <line x1="6" y1="6" x2="18" y2="18"/>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="recipients-footer">
                                <a href="#" class="accept-selections-link" data-action="Accept selections">Accept changes</a>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="workflow-sidebar-right">
                    <h3 class="workflow-panel-title">Recommendations</h3>
                    <div class="recommendations-panel">
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon-person" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                    <circle cx="9" cy="7" r="4"/>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                                </svg>
                                <p class="recommendation-text">PjM Friends List</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon-person" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6BB6FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                                <p class="recommendation-text">Raja McCool</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon-person" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0AB00" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                                <p class="recommendation-text">Mos Def Jordan</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon-person" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00FF88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                                <p class="recommendation-text">Quai Gon Jin</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-icon-person" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6BB6FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                                <p class="recommendation-text">Vlad Wronski</p>
                                <button class="recommendation-action approve">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderVoiceStep: function() {
        return `
            <div class="voice-step-container">
                <div class="step-section">
                    <h2 class="section-title">Define voice and tone</h2>
                    
                    <div class="voice-tone-card">
                            <div class="voice-slider-group">
                                <div class="voice-slider-label">Formality</div>
                                <div class="voice-slider-container">
                                    <div class="slider-track"></div>
                                    <div class="voice-slider">
                                        <label class="slider-option">
                                            <input type="radio" name="formality" value="formal" checked>
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Formal</span>
                                        </label>
                                        <label class="slider-option">
                                            <input type="radio" name="formality" value="balanced">
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Balanced</span>
                                        </label>
                                        <label class="slider-option">
                                            <input type="radio" name="formality" value="casual">
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Casual</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="voice-slider-group">
                                <div class="voice-slider-label">Energy</div>
                                <div class="voice-slider-container">
                                    <div class="slider-track"></div>
                                    <div class="voice-slider">
                                        <label class="slider-option">
                                            <input type="radio" name="energy" value="calm">
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Calm</span>
                                        </label>
                                        <label class="slider-option">
                                            <input type="radio" name="energy" value="balanced" checked>
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Balanced</span>
                                        </label>
                                        <label class="slider-option">
                                            <input type="radio" name="energy" value="enthusiastic">
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Enthusiastic</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="voice-slider-group">
                                <div class="voice-slider-label">Depth</div>
                                <div class="voice-slider-container">
                                    <div class="slider-track"></div>
                                    <div class="voice-slider">
                                        <label class="slider-option">
                                            <input type="radio" name="depth" value="concise" checked>
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Concise</span>
                                        </label>
                                        <label class="slider-option">
                                            <input type="radio" name="depth" value="balanced">
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Balanced</span>
                                        </label>
                                        <label class="slider-option">
                                            <input type="radio" name="depth" value="detailed">
                                            <span class="slider-dot"></span>
                                            <span class="slider-label-text">Detailed</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            
                            <button class="preview-tone-button" data-action="Preview tone">
                                <span class="preview-tone-button-text">Preview tone</span>
                            </button>
                            
                            <div class="tone-preview-text" id="tonePreview" style="display: none;"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderSendStep: function() {
        return `
            <div class="workflow-content">
                <div class="workflow-main">
                    <div class="send-options-container">
                        <div class="send-column">
                            <h3 class="send-column-title">Draft</h3>
                            <ul class="send-options-list">
                                <li class="send-option">Keep as draft</li>
                                <li class="send-option">Return to editing</li>
                                <li class="send-option">Approve and send</li>
                                <li class="send-option">Approve and schedule to send</li>
                            </ul>
                        </div>
                        
                        <div class="send-column">
                            <h3 class="send-column-title">Export / Share</h3>
                            <ul class="send-options-list">
                                <li class="send-option">Save as Google doc</li>
                                <li class="send-option">Create as Confluence page</li>
                                <li class="send-option">Post as blog on The Source</li>
                                <li class="send-option">Condense for Jira</li>
                                <li class="send-option">Condense for Slack</li>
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
                                <p class="recommendation-text"><span class="clickable-recommendation-text">Generate a summarized version for Jira and post as a comment to AWESOME-972</span></p>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text">Convert this content into a blog post for Awesome Project's The Source space, or use it to update the project's main The Source page - I can walk you through it.</p>
                            </div>
                        </div>
                        
                        <div class="recommendation-card">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text">Pro tip: One way to get to your recent artifacts is by opening the chat history. Just select the double bubble icon in the menu on the left hand side of the screen.</p>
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
                            <span class="message-text">Would you like to keep this as a draft and come back to it later? I'll take you back to the home page.</span>
                        </div>
                    </div>
                </div>
                <button class="suggestion-button-workflow" data-action="Let's go">
                    <span class="suggestion-button-text">Let's go</span>
                </button>
            </div>
        `;
    },
    
    renderDraftStep: function() {
        return `
            <div class="draft-container">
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
                        <div class="draft-subject">
                            <strong>Subject:</strong> Awesome Project weekly status update
                        </div>
                        
                        <div class="draft-section">
                            <div class="draft-section-header">
                                <strong>Project status:</strong>
                            </div>
                            <div class="draft-progress-section">
                                <span class="draft-progress-label">Project health</span>
                                <div class="draft-progress-bar">
                                    <div class="progress-segment progress-todo" style="width: 5%;"></div>
                                    <div class="progress-segment progress-in-progress" style="width: 20%;"></div>
                                    <div class="progress-segment progress-done" style="width: 75%;"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="draft-section">
                            <div class="draft-section-header">
                                <strong>This week's highlights:</strong>
                            </div>
                            <ul class="draft-highlights">
                                <li class="highlight-item">
                                    <svg class="highlight-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                                        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                                        <path d="M4 22h16"/>
                                        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                                        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                                        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
                                    </svg>
                                    <span>Early wins: Analytics reported 90% accuracy and 98% satisfaction based on UAT feedback. For more stats, check out Scruffy McData's readout: Awesome Project Early Wins Q4</span>
                                </li>
                                <li class="highlight-item">
                                    <svg class="highlight-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                    </svg>
                                    <span>Praise for the team: "The Awesome Project team's commitment to Open Source solutions is an inspiration for us all." Thank you to Engineering VP Vlad Wronski for acknowledging our efforts.</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div class="draft-section">
                            <p class="draft-text">We've been laser-focused on synergizing our cross-functional deliverables while maintaining our north star metrics. The team has been crushing it with our agile methodology, leveraging best-in-class frameworks to optimize our value stream. We've successfully implemented a paradigm shift in our stakeholder engagement, utilizing data-driven insights to pivot our go-to-market strategy. Our sprint velocity has increased exponentially, and we're seeing massive ROI on our digital transformation initiatives. The low-hanging fruit has been harvested, and we're now diving deep into blue-sky thinking to unlock next-level innovation. We're operating at the bleeding edge of industry standards, with a holistic approach that's moving the needle on our KPIs. The synergy between our squads has been off the charts, and we're well-positioned to scale our solutions while maintaining our competitive moat. We're drinking our own champagne and seeing tangible results that speak to our commitment to excellence.</p>
                        </div>
                    </div>
                    
                    <div class="draft-actions">
                        <a href="#" class="accept-changes-link" data-action="Accept changes">Accept changes</a>
                    </div>
                </div>
            </div>
        `;
    },
    
    attachEventListeners: function(container) {
        // Progress step clicks (shortcut navigation)
        const progressSteps = container.querySelectorAll('.progress-step');
        progressSteps.forEach((step) => {
            step.addEventListener('click', (e) => {
                e.preventDefault();
                const stepNumber = parseInt(step.getAttribute('data-step'));
                if (stepNumber && stepNumber !== this.currentStep) {
                    // Navigate directly without showing user message
                    const templateName = 'Project stakeholders';
                    this.render(stepNumber, templateName);
                }
            });
        });
        
        // Skip to draft link
        const skipLink = container.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = skipLink.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Individual sync icon clicks
        const syncIcons = container.querySelectorAll('.clickable-sync-icon');
        syncIcons.forEach(icon => {
            icon.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.syncSource(icon);
            });
        });
        
        // Select and sync all link
        const selectAllLink = container.querySelector('.select-all-link');
        if (selectAllLink) {
            selectAllLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = 'Select and sync all';
                app.handleCardClick(action);
            });
        }
        
        // Go for it button
        const goForItButton = container.querySelector('.suggestion-button-workflow');
        if (goForItButton) {
            goForItButton.addEventListener('click', () => {
                const action = goForItButton.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Accept selections link
        const acceptSelectionsLink = container.querySelector('.accept-selections-link');
        if (acceptSelectionsLink) {
            acceptSelectionsLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = acceptSelectionsLink.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Accept changes link (step 5)
        const acceptChangesLink = container.querySelector('.accept-changes-link');
        if (acceptChangesLink) {
            acceptChangesLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = acceptChangesLink.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Voice step sliders and preview button
        if (this.currentStep === 4) {
            const previewButton = container.querySelector('.preview-tone-button');
            const previewText = container.querySelector('#tonePreview');
            const sliders = container.querySelectorAll('input[type="radio"][name="formality"], input[type="radio"][name="energy"], input[type="radio"][name="depth"]');
            
            // Hide preview text when any slider changes
            sliders.forEach(slider => {
                slider.addEventListener('change', () => {
                    if (previewText) {
                        previewText.style.display = 'none';
                    }
                });
            });
            
            // Show preview text when button is clicked
            if (previewButton) {
                previewButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const formality = container.querySelector('input[name="formality"]:checked')?.value || 'formal';
                    const energy = container.querySelector('input[name="energy"]:checked')?.value || 'balanced';
                    const depth = container.querySelector('input[name="depth"]:checked')?.value || 'concise';
                    
                    const preview = this.getTonePreview(formality, energy, depth);
                    if (previewText) {
                        previewText.textContent = `Here's how this tone sounds: ${preview}`;
                        previewText.style.display = 'block';
                    }
                });
            }
        }
    },
    
    syncSource: function(iconElement) {
        // Find the parent last-sync container
        const lastSyncContainer = iconElement.closest('.last-sync');
        if (!lastSyncContainer) return;
        
        // Update the icon to green check - replace the entire SVG
        const newIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        newIcon.setAttribute('class', 'last-sync-icon synced-check-icon');
        newIcon.setAttribute('width', '14');
        newIcon.setAttribute('height', '14');
        newIcon.setAttribute('viewBox', '0 0 24 24');
        newIcon.setAttribute('fill', 'none');
        newIcon.setAttribute('stroke', 'currentColor');
        newIcon.setAttribute('stroke-width', '2');
        newIcon.setAttribute('stroke-linecap', 'round');
        newIcon.setAttribute('stroke-linejoin', 'round');
        
        const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        polyline.setAttribute('points', '20 6 9 17 4 12');
        newIcon.appendChild(polyline);
        
        iconElement.parentNode.replaceChild(newIcon, iconElement);
        
        // Update the text to "Last sync just now"
        const textElement = lastSyncContainer.querySelector('.last-sync-text');
        if (textElement) {
            textElement.textContent = 'Last sync just now';
        }
        
        // Add synced class to parent source-box if it exists
        const sourceBox = lastSyncContainer.closest('.source-box');
        if (sourceBox) {
            sourceBox.classList.add('source-synced');
        }
    },
    
    syncAllSources: function(container) {
        // Sync all sources in the container
        const syncIcons = container.querySelectorAll('.clickable-sync-icon');
        syncIcons.forEach(icon => {
            this.syncSource(icon);
        });
    },
    
    getTonePreview: function(formality, energy, depth) {
        // Generate preview text based on combination (3x3x3 = 27 combinations)
        const previews = {
            'formal-calm-concise': 'We completed two major milestones last week and remain on track for next Friday\'s deadline.',
            'formal-calm-balanced': 'Last week we completed two major milestones. We are currently on track to meet next Friday\'s deadline.',
            'formal-calm-detailed': 'Last week we successfully completed two major milestones. Our current progress indicates we are on track to meet the deadline scheduled for next Friday.',
            'formal-balanced-concise': 'Last week we completed two major milestones and are on track for next Friday\'s deadline.',
            'formal-balanced-balanced': 'Last week we completed two major milestones. We are on track for next Friday\'s deadline.',
            'formal-balanced-detailed': 'Last week we successfully completed two major milestones. Our current progress indicates we are on track to meet the deadline scheduled for next Friday.',
            'formal-enthusiastic-concise': 'Last week we completed two major milestones and are on track for next Friday\'s deadline!',
            'formal-enthusiastic-balanced': 'Last week we completed two major milestones! We are on track for next Friday\'s deadline.',
            'formal-enthusiastic-detailed': 'Last week we successfully completed two major milestones! Our current progress indicates we are on track to meet the deadline scheduled for next Friday.',
            'balanced-calm-concise': 'We finished two big milestones last week and we\'re on track for next Friday.',
            'balanced-calm-balanced': 'Last week we finished two big milestones. We\'re on track for next Friday\'s deadline.',
            'balanced-calm-detailed': 'Last week we finished two big milestones. Our progress shows we\'re on track to hit next Friday\'s deadline.',
            'balanced-balanced-concise': 'Last week we completed two major milestones and are on track for next Friday\'s deadline.',
            'balanced-balanced-balanced': 'Last week we completed two major milestones. We are on track for next Friday\'s deadline.',
            'balanced-balanced-detailed': 'Last week we completed two major milestones. Our progress shows we\'re on track to meet next Friday\'s deadline.',
            'balanced-enthusiastic-concise': 'Last week we completed two major milestones and are on track for next Friday\'s deadline!',
            'balanced-enthusiastic-balanced': 'Last week we completed two major milestones! We\'re on track for next Friday\'s deadline.',
            'balanced-enthusiastic-detailed': 'Last week we completed two major milestones! Our progress shows we\'re on track to meet next Friday\'s deadline.',
            'casual-calm-concise': 'We finished two milestones last week and we\'re good for next Friday.',
            'casual-calm-balanced': 'Last week we finished two milestones. We\'re looking good for next Friday.',
            'casual-calm-detailed': 'Last week we finished two milestones. Things are looking good for next Friday\'s deadline.',
            'casual-balanced-concise': 'Last week we completed two milestones and we\'re on track for next Friday.',
            'casual-balanced-balanced': 'Last week we completed two milestones. We\'re on track for next Friday.',
            'casual-balanced-detailed': 'Last week we completed two milestones. We\'re on track to hit next Friday\'s deadline.',
            'casual-enthusiastic-concise': 'Last week we completed two milestones and we\'re on track for next Friday!',
            'casual-enthusiastic-balanced': 'Last week we completed two milestones! We\'re on track for next Friday.',
            'casual-enthusiastic-detailed': 'Last week we completed two milestones! We\'re on track to hit next Friday\'s deadline.'
        };
        
        const key = `${formality}-${energy}-${depth}`;
        return previews[key] || 'Last week we completed two major milestones and are on track for next Friday\'s deadline.';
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
    
    renderValidatedState: function(templateName = 'Project stakeholders') {
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create workflow page content with validated state
        const workflowSection = document.createElement('div');
        workflowSection.className = 'workflow-page';
        
        // Convert template name to lowercase for "project stakeholders"
        const displayTemplateName = templateName === 'Project stakeholders' ? 'project stakeholders' : templateName;
        
        workflowSection.innerHTML = `
            <div class="workflow-sticky-header">
                <div class="workflow-header-left">
                    <h1 class="workflow-title">Written artifact builder</h1>
                    <p class="workflow-subtitle">Status update email to ${this.escapeHtml(displayTemplateName)} <span class="workflow-pill workflow-pill-gray">Ongoing</span> <span class="workflow-pill workflow-pill-gray">Agent</span></p>
                </div>
                <div class="workflow-header-right">
                    ${this.renderProgressBar()}
                </div>
            </div>
            
            ${this.renderValidatedSourcesStep()}
            
            <div class="assistant-suggestion-workflow">
                <div class="message assistant-message">
                    <div class="message-avatar ai-avatar ai-avatar-animated">
                        ${this.getAIAvatarSVG()}
                    </div>
                    <div class="message-content">
                        <div class="message-bubble assistant-bubble">
                            <span class="message-text">Everything's synced and approved. You can add more sources or accept these selections.</span>
                        </div>
                    </div>
                </div>
                
                <button class="suggestion-button-workflow" data-action="Accept selections">
                    <span class="suggestion-button-text">Accept selections</span>
                </button>
            </div>
        `;
        
        chatContainer.appendChild(workflowSection);
        
        // Add event listeners
        this.attachEventListeners(workflowSection);
        
        // Scroll to top
        setTimeout(() => {
            chatContainer.scrollTop = 0;
        }, 100);
    },
    
    renderValidatedSourcesStep: function() {
        return `
            <div class="workflow-content">
                <div class="workflow-main">
                    <div class="step-section">
                        <h2 class="section-title">Connected Sources</h2>
                        
                        <div class="sources-grid">
                            <div class="source-box source-synced">
                                <div class="source-content">
                                    <span class="source-eyebrow">Google Drive</span>
                                    <span class="source-name">Awesome docs folder</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon synced-check-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="20 6 9 17 4 12"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync just now</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box source-synced">
                                <div class="source-content">
                                    <span class="source-eyebrow">Google Drive</span>
                                    <span class="source-name">Meeting notes folder</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon synced-check-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="20 6 9 17 4 12"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync just now</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box source-synced">
                                <div class="source-content">
                                    <span class="source-eyebrow">Slack</span>
                                    <span class="source-name">#awesome-project-core</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon synced-check-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="20 6 9 17 4 12"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync just now</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box source-synced">
                                <div class="source-content">
                                    <span class="source-eyebrow">Jira</span>
                                    <span class="source-name">AWESOME-972</span>
                                    <div class="source-footer">
                                        <div class="last-sync">
                                            <svg class="last-sync-icon synced-check-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="20 6 9 17 4 12"/>
                                            </svg>
                                            <span class="last-sync-text">Last sync just now</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="source-box add-source-box">
                                <div class="source-content">
                                    <span class="add-source-text">Add source</span>
                                    <svg class="add-icon large-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="12" y1="5" x2="12" y2="19"/>
                                        <line x1="5" y1="12" x2="19" y2="12"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="workflow-sidebar-right">
                    <h3 class="workflow-panel-title">Recommendations</h3>
                    <div class="recommendations-panel">
                        <div class="recommendation-card recommendation-accepted">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text">A highlight and a link to the slide deck of early wins (added to the project folder by Scruffy McData) would tell a great story.</p>
                                <button class="recommendation-action approve accepted">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        <div class="recommendation-card recommendation-accepted">
                            <div class="recommendation-row">
                                <svg class="recommendation-bulb" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <p class="recommendation-text">The Vice President of engineering's praise posted in Slack in #awesome-project-core might be worth quoting: 'The Awesome Project team's commitment to Open Source solutions is an inspiration for us all.'</p>
                                <button class="recommendation-action approve accepted">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                </button>
                                <button class="recommendation-action reject">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="18" y1="6" x2="6" y2="18"/>
                                        <line x1="6" y1="6" x2="18" y2="18"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};


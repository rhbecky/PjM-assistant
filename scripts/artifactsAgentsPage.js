// Artifacts and Agents page
const artifactsAgentsPage = {
    render: function(projectName = 'Awesome project') {
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create artifacts and agents page content
        const pageSection = document.createElement('div');
        pageSection.className = 'artifacts-agents-page';
        
        pageSection.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">${this.escapeHtml(projectName)}</h1>
                <p class="page-subtitle">Artifacts and agents <span class="workflow-pill workflow-pill-gray">Nexus</span></p>
            </div>
            
            <div class="artifacts-agents-panels">
                <div class="panel artifacts-panel">
                    <div class="panel-header">
                        <svg class="panel-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <polyline points="14 2 14 8 20 8"/>
                        </svg>
                        <h2 class="panel-title">Artifacts</h2>
                    </div>
                    <p class="panel-description">Edit artifacts you've <span class="text-green">already created</span> or add <span class="text-blue">new artifacts</span>.</p>
                    
                    <div class="panel-sections">
                        <div class="panel-section">
                            <h3 class="section-title">Project set-up</h3>
                            <div class="item-buttons">
                                <button class="item-button item-green">Discovery</button>
                                <button class="item-button item-green">Scope</button>
                                <button class="item-button item-green">Charter</button>
                                <button class="item-button item-green">RACI</button>
                            </div>
                        </div>
                        
                        <div class="panel-section">
                            <h3 class="section-title">Visual</h3>
                            <div class="item-buttons">
                                <button class="item-button item-green">Capacity</button>
                                <button class="item-button item-green">Timeline</button>
                                <button class="item-button item-blue">WBS</button>
                            </div>
                        </div>
                        
                        <div class="panel-section">
                            <h3 class="section-title">Post-project</h3>
                            <div class="item-buttons">
                                <button class="item-button item-blue">Retro plan</button>
                                <button class="item-button item-blue">Lessons learned</button>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="panel agents-panel">
                    <div class="panel-header">
                        <svg class="panel-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                        </svg>
                        <h2 class="panel-title">Agents</h2>
                    </div>
                    <p class="panel-description">Edit agents you've <span class="text-green">already created</span> or add <span class="text-blue">new agents</span>.</p>
                    
                    <div class="panel-sections">
                        <div class="panel-section">
                            <h3 class="section-title">Project set-up</h3>
                            <div class="item-buttons">
                                <button class="item-button item-green">Kickoff coach</button>
                                <button class="item-button item-green">Milestone architect</button>
                            </div>
                        </div>
                        
                        <div class="panel-section">
                            <h3 class="section-title">Ongoing</h3>
                            <div class="item-buttons">
                                <button class="item-button item-green">Risk analyzer</button>
                                <button class="item-button item-green">Agendas</button>
                                <button class="item-button item-green">Status</button>
                                <button class="item-button item-blue">Source pages</button>
                            </div>
                        </div>
                        
                        <div class="panel-section">
                            <h3 class="section-title">Automations</h3>
                            <div class="item-buttons">
                                <button class="item-button item-green">Overdue tickets</button>
                                <button class="item-button item-green">Bug finder</button>
                                <button class="item-button item-blue">Scope creep detector</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="assistant-suggestion">
                <div class="message assistant-message">
                    <div class="message-avatar ai-avatar ai-avatar-animated">
                        ${this.getAIAvatarSVG()}
                    </div>
                    <div class="message-content">
                        <div class="message-bubble assistant-bubble">
                            <span class="message-text">Would you like to create missing artifacts or agents, or work on tomorrow's stakeholder status update email? Either way, I can walk you through it step by step.</span>
                        </div>
                    </div>
                </div>
                
                <button class="suggestion-button" data-action="Status update email">
                    <span class="suggestion-button-text">Status update email</span>
                </button>
            </div>
        `;
        
        chatContainer.appendChild(pageSection);
        
        // Add click handler to suggestion button
        const suggestionButton = pageSection.querySelector('.suggestion-button');
        if (suggestionButton) {
            suggestionButton.addEventListener('click', () => {
                const action = suggestionButton.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Scroll to top to show the page
        setTimeout(() => {
            chatContainer.scrollTop = 0;
        }, 100);
    },
    
    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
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
    }
};


// Written Artifact Builder page
const artifactBuilder = {
    render: function(artifactType = 'Status update email') {
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create artifact builder page content
        const pageSection = document.createElement('div');
        pageSection.className = 'artifact-builder-page';
        
        // Determine header text based on artifact type
        let titleText, subtitleText;
        if (artifactType === 'Timeline') {
            titleText = 'Create artifact';
            subtitleText = 'Select a Timeline template';
        } else {
            titleText = 'Written artifact builder';
            subtitleText = 'Select a template';
        }
        
        // Determine template cards based on artifact type
        let templateCardsHTML = '';
        if (artifactType === 'Timeline') {
            templateCardsHTML = `
                <div class="template-card clickable-template-card" data-template="Migration timeline">
                    <div class="template-card-content">
                        <span class="template-status">Visual</span>
                        <h3 class="template-name">Migration timeline</h3>
                        <div class="template-footer">
                            <span class="template-project">Custom</span>
                            <svg class="template-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                    </div>
                </div>
                
                <div class="template-card">
                    <div class="template-card-content">
                        <span class="template-status">Visual</span>
                        <h3 class="template-name">Timeline</h3>
                        <div class="template-footer">
                            <span class="template-project">Nexus</span>
                            <svg class="template-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                    </div>
                </div>
                
                <div class="template-card">
                    <div class="template-card-content">
                        <span class="template-status">Visual</span>
                        <h3 class="template-name">Timeline / milestones</h3>
                        <div class="template-footer">
                            <span class="template-project">Axis</span>
                            <svg class="template-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                    </div>
                </div>
            `;
        } else {
            templateCardsHTML = `
                <div class="template-card clickable-template-card" data-template="Project stakeholders">
                    <div class="template-card-content">
                        <span class="template-status">Ongoing</span>
                        <h3 class="template-name">Project stakeholders</h3>
                        <div class="template-footer">
                            <span class="template-project">Agent</span>
                            <svg class="template-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                    </div>
                </div>
                
                <div class="template-card">
                    <div class="template-card-content">
                        <span class="template-status">Ongoing</span>
                        <h3 class="template-name">UXD all</h3>
                        <div class="template-footer">
                            <span class="template-project">Agent</span>
                            <svg class="template-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                    </div>
                </div>
                
                <div class="template-card">
                    <div class="template-card-content">
                        <span class="template-status">Ongoing</span>
                        <h3 class="template-name">Community members</h3>
                        <div class="template-footer">
                            <span class="template-project">Agent</span>
                            <svg class="template-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                    </div>
                </div>
            `;
        }
        
        pageSection.innerHTML = `
            <div class="builder-header">
                <h1 class="builder-title">${this.escapeHtml(titleText)}</h1>
                <p class="builder-subtitle">${this.escapeHtml(subtitleText)}</p>
            </div>
            
            <div class="builder-section">
                <h2 class="builder-section-title">${this.escapeHtml(artifactType)}</h2>
                
                <div class="template-cards-grid">
                    ${templateCardsHTML}
                </div>
            </div>
        `;
        
        chatContainer.appendChild(pageSection);
        
        // Add click handler to clickable card
        const clickableCard = pageSection.querySelector('.clickable-template-card');
        if (clickableCard) {
            clickableCard.addEventListener('click', () => {
                const template = clickableCard.getAttribute('data-template');
                if (template) {
                    app.handleCardClick(template);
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
    }
};


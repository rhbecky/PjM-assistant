// Create Artifact Landing Page
const artifactLandingPage = {
    render: function() {
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create artifact landing page content
        const pageSection = document.createElement('div');
        pageSection.className = 'artifact-landing-page';
        
        pageSection.innerHTML = `
            <div class="landing-header">
                <h1 class="landing-title">Create artifact</h1>
                <p class="landing-subtitle">Choose an artifact to begin</p>
            </div>
            
            <div class="browse-by-section">
                <span class="browse-by-label">Browse by</span>
                <div class="browse-tabs">
                    <button class="browse-tab active">Recommended</button>
                    <button class="browse-tab">Favorites</button>
                    <button class="browse-tab">Popular</button>
                    <button class="browse-tab">Project type</button>
                    <button class="browse-tab">Recent</button>
                    <button class="browse-tab">Latest</button>
                </div>
            </div>
            
            <div class="artifact-columns">
                <div class="artifact-column">
                    <h2 class="column-title">Favorites</h2>
                    <div class="artifact-cards-grid">
                        <div class="artifact-card clickable-artifact-card" data-artifact="Timeline">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Visual</span>
                                <h3 class="artifact-name">Timeline</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">3 templates</span>
                                    <svg class="artifact-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="artifact-card">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Project set-up</span>
                                <h3 class="artifact-name">Project charter</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">1 template</span>
                                    <svg class="artifact-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="artifact-card">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Project set-up</span>
                                <h3 class="artifact-name">RACI chart</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">2 templates</span>
                                    <svg class="artifact-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="artifact-card">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Post-project</span>
                                <h3 class="artifact-name">Lessons learned</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">1 template</span>
                                    <svg class="artifact-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                    <a href="#" class="column-view-all">View all</a>
                </div>
                
                <div class="artifact-column">
                    <h2 class="column-title">Popular</h2>
                    <div class="artifact-cards-grid">
                        <div class="artifact-card">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Project set-up</span>
                                <h3 class="artifact-name">Comms plan</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">4 templates</span>
                                    <svg class="artifact-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="artifact-card clickable-artifact-card" data-artifact="Timeline">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Visual</span>
                                <h3 class="artifact-name">Timeline / milestones</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">3 templates</span>
                                    <svg class="artifact-star filled" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="artifact-card">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Project set-up</span>
                                <h3 class="artifact-name">Project scope</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">2 templates</span>
                                    <svg class="artifact-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        
                        <div class="artifact-card">
                            <div class="artifact-card-content">
                                <span class="artifact-label">Visual</span>
                                <h3 class="artifact-name">Capacity overview</h3>
                                <div class="artifact-footer">
                                    <span class="artifact-count">2 templates</span>
                                    <svg class="artifact-star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                    <a href="#" class="column-view-all">View all</a>
                </div>
                
                <div class="artifact-column">
                    <h2 class="column-title">Recommendations</h2>
                    <div class="recommendations-box">
                        <div class="recommendation-item-landing">
                            <svg class="recommendation-icon" width="24" height="24" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                            <p class="recommendation-text-landing">Browse available artifacts and templates, or type in the chat and I'll help you find what you're looking for.</p>
                        </div>
                        
                        <div class="recommendation-item-landing">
                            <svg class="recommendation-icon" width="24" height="24" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                            <p class="recommendation-text-landing clickable-recommendation-text" data-action="Timeline">Would you like to create another timeline today? I can walk you through step by step like we did the last time.</p>
                        </div>
                        
                        <div class="recommendation-item-landing">
                            <svg class="recommendation-icon" width="24" height="24" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                            <p class="recommendation-text-landing">Use "Connected apps" under settings to manage your integrations with Jira, Google, Slack, Github, and more.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(pageSection);
        
        // Add click handlers to Timeline cards
        const timelineCards = pageSection.querySelectorAll('.clickable-artifact-card');
        timelineCards.forEach(card => {
            card.addEventListener('click', () => {
                const artifact = card.getAttribute('data-artifact');
                if (artifact) {
                    app.handleCardClick(artifact);
                }
            });
        });
        
        // Add click handler to clickable recommendation text
        const clickableRecommendation = pageSection.querySelector('.clickable-recommendation-text');
        if (clickableRecommendation) {
            clickableRecommendation.addEventListener('click', () => {
                const action = clickableRecommendation.getAttribute('data-action');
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
    }
};


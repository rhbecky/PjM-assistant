// Homepage content and interactions
const homepage = {
    render: function() {
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear any existing content
        chatContainer.innerHTML = '';
        
        // Create welcome section
        const welcomeSection = document.createElement('div');
        welcomeSection.className = 'homepage-content';
        
        welcomeSection.innerHTML = `
            <div class="welcome-section">
                <h1 class="welcome-title">Welcome back</h1>
                <p class="welcome-subtitle">Let's get started</p>
            </div>
            
            <div class="cards-grid">
                <div class="project-card clickable-card" data-action="Awesome project">
                    <div class="card-title blue-highlight">Awesome project</div>
                    <div class="card-content">
                        <svg class="card-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12 6 12 12 16 14"/>
                        </svg>
                        <span class="card-text">Progress 75%</span>
                    </div>
                </div>
                
                <div class="project-card">
                    <div class="card-title">Rad project</div>
                    <div class="card-content">
                        <svg class="card-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                            <line x1="9" y1="9" x2="9.01" y2="9"/>
                            <line x1="15" y1="9" x2="15.01" y2="9"/>
                        </svg>
                        <span class="card-text">Progress 100%</span>
                    </div>
                </div>
                
                <div class="project-card">
                    <div class="card-title">Start new project</div>
                    <div class="card-content card-content-centered">
                        <svg class="card-icon large-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </div>
                </div>
                
                <div class="project-card clickable-card" data-action="Create new artifact">
                    <div class="card-title">Create new artifact</div>
                    <div class="card-content card-content-centered">
                        <svg class="card-icon large-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(welcomeSection);
        
        // Add click handlers to clickable cards
        const clickableCards = welcomeSection.querySelectorAll('.clickable-card');
        clickableCards.forEach(card => {
            card.addEventListener('click', () => {
                const action = card.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        });
    }
};


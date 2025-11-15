// Chat interface functionality
const chat = {
    container: null,
    
    init: function() {
        this.container = document.getElementById('chatContainer');
    },
    
    // Add a user message bubble
    addUserMessage: function(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        
        messageDiv.innerHTML = `
            <div class="message-avatar user-avatar">
                <img src="user-avatar.png" alt="User" class="avatar-image">
            </div>
            <div class="message-content">
                <div class="message-bubble user-bubble">
                    <span class="message-text">${this.escapeHtml(text)}</span>
                </div>
            </div>
        `;
        
        this.container.appendChild(messageDiv);
        this.scrollToBottom();
        return messageDiv;
    },
    
    // Add an assistant message bubble
    addAssistantMessage: function(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant-message';
        
        // Generate unique ID for gradient
        const gradientId = `paint0_linear_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        
        messageDiv.innerHTML = `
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
                    <span class="message-text">${this.escapeHtml(text)}</span>
                </div>
            </div>
        `;
        
        this.container.appendChild(messageDiv);
        this.scrollToBottom();
        return messageDiv;
    },
    
    // Clear chat container
    clear: function() {
        if (this.container) {
            this.container.innerHTML = '';
        }
    },
    
    // Scroll to bottom of chat
    scrollToBottom: function() {
        if (this.container) {
            setTimeout(() => {
                this.container.scrollTop = this.container.scrollHeight;
            }, 100);
        }
    },
    
    // Escape HTML to prevent XSS
    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};


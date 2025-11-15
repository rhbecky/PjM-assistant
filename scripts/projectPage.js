// Project dashboard page
const projectPage = {
    render: function(projectName) {
        const chatContainer = document.getElementById('chatContainer');
        
        // Clear existing content
        chatContainer.innerHTML = '';
        
        // Create project dashboard content
        const dashboardSection = document.createElement('div');
        dashboardSection.className = 'project-dashboard';
        
        dashboardSection.innerHTML = `
            <div class="dashboard-header">
                <div class="dashboard-title-section">
                    <h1 class="dashboard-title">${this.escapeHtml(projectName)} dashboard</h1>
                    <a href="#" class="customize-link">
                        Customize
                        <svg class="customize-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#92C5F9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                        </svg>
                    </a>
                </div>
                <p class="project-template">Project template: <span class="workflow-pill workflow-pill-gray">Nexus</span></p>
                
                <div class="project-health-section">
                    <div class="project-progress-layout">
                        <div class="progress-label-column">
                            <span class="health-label">Jira progress</span>
                        </div>
                        <div class="progress-bar-column">
                            <div class="progress-bar-wrapper">
                                <div class="progress-bar-container">
                                    <div class="progress-segment progress-todo" style="width: 5%"></div>
                                    <div class="progress-segment progress-in-progress" style="width: 20%"></div>
                                    <div class="progress-segment progress-done" style="width: 75%"></div>
                                </div>
                                <div class="progress-labels">
                                    <span class="progress-label" style="width: 5%">5% To Do</span>
                                    <span class="progress-label" style="width: 20%">20% In Progress</span>
                                    <span class="progress-label" style="width: 75%">75% Done</span>
                                </div>
                            </div>
                        </div>
                        <div class="progress-link-column">
                            <a href="#" class="view-more-link">View more stats</a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="dashboard-columns">
                <div class="dashboard-column">
                    <h2 class="dashboard-card-title">Last week's burndown</h2>
                    <div class="dashboard-card">
                        <div class="chart-container">
                            <svg class="burndown-chart" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                                <!-- Grid lines -->
                                <defs>
                                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#333333" stroke-width="1" stroke-dasharray="2,2"/>
                                    </pattern>
                                </defs>
                                <rect width="400" height="200" fill="url(#grid)"/>
                                
                                <!-- Red line (actual) -->
                                <polyline points="20,30 60,50 100,40 140,60 180,50 220,70 260,60 300,80 340,70 380,90" 
                                    fill="none" stroke="#FF4444" stroke-width="2"/>
                                
                                <!-- Yellow line (ideal) -->
                                <polyline points="20,20 60,35 100,50 140,65 180,80 220,95 260,110 300,125 340,140 380,155" 
                                    fill="none" stroke="#F0AB00" stroke-width="2"/>
                            </svg>
                        </div>
                        <p class="chart-description">Actual progress is tracking slightly behind the ideal burndown. Consider reviewing scope or adjusting sprint capacity.</p>
                    </div>
                </div>
                
                <div class="dashboard-column">
                    <h2 class="dashboard-card-title">Artifacts and agents</h2>
                    <div class="dashboard-card">
                        <div class="artifacts-section">
                            <h3 class="section-subtitle">
                                <svg class="card-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                    <polyline points="14 2 14 8 20 8"/>
                                </svg>
                                Artifacts
                            </h3>
                            <div class="progress-item">
                                <p class="progress-text">You've created <strong>6 of 9</strong> artifacts for this project so far.</p>
                                <div class="progress-bar-container small">
                                    <div class="progress-segment progress-blue" style="width: 33.33%"></div>
                                    <div class="progress-segment progress-green" style="width: 66.67%"></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="agents-section">
                            <h3 class="section-subtitle">
                                <svg class="card-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                                </svg>
                                Agents
                            </h3>
                            <div class="progress-item">
                                <p class="progress-text">You've created <strong>7 of 9</strong> agents for this project so far.</p>
                                <div class="progress-bar-container small">
                                    <div class="progress-segment progress-blue" style="width: 22.22%"></div>
                                    <div class="progress-segment progress-green" style="width: 77.78%"></div>
                                </div>
                            </div>
                        </div>
                        
                        <a href="#" class="view-all-link clickable-link" data-action="View all artifacts and agents for this project template">View all artifacts and agents for this project template</a>
                    </div>
                </div>
                
                <div class="dashboard-column">
                    <h2 class="dashboard-card-title">Recommendations</h2>
                    <div class="dashboard-card">
                        <ul class="recommendations-list">
                            <li class="recommendation-item">
                                <svg class="recommendation-icon" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <span class="clickable-recommendation" data-action="Draft and schedule the next stakeholder status update email with the latest from Slack, Jira, and Gemini meeting notes.">Draft and schedule the next stakeholder status update email with the latest from Slack, Jira, and Gemini meeting notes.</span>
                            </li>
                            <li class="recommendation-item">
                                <svg class="recommendation-icon" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <span>Start planning the retrospective - invite participants, schedule activities, and generate a Miro board.</span>
                            </li>
                            <li class="recommendation-item">
                                <svg class="recommendation-icon" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M18.0002 13.5C16.8752 14.625 16.8752 16.875 16.8752 18C16.8752 19.125 15.7502 19.125 15.7502 19.125H11.2502C11.2502 19.125 10.1252 19.125 10.1252 18C10.1252 16.875 10.1252 14.625 9.00017 13.5C6.38338 10.8832 6.09116 6.86307 8.7272 4.22703C11.3632 1.59099 15.6371 1.59099 18.2731 4.22703C20.9092 6.86307 20.7079 10.7923 18.0002 13.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    <path d="M11.25 23.625H15.75" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                                <span>Add an automation that tracks resource capacity across Jira projects so no one is overscheduled.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="automations-section">
                <h2 class="automations-title">Automations</h2>
                <table class="automations-table">
                    <thead>
                        <tr>
                            <th>Automation Name</th>
                            <th>Apps</th>
                            <th>Trigger</th>
                            <th>Frequency</th>
                            <th>Last Run</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><a href="#" class="automation-name-link">Weekly Status Summary to Slack</a></td>
                            <td>
                                <div class="apps-cell">
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 23.33 23.2" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M12.07.09l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M6.03,6.12l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M0,12.15l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Jira</div>
                                        </div>
                                    </div>
                                    <span class="app-separator">•</span>
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 24 21.03" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M23.83,13.57c-2.15-3.71-4.29-7.43-6.43-11.14-.4-.7-.82-1.38-1.24-2.07C16,.1,15.77,0,15.45,0c-1.21.02-2.42.02-3.64.02-1.06,0-2.13,0-3.19-.03-.43,0-.69.17-.9.54-1.83,3.19-3.68,6.37-5.51,9.56-.75,1.31-1.48,2.63-2.21,3.94v.28c.08.14.17.28.25.42,1.05,1.85,2.11,3.71,3.16,5.56.1.18.22.36.35.51.07.08.19.14.3.16.16.04.32.05.49.05,5.02,0,10.04,0,15.06,0,.38,0,.63-.15.82-.48.53-.96,1.07-1.91,1.61-2.86.6-1.04,1.2-2.06,1.81-3.09.21-.35.18-.67-.03-1.03ZM4.45,18.54c-.04.07-.09.14-.15.23-.21-.37-.41-.71-.61-1.06-.65-1.14-1.31-2.28-1.96-3.41-.08-.13-.09-.22,0-.36,2.21-3.82,4.42-7.64,6.63-11.46.03-.05.07-.1.12-.19.9,1.53,1.79,3.02,2.66,4.52.04.07.02.21-.02.29-1.43,2.47-2.88,4.94-4.32,7.41-.78,1.34-1.56,2.69-2.34,4.03ZM12.08,8.38c.97,1.68,1.93,3.33,2.89,4.99h-5.82c.98-1.68,1.94-3.32,2.92-4.99ZM21.86,15.05c-.82,1.44-1.65,2.87-2.47,4.31-.07.12-.15.17-.29.17-4.41,0-8.82,0-13.23,0-.06,0-.12,0-.21,0,.04-.08.07-.14.1-.2.82-1.42,1.63-2.84,2.45-4.27.07-.12.13-.18.29-.18,4.44,0,8.88,0,13.32.01.03,0,.06,0,.12.01-.03.06-.05.12-.07.17ZM19,13.35c-.7,0-1.41.02-2.11.01-.09,0-.23-.07-.27-.15-2.24-3.83-4.47-7.66-6.7-11.5-.03-.05-.06-.11-.1-.19.06,0,.11-.02.16-.02,1.66,0,3.31,0,4.97,0,.09,0,.21.06.26.13,2.23,3.85,4.46,7.71,6.68,11.56.02.03.03.05.06.13-1.01,0-1.98,0-2.95,0Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Google Drive</div>
                                        </div>
                                    </div>
                                    <span class="app-separator">•</span>
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M31 24c-2.757 0-5-2.243-5-5V7c0-2.757 2.243-5 5-5s5 2.243 5 5v12C36 21.757 33.757 24 31 24zM43 24h-4c-.553 0-1-.447-1-1v-4c0-2.757 2.243-5 5-5s5 2.243 5 5S45.757 24 43 24zM19 24H7c-2.757 0-5-2.243-5-5s2.243-5 5-5h12c2.757 0 5 2.243 5 5S21.757 24 19 24zM23 12h-4c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5v4C24 11.553 23.553 12 23 12zM19 48c-2.757 0-5-2.243-5-5V31c0-2.757 2.243-5 5-5s5 2.243 5 5v12C24 45.757 21.757 48 19 48zM7 36c-2.757 0-5-2.243-5-5s2.243-5 5-5h4c.553 0 1 .447 1 1v4C12 33.757 9.757 36 7 36zM43 36H31c-2.757 0-5-2.243-5-5s2.243-5 5-5h12c2.757 0 5 2.243 5 5S45.757 36 43 36zM31 48c-2.757 0-5-2.243-5-5v-4c0-.553.447-1 1-1h4c2.757 0 5 2.243 5 5S33.757 48 31 48z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Slack</div>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>Scheduled</td>
                            <td>Fridays at 4:00 PM</td>
                            <td>
                                <div class="last-run-cell">
                                    <svg class="status-icon status-success" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                    <span>Yesterday 4:00 PM</span>
                                </div>
                            </td>
                            <td>
                                <div class="actions-cell">
                                    <a href="#" class="automation-action-link">Run</a>
                                    <span class="action-separator">•</span>
                                    <a href="#" class="automation-action-link">Disable</a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="#" class="automation-name-link">Meeting Notes → Jira Tasks</a></td>
                            <td>
                                <div class="apps-cell">
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 24 21.03" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M23.83,13.57c-2.15-3.71-4.29-7.43-6.43-11.14-.4-.7-.82-1.38-1.24-2.07C16,.1,15.77,0,15.45,0c-1.21.02-2.42.02-3.64.02-1.06,0-2.13,0-3.19-.03-.43,0-.69.17-.9.54-1.83,3.19-3.68,6.37-5.51,9.56-.75,1.31-1.48,2.63-2.21,3.94v.28c.08.14.17.28.25.42,1.05,1.85,2.11,3.71,3.16,5.56.1.18.22.36.35.51.07.08.19.14.3.16.16.04.32.05.49.05,5.02,0,10.04,0,15.06,0,.38,0,.63-.15.82-.48.53-.96,1.07-1.91,1.61-2.86.6-1.04,1.2-2.06,1.81-3.09.21-.35.18-.67-.03-1.03ZM4.45,18.54c-.04.07-.09.14-.15.23-.21-.37-.41-.71-.61-1.06-.65-1.14-1.31-2.28-1.96-3.41-.08-.13-.09-.22,0-.36,2.21-3.82,4.42-7.64,6.63-11.46.03-.05.07-.1.12-.19.9,1.53,1.79,3.02,2.66,4.52.04.07.02.21-.02.29-1.43,2.47-2.88,4.94-4.32,7.41-.78,1.34-1.56,2.69-2.34,4.03ZM12.08,8.38c.97,1.68,1.93,3.33,2.89,4.99h-5.82c.98-1.68,1.94-3.32,2.92-4.99ZM21.86,15.05c-.82,1.44-1.65,2.87-2.47,4.31-.07.12-.15.17-.29.17-4.41,0-8.82,0-13.23,0-.06,0-.12,0-.21,0,.04-.08.07-.14.1-.2.82-1.42,1.63-2.84,2.45-4.27.07-.12.13-.18.29-.18,4.44,0,8.88,0,13.32.01.03,0,.06,0,.12.01-.03.06-.05.12-.07.17ZM19,13.35c-.7,0-1.41.02-2.11.01-.09,0-.23-.07-.27-.15-2.24-3.83-4.47-7.66-6.7-11.5-.03-.05-.06-.11-.1-.19.06,0,.11-.02.16-.02,1.66,0,3.31,0,4.97,0,.09,0,.21.06.26.13,2.23,3.85,4.46,7.71,6.68,11.56.02.03.03.05.06.13-1.01,0-1.98,0-2.95,0Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Google Drive</div>
                                        </div>
                                    </div>
                                    <span class="app-separator">•</span>
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 23.33 23.2" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M12.07.09l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M6.03,6.12l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M0,12.15l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Jira</div>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>On new meeting notes</td>
                            <td>N/A</td>
                            <td>
                                <div class="last-run-cell">
                                    <svg class="status-icon status-success" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                    <span>Today 10:13 AM</span>
                                </div>
                            </td>
                            <td>
                                <div class="actions-cell">
                                    <a href="#" class="automation-action-link">Run</a>
                                    <span class="action-separator">•</span>
                                    <a href="#" class="automation-action-link">Disable</a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="#" class="automation-name-link">Unassigned Ticket Reminder</a></td>
                            <td>
                                <div class="apps-cell">
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 23.33 23.2" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M12.07.09l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M6.03,6.12l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M0,12.15l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Jira</div>
                                        </div>
                                    </div>
                                    <span class="app-separator">•</span>
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M31 24c-2.757 0-5-2.243-5-5V7c0-2.757 2.243-5 5-5s5 2.243 5 5v12C36 21.757 33.757 24 31 24zM43 24h-4c-.553 0-1-.447-1-1v-4c0-2.757 2.243-5 5-5s5 2.243 5 5S45.757 24 43 24zM19 24H7c-2.757 0-5-2.243-5-5s2.243-5 5-5h12c2.757 0 5 2.243 5 5S21.757 24 19 24zM23 12h-4c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5v4C24 11.553 23.553 12 23 12zM19 48c-2.757 0-5-2.243-5-5V31c0-2.757 2.243-5 5-5s5 2.243 5 5v12C24 45.757 21.757 48 19 48zM7 36c-2.757 0-5-2.243-5-5s2.243-5 5-5h4c.553 0 1 .447 1 1v4C12 33.757 9.757 36 7 36zM43 36H31c-2.757 0-5-2.243-5-5s2.243-5 5-5h12c2.757 0 5 2.243 5 5S45.757 36 43 36zM31 48c-2.757 0-5-2.243-5-5v-4c0-.553.447-1 1-1h4c2.757 0 5 2.243 5 5S33.757 48 31 48z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Slack</div>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>Scheduled</td>
                            <td>Daily at 9:00 AM</td>
                            <td>
                                <div class="last-run-cell">
                                    <div class="error-icon-wrapper">
                                        <svg class="status-icon status-error" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                            <circle cx="12" cy="12" r="10"/>
                                            <line x1="12" y1="8" x2="12" y2="12"/>
                                            <line x1="12" y1="16" x2="12.01" y2="16"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">
                                                Slack authentication expired. Click 'Fix' to reconnect and restore this automation.
                                            </div>
                                        </div>
                                    </div>
                                    <span>Failed (Slack auth)</span>
                                </div>
                            </td>
                            <td>
                                <div class="actions-cell">
                                    <a href="#" class="automation-action-link">Fix</a>
                                    <span class="action-separator">•</span>
                                    <a href="#" class="automation-action-link">Disable</a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="#" class="automation-name-link">Executive Update Draft</a></td>
                            <td>
                                <div class="apps-cell">
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 23.33 23.2" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M12.07.09l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M6.03,6.12l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M0,12.15l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Jira</div>
                                        </div>
                                    </div>
                                    <span class="app-separator">•</span>
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 24 21.03" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M23.83,13.57c-2.15-3.71-4.29-7.43-6.43-11.14-.4-.7-.82-1.38-1.24-2.07C16,.1,15.77,0,15.45,0c-1.21.02-2.42.02-3.64.02-1.06,0-2.13,0-3.19-.03-.43,0-.69.17-.9.54-1.83,3.19-3.68,6.37-5.51,9.56-.75,1.31-1.48,2.63-2.21,3.94v.28c.08.14.17.28.25.42,1.05,1.85,2.11,3.71,3.16,5.56.1.18.22.36.35.51.07.08.19.14.3.16.16.04.32.05.49.05,5.02,0,10.04,0,15.06,0,.38,0,.63-.15.82-.48.53-.96,1.07-1.91,1.61-2.86.6-1.04,1.2-2.06,1.81-3.09.21-.35.18-.67-.03-1.03ZM4.45,18.54c-.04.07-.09.14-.15.23-.21-.37-.41-.71-.61-1.06-.65-1.14-1.31-2.28-1.96-3.41-.08-.13-.09-.22,0-.36,2.21-3.82,4.42-7.64,6.63-11.46.03-.05.07-.1.12-.19.9,1.53,1.79,3.02,2.66,4.52.04.07.02.21-.02.29-1.43,2.47-2.88,4.94-4.32,7.41-.78,1.34-1.56,2.69-2.34,4.03ZM12.08,8.38c.97,1.68,1.93,3.33,2.89,4.99h-5.82c.98-1.68,1.94-3.32,2.92-4.99ZM21.86,15.05c-.82,1.44-1.65,2.87-2.47,4.31-.07.12-.15.17-.29.17-4.41,0-8.82,0-13.23,0-.06,0-.12,0-.21,0,.04-.08.07-.14.1-.2.82-1.42,1.63-2.84,2.45-4.27.07-.12.13-.18.29-.18,4.44,0,8.88,0,13.32.01.03,0,.06,0,.12.01-.03.06-.05.12-.07.17ZM19,13.35c-.7,0-1.41.02-2.11.01-.09,0-.23-.07-.27-.15-2.24-3.83-4.47-7.66-6.7-11.5-.03-.05-.06-.11-.1-.19.06,0,.11-.02.16-.02,1.66,0,3.31,0,4.97,0,.09,0,.21.06.26.13,2.23,3.85,4.46,7.71,6.68,11.56.02.03.03.05.06.13-1.01,0-1.98,0-2.95,0Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Google Drive</div>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>Manual</td>
                            <td>On request</td>
                            <td>
                                <div class="last-run-cell">
                                    <svg class="status-icon status-neutral" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"/>
                                    </svg>
                                    <span>Never run</span>
                                </div>
                            </td>
                            <td>
                                <div class="actions-cell">
                                    <a href="#" class="automation-action-link">Run</a>
                                    <span class="action-separator">•</span>
                                    <a href="#" class="automation-action-link">Delete</a>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="#" class="automation-name-link">Scope Creep Watcher</a></td>
                            <td>
                                <div class="apps-cell">
                                    <div class="app-icon-wrapper">
                                        <svg class="app-icon" width="16" height="16" viewBox="0 0 23.33 23.2" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#FFFFFF" d="M12.07.09l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M6.03,6.12l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                            <path fill="#FFFFFF" d="M0,12.15l8.75-.03s1.86-.2,2.21.15c.45.45.27,2.51.27,2.51l-.06,8.41c-3.49.18-5.45-3.76-4.63-6.42-2.45.58-6.42-.76-6.54-4.63Z"/>
                                        </svg>
                                        <div class="tooltip">
                                            <div class="tooltip-content">Jira</div>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td>Issue updated</td>
                            <td>Continuous</td>
                            <td>
                                <div class="last-run-cell">
                                    <svg class="status-icon status-success" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="20 6 9 17 4 12"/>
                                    </svg>
                                    <span>Today 2:41 PM</span>
                                </div>
                            </td>
                            <td>
                                <div class="actions-cell">
                                    <a href="#" class="automation-action-link">Disable</a>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="assistant-suggestion">
                <div class="message assistant-message">
                    <div class="message-avatar ai-avatar ai-avatar-animated">
                        ${this.getAIAvatarSVG()}
                    </div>
                    <div class="message-content">
                        <div class="message-bubble assistant-bubble">
                            <span class="message-text">Would you like to see what artifacts and agents haven't been created yet? I can show you a list.</span>
                        </div>
                    </div>
                </div>
                
                <button class="suggestion-button" data-action="View all artifacts and agents for this project template">
                    <span class="suggestion-button-text">View all</span>
                </button>
            </div>
        `;
        
        chatContainer.appendChild(dashboardSection);
        
        // Add click handler to view all link
        const viewAllLink = dashboardSection.querySelector('.clickable-link');
        if (viewAllLink) {
            viewAllLink.addEventListener('click', (e) => {
                e.preventDefault();
                const action = viewAllLink.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Add click handler to clickable recommendation
        const clickableRecommendation = dashboardSection.querySelector('.clickable-recommendation');
        if (clickableRecommendation) {
            clickableRecommendation.style.cursor = 'pointer';
            clickableRecommendation.addEventListener('click', () => {
                const action = clickableRecommendation.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Add click handler to suggestion button
        const suggestionButton = dashboardSection.querySelector('.suggestion-button');
        if (suggestionButton) {
            suggestionButton.addEventListener('click', () => {
                const action = suggestionButton.getAttribute('data-action');
                if (action) {
                    app.handleCardClick(action);
                }
            });
        }
        
        // Scroll to top to show the dashboard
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


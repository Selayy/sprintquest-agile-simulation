/* ============================================
   SprintQuest v3.0 – Multi-Phase Scrum Simulation
   State management, UI binding & all game systems
   ============================================ */

// ============================================
// TEAM MEMBERS
// 5-person Scrum team with roles, personalities & CSS classes
// ============================================
const TEAM_MEMBERS = [
    {
        id: 'pm',
        name: 'You',
        role: 'Product Owner',
        charClass: 'char-hero',
        personality: 'Decisive leader who keeps the team aligned with stakeholder goals.',
        skillBonus: 'leadership'
    },
    {
        id: 'sm',
        name: 'Priya Sharma',
        role: 'Scrum Master',
        charClass: 'char-master',
        personality: 'Calm facilitator who removes blockers and protects the team from distractions.',
        skillBonus: 'facilitation'
    },
    {
        id: 'senior-dev',
        name: 'Marcus Chen',
        role: 'Senior Developer',
        charClass: 'char-dev',
        personality: 'Experienced architect who mentors juniors but can be opinionated about tech choices.',
        skillBonus: 'architecture'
    },
    {
        id: 'junior-dev',
        name: 'Aisha Okafor',
        role: 'Junior Developer',
        charClass: 'char-dev',
        personality: 'Eager learner with fresh ideas, but sometimes underestimates complexity.',
        skillBonus: 'enthusiasm'
    },
    {
        id: 'qa',
        name: 'Tom Reeves',
        role: 'QA Engineer',
        charClass: 'char-master',
        personality: 'Detail-oriented tester who catches edge cases others miss.',
        skillBonus: 'quality'
    },
    {
        id: 'analyst',
        name: 'Selene Park',
        role: 'Business Analyst',
        charClass: 'char-master',
        personality: 'Sharp analytical thinker who translates stakeholder needs into clear requirements.',
        skillBonus: 'analysis'
    }
];

// ============================================
// USER STORIES
// Richer task data with acceptance criteria, story points, and categories
// ============================================
const CLOUDSYNC_STORIES = [
    {
        id: 'story-1',
        title: 'User Authentication',
        description: 'As a user, I want to log in securely so that my data is protected.',
        acceptanceCriteria: [
            'JWT-based login and logout works',
            'Password hashing with bcrypt',
            'Session timeout after 30 minutes'
        ],
        storyPoints: 8,
        cost: 12000,
        category: 'Security',
        xpReward: 30,
        dependencies: [],
        subtasks: [
            { id: 'st-1a', name: 'Requirements analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'st-1b', name: 'Backend auth logic', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'st-1c', name: 'Login UI forms', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-1d', name: 'Security testing', type: 'test', points: 2, bestFit: 'qa' },
            { id: 'st-1e', name: 'Code review', type: 'review', points: 1, bestFit: 'senior-dev' }
        ]
    },
    {
        id: 'story-2',
        title: 'Database Schema',
        description: 'As a developer, I want a well-structured database so that queries are efficient.',
        acceptanceCriteria: [
            'ER diagram documented',
            'All core entities have proper relationships',
            'Indexes on frequently queried columns'
        ],
        storyPoints: 5,
        cost: 8000,
        category: 'Backend',
        xpReward: 20,
        dependencies: [],
        subtasks: [
            { id: 'st-2a', name: 'Schema design', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-2b', name: 'Migration scripts', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-2c', name: 'Performance testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-3',
        title: 'REST API Endpoints',
        description: 'As a frontend developer, I want RESTful endpoints so that the UI can communicate with the backend.',
        acceptanceCriteria: [
            'CRUD operations for all resources',
            'Proper HTTP status codes',
            'Input validation on all endpoints'
        ],
        storyPoints: 13,
        cost: 15000,
        category: 'Backend',
        xpReward: 35,
        dependencies: ['story-2'],
        subtasks: [
            { id: 'st-3a', name: 'API requirements mapping', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'st-3b', name: 'API architecture', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'st-3c', name: 'Endpoint implementation', type: 'dev', points: 5, bestFit: 'senior-dev' },
            { id: 'st-3d', name: 'Input validation', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-3e', name: 'Integration tests', type: 'test', points: 2, bestFit: 'qa' },
            { id: 'st-3f', name: 'Code review', type: 'review', points: 1, bestFit: 'sm' }
        ]
    },
    {
        id: 'story-4',
        title: 'Dashboard UI',
        description: 'As a user, I want a clear dashboard so that I can see my project status at a glance.',
        acceptanceCriteria: [
            'Responsive layout works on mobile and desktop',
            'Key metrics displayed with visual indicators',
            'Navigation is intuitive'
        ],
        storyPoints: 5,
        cost: 5000,
        category: 'Frontend',
        xpReward: 15,
        dependencies: ['story-3'],
        subtasks: [
            { id: 'st-4a', name: 'UX requirements gathering', type: 'analysis', points: 1, bestFit: 'analyst' },
            { id: 'st-4b', name: 'UI component design', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-4c', name: 'API integration', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-4d', name: 'Responsive testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-5',
        title: 'Automated Test Suite',
        description: 'As a QA engineer, I want automated tests so that regressions are caught early.',
        acceptanceCriteria: [
            '80%+ code coverage on critical paths',
            'Integration tests for API endpoints',
            'Tests run in CI pipeline'
        ],
        storyPoints: 8,
        cost: 10000,
        category: 'Quality',
        xpReward: 25,
        dependencies: ['story-3'],
        subtasks: [
            { id: 'st-5a', name: 'Test framework setup', type: 'dev', points: 2, bestFit: 'qa' },
            { id: 'st-5b', name: 'Unit tests', type: 'test', points: 3, bestFit: 'qa' },
            { id: 'st-5c', name: 'Integration tests', type: 'test', points: 2, bestFit: 'qa' },
            { id: 'st-5d', name: 'CI integration', type: 'dev', points: 1, bestFit: 'senior-dev' }
        ]
    },
    {
        id: 'story-6',
        title: 'CI/CD Pipeline',
        description: 'As a DevOps engineer, I want automated deployment so that releases are reliable.',
        acceptanceCriteria: [
            'Build triggers on every PR',
            'Automated deployment to staging',
            'Rollback capability'
        ],
        storyPoints: 5,
        cost: 9000,
        category: 'DevOps',
        xpReward: 22,
        dependencies: [],
        subtasks: [
            { id: 'st-6a', name: 'Pipeline configuration', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-6b', name: 'Deploy scripts', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-6c', name: 'Rollback testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-7',
        title: 'Performance Optimisation',
        description: 'As a user, I want the app to load quickly so that I am not frustrated by delays.',
        acceptanceCriteria: [
            'Page load under 2 seconds',
            'Database queries under 100ms',
            'Lazy loading for non-critical assets'
        ],
        storyPoints: 8,
        cost: 11000,
        category: 'Backend',
        xpReward: 28,
        dependencies: ['story-3', 'story-2'],
        subtasks: [
            { id: 'st-7a', name: 'Performance profiling', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-7b', name: 'Query optimisation', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'st-7c', name: 'Frontend lazy loading', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-7d', name: 'Load testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-8',
        title: 'Security Audit',
        description: 'As a stakeholder, I want a security review so that we meet compliance standards.',
        acceptanceCriteria: [
            'Vulnerability scan completed',
            'All critical findings patched',
            'Security report delivered to stakeholders'
        ],
        storyPoints: 8,
        cost: 14000,
        category: 'Security',
        xpReward: 32,
        dependencies: ['story-1'],
        subtasks: [
            { id: 'st-8a', name: 'Compliance requirements', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'st-8b', name: 'Vulnerability scanning', type: 'test', points: 2, bestFit: 'qa' },
            { id: 'st-8c', name: 'Patch vulnerabilities', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'st-8d', name: 'Security report', type: 'review', points: 2, bestFit: 'sm' },
            { id: 'st-8e', name: 'Stakeholder sign-off', type: 'review', points: 1, bestFit: 'sm' }
        ]
    },
    {
        id: 'story-9',
        title: 'Stakeholder Demo',
        description: 'As a PM, I want a demo environment so that stakeholders can review progress.',
        acceptanceCriteria: [
            'Demo environment deployed',
            'Walkthrough script prepared',
            'Feedback collection mechanism in place'
        ],
        storyPoints: 3,
        cost: 4000,
        category: 'Delivery',
        xpReward: 12,
        dependencies: ['story-6'],
        subtasks: [
            { id: 'st-9a', name: 'Environment setup', type: 'dev', points: 1, bestFit: 'senior-dev' },
            { id: 'st-9b', name: 'Demo script', type: 'review', points: 1, bestFit: 'sm' },
            { id: 'st-9c', name: 'Smoke testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-10',
        title: 'Technical Documentation',
        description: 'As a new team member, I want clear documentation so that I can onboard quickly.',
        acceptanceCriteria: [
            'API documentation auto-generated',
            'Architecture decision records written',
            'Onboarding guide for new developers'
        ],
        storyPoints: 3,
        cost: 6000,
        category: 'Delivery',
        xpReward: 18,
        dependencies: [],
        subtasks: [
            { id: 'st-10a', name: 'API docs generation', type: 'dev', points: 1, bestFit: 'senior-dev' },
            { id: 'st-10b', name: 'Architecture docs', type: 'review', points: 1, bestFit: 'senior-dev' },
            { id: 'st-10c', name: 'Onboarding guide', type: 'review', points: 1, bestFit: 'sm' }
        ]
    },
    {
        id: 'story-11',
        title: 'Real-time Notifications',
        description: 'As a user, I want real-time alerts so that I am informed of important changes immediately.',
        acceptanceCriteria: [
            'WebSocket connection for live updates',
            'Notification preferences configurable',
            'Push notifications on mobile'
        ],
        storyPoints: 8,
        cost: 13000,
        category: 'Frontend',
        xpReward: 30,
        dependencies: ['story-3'],
        subtasks: [
            { id: 'st-11a', name: 'Notification rules analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'st-11b', name: 'WebSocket server', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'st-11c', name: 'Notification UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-11d', name: 'Preference settings', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-11e', name: 'E2E testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-12',
        title: 'File Upload System',
        description: 'As a user, I want to upload files so that I can share documents with my team.',
        acceptanceCriteria: [
            'Drag-and-drop upload interface',
            'File size validation (max 50MB)',
            'Cloud storage integration'
        ],
        storyPoints: 5,
        cost: 7000,
        category: 'Frontend',
        xpReward: 20,
        dependencies: ['story-3'],
        subtasks: [
            { id: 'st-12a', name: 'Upload UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-12b', name: 'Storage backend', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-12c', name: 'Validation & testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-13',
        title: 'User Role Management',
        description: 'As an admin, I want role-based access so that permissions are properly enforced.',
        acceptanceCriteria: [
            'Admin, Editor, Viewer roles defined',
            'Permission checks on all endpoints',
            'Role assignment UI for admins'
        ],
        storyPoints: 8,
        cost: 10000,
        category: 'Security',
        xpReward: 26,
        dependencies: ['story-1'],
        subtasks: [
            { id: 'st-13a', name: 'Access control analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'st-13b', name: 'Role system design', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-13c', name: 'Permission middleware', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'st-13d', name: 'Admin UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-13e', name: 'Permission testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-14',
        title: 'Search and Filtering',
        description: 'As a user, I want to search and filter content so that I can find what I need quickly.',
        acceptanceCriteria: [
            'Full-text search across all resources',
            'Filter by date, status, and category',
            'Search results load in under 500ms'
        ],
        storyPoints: 5,
        cost: 8000,
        category: 'Frontend',
        xpReward: 18,
        dependencies: ['story-2'],
        subtasks: [
            { id: 'st-14a', name: 'Search indexing', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'st-14b', name: 'Filter UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'st-14c', name: 'Performance testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'story-15',
        title: 'Data Export',
        description: 'As a manager, I want to export reports so that I can share progress with the board.',
        acceptanceCriteria: [
            'Export to CSV and PDF formats',
            'Scheduled report generation',
            'Email delivery option'
        ],
        storyPoints: 3,
        cost: 5000,
        category: 'Delivery',
        xpReward: 14,
        dependencies: ['story-3'],
        subtasks: [
            { id: 'st-15a', name: 'Report format analysis', type: 'analysis', points: 1, bestFit: 'analyst' },
            { id: 'st-15b', name: 'Export logic', type: 'dev', points: 1, bestFit: 'junior-dev' },
            { id: 'st-15c', name: 'PDF generation', type: 'dev', points: 1, bestFit: 'junior-dev' },
            { id: 'st-15d', name: 'Format testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    }
];

// ============================================
// MOBILE HEALTH APP STORIES
// ============================================
const HEALTHAPP_STORIES = [
    {
        id: 'h-story-1', title: 'Patient Registration',
        description: 'As a patient, I want to create an account so that I can access my health records.',
        acceptanceCriteria: ['Identity verification via NHS number', 'Email and phone number validated', 'GDPR consent collected before data storage'],
        storyPoints: 8, cost: 12000, category: 'Security', xpReward: 30, dependencies: [],
        subtasks: [
            { id: 'h-st-1a', name: 'Registration flow analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-1b', name: 'Identity verification API', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-1c', name: 'Registration UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-1d', name: 'Data protection testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-2', title: 'Encrypted Health Records',
        description: 'As a patient, I want my medical records encrypted so that my data is protected.',
        acceptanceCriteria: ['AES-256 encryption at rest', 'TLS 1.3 in transit', 'Audit trail for all data access'],
        storyPoints: 13, cost: 18000, category: 'Security', xpReward: 40, dependencies: ['h-story-1'],
        subtasks: [
            { id: 'h-st-2a', name: 'Encryption architecture', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-2b', name: 'Key management system', type: 'dev', points: 4, bestFit: 'senior-dev' },
            { id: 'h-st-2c', name: 'Audit logging', type: 'dev', points: 3, bestFit: 'junior-dev' },
            { id: 'h-st-2d', name: 'Penetration testing', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-3', title: 'Appointment Booking',
        description: 'As a patient, I want to book GP appointments so that I can manage my healthcare.',
        acceptanceCriteria: ['Available slots shown in real-time', 'SMS confirmation sent within 30s', 'Cancellation up to 2 hours before'],
        storyPoints: 8, cost: 11000, category: 'Backend', xpReward: 28, dependencies: ['h-story-1'],
        subtasks: [
            { id: 'h-st-3a', name: 'Booking rules analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-3b', name: 'Calendar integration API', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-3c', name: 'Booking UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-3d', name: 'SMS notification service', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-3e', name: 'Booking flow testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-4', title: 'Medication Tracker',
        description: 'As a patient, I want to track my medications so that I never miss a dose.',
        acceptanceCriteria: ['Push reminders at scheduled times', 'Drug interaction warnings', 'Adherence history visible to GP'],
        storyPoints: 8, cost: 13000, category: 'Frontend', xpReward: 30, dependencies: ['h-story-2'],
        subtasks: [
            { id: 'h-st-4a', name: 'Medication data model', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'h-st-4b', name: 'Reminder scheduling', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-4c', name: 'Tracker UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-4d', name: 'Interaction database testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-5', title: 'Offline Mode',
        description: 'As a user in a rural area, I want offline access so that I can view records without signal.',
        acceptanceCriteria: ['Core records cached locally', 'Sync resolves conflicts on reconnect', 'Offline indicator clearly shown'],
        storyPoints: 13, cost: 16000, category: 'Frontend', xpReward: 38, dependencies: ['h-story-2'],
        subtasks: [
            { id: 'h-st-5a', name: 'Offline strategy design', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-5b', name: 'Service worker & cache', type: 'dev', points: 4, bestFit: 'senior-dev' },
            { id: 'h-st-5c', name: 'Conflict resolution logic', type: 'dev', points: 4, bestFit: 'senior-dev' },
            { id: 'h-st-5d', name: 'Offline scenario testing', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-6', title: 'Telehealth Video Calls',
        description: 'As a patient, I want video consultations so that I can see my doctor remotely.',
        acceptanceCriteria: ['Peer-to-peer video with <200ms latency', 'End-to-end encrypted stream', 'Works on iOS and Android'],
        storyPoints: 13, cost: 20000, category: 'Backend', xpReward: 42, dependencies: ['h-story-1'],
        subtasks: [
            { id: 'h-st-6a', name: 'Video platform evaluation', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-6b', name: 'WebRTC integration', type: 'dev', points: 5, bestFit: 'senior-dev' },
            { id: 'h-st-6c', name: 'Call UI & controls', type: 'dev', points: 3, bestFit: 'junior-dev' },
            { id: 'h-st-6d', name: 'Cross-device testing', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-7', title: 'HIPAA/GDPR Compliance Module',
        description: 'As a compliance officer, I want regulatory controls so that we pass audits.',
        acceptanceCriteria: ['Data retention policies enforced', 'Right-to-erasure workflow functional', 'Compliance dashboard for admins'],
        storyPoints: 8, cost: 14000, category: 'Security', xpReward: 32, dependencies: ['h-story-2'],
        subtasks: [
            { id: 'h-st-7a', name: 'Regulatory requirements mapping', type: 'analysis', points: 3, bestFit: 'analyst' },
            { id: 'h-st-7b', name: 'Data retention engine', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-7c', name: 'Erasure workflow', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-7d', name: 'Compliance audit testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-8', title: 'Symptom Checker AI',
        description: 'As a patient, I want an AI symptom checker so that I know when to seek urgent care.',
        acceptanceCriteria: ['Triage accuracy >85% vs GP benchmark', 'Clear disclaimers shown', 'Escalation path to 111/999'],
        storyPoints: 13, cost: 22000, category: 'Backend', xpReward: 45, dependencies: ['h-story-2', 'h-story-7'],
        subtasks: [
            { id: 'h-st-8a', name: 'Clinical rule base research', type: 'analysis', points: 3, bestFit: 'analyst' },
            { id: 'h-st-8b', name: 'ML model integration', type: 'dev', points: 5, bestFit: 'senior-dev' },
            { id: 'h-st-8c', name: 'Checker UI flow', type: 'dev', points: 3, bestFit: 'junior-dev' },
            { id: 'h-st-8d', name: 'Clinical validation testing', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-9', title: 'Push Notifications',
        description: 'As a patient, I want push alerts so that I receive timely health reminders.',
        acceptanceCriteria: ['Works on iOS and Android', 'User can configure notification types', 'Silent hours respected'],
        storyPoints: 5, cost: 7000, category: 'Frontend', xpReward: 18, dependencies: ['h-story-1'],
        subtasks: [
            { id: 'h-st-9a', name: 'Notification service setup', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'h-st-9b', name: 'Preferences UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-9c', name: 'Cross-platform testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-10', title: 'Accessibility (WCAG 2.1 AA)',
        description: 'As a visually impaired user, I want accessible design so that I can use the app independently.',
        acceptanceCriteria: ['Screen reader compatible', 'Colour contrast ratio ≥4.5:1', 'All actions keyboard-navigable'],
        storyPoints: 5, cost: 8000, category: 'Frontend', xpReward: 22, dependencies: [],
        subtasks: [
            { id: 'h-st-10a', name: 'Accessibility audit', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-10b', name: 'UI remediation', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-10c', name: 'Screen reader testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-11', title: 'Device Compatibility Layer',
        description: 'As a QA engineer, I want a compatibility layer so that the app works across 50+ device models.',
        acceptanceCriteria: ['Tested on top 20 devices (80% market share)', 'Graceful degradation on older OS versions', 'Performance budget met on low-end devices'],
        storyPoints: 8, cost: 10000, category: 'Quality', xpReward: 26, dependencies: [],
        subtasks: [
            { id: 'h-st-11a', name: 'Device matrix analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-11b', name: 'Responsive framework', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-11c', name: 'Device farm testing', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-12', title: 'Emergency SOS Feature',
        description: 'As a patient in distress, I want an emergency button so that help is summoned immediately.',
        acceptanceCriteria: ['One-tap SOS with GPS location', 'Auto-dials 999 after 10s countdown', 'Emergency contacts notified via SMS'],
        storyPoints: 5, cost: 9000, category: 'Frontend', xpReward: 24, dependencies: ['h-story-9'],
        subtasks: [
            { id: 'h-st-12a', name: 'Emergency flow design', type: 'analysis', points: 1, bestFit: 'analyst' },
            { id: 'h-st-12b', name: 'SOS logic & GPS', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'h-st-12c', name: 'Emergency UI', type: 'dev', points: 1, bestFit: 'junior-dev' },
            { id: 'h-st-12d', name: 'Safety testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-13', title: 'GP Dashboard',
        description: 'As a GP, I want a patient overview dashboard so that I can prepare for consultations.',
        acceptanceCriteria: ['Patient history timeline view', 'Flagged alerts for overdue checks', 'Quick notes during consultation'],
        storyPoints: 8, cost: 11000, category: 'Frontend', xpReward: 28, dependencies: ['h-story-2', 'h-story-3'],
        subtasks: [
            { id: 'h-st-13a', name: 'GP workflow analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'h-st-13b', name: 'Dashboard backend', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'h-st-13c', name: 'Dashboard UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'h-st-13d', name: 'Usability testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'h-story-14', title: 'App Store Deployment',
        description: 'As a product owner, I want the app published so that patients can download it.',
        acceptanceCriteria: ['Passes Apple App Store review', 'Passes Google Play review', 'Automated build pipeline for releases'],
        storyPoints: 5, cost: 6000, category: 'DevOps', xpReward: 20, dependencies: ['h-story-11'],
        subtasks: [
            { id: 'h-st-14a', name: 'Store listing preparation', type: 'review', points: 1, bestFit: 'sm' },
            { id: 'h-st-14b', name: 'Build pipeline', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'h-st-14c', name: 'Submission & review', type: 'review', points: 2, bestFit: 'sm' }
        ]
    },
    {
        id: 'h-story-15', title: 'Clinical Audit Trail',
        description: 'As an auditor, I want immutable logs so that all clinical data access is traceable.',
        acceptanceCriteria: ['All read/write operations logged', 'Logs tamper-proof (append-only)', 'Searchable by date, user, and action'],
        storyPoints: 5, cost: 9000, category: 'Security', xpReward: 22, dependencies: ['h-story-7'],
        subtasks: [
            { id: 'h-st-15a', name: 'Audit schema design', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'h-st-15b', name: 'Log ingestion service', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'h-st-15c', name: 'Audit search UI', type: 'dev', points: 1, bestFit: 'junior-dev' },
            { id: 'h-st-15d', name: 'Integrity testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    }
];

// ============================================
// DATA ANALYTICS PLATFORM STORIES
// ============================================
const DATAPLATFORM_STORIES = [
    {
        id: 'd-story-1', title: 'Data Ingestion Pipeline',
        description: 'As a data engineer, I want automated data ingestion so that raw data flows into the warehouse reliably.',
        acceptanceCriteria: ['Supports CSV, JSON, and Parquet formats', 'Retry logic on transient failures', 'Data arrives within 5-minute SLA'],
        storyPoints: 8, cost: 12000, category: 'Backend', xpReward: 30, dependencies: [],
        subtasks: [
            { id: 'd-st-1a', name: 'Source system analysis', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'd-st-1b', name: 'Ingestion framework', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-1c', name: 'Format parsers', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'd-st-1d', name: 'Pipeline reliability testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-2', title: 'Data Warehouse Schema',
        description: 'As an analyst, I want a star-schema warehouse so that queries are fast and intuitive.',
        acceptanceCriteria: ['Fact and dimension tables documented', 'Query performance <2s for standard reports', 'Schema versioning in place'],
        storyPoints: 8, cost: 10000, category: 'Backend', xpReward: 28, dependencies: ['d-story-1'],
        subtasks: [
            { id: 'd-st-2a', name: 'Dimensional modelling', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-2b', name: 'Migration scripts', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'd-st-2c', name: 'Query performance testing', type: 'test', points: 2, bestFit: 'qa' },
            { id: 'd-st-2d', name: 'Documentation', type: 'review', points: 1, bestFit: 'sm' }
        ]
    },
    {
        id: 'd-story-3', title: 'ETL Transformation Layer',
        description: 'As a data engineer, I want transformation rules so that raw data becomes analytics-ready.',
        acceptanceCriteria: ['Business rules applied consistently', 'Data lineage tracked end-to-end', 'Failed transformations quarantined'],
        storyPoints: 13, cost: 15000, category: 'Backend', xpReward: 38, dependencies: ['d-story-1', 'd-story-2'],
        subtasks: [
            { id: 'd-st-3a', name: 'Business rule mapping', type: 'analysis', points: 3, bestFit: 'analyst' },
            { id: 'd-st-3b', name: 'Transformation engine', type: 'dev', points: 5, bestFit: 'senior-dev' },
            { id: 'd-st-3c', name: 'Lineage tracking', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-3d', name: 'Data quality checks', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-4', title: 'Data Quality Framework',
        description: 'As a data steward, I want automated quality checks so that bad data is caught early.',
        acceptanceCriteria: ['Null/duplicate detection on all fields', 'Anomaly alerts via Slack/email', 'Quality score dashboard'],
        storyPoints: 8, cost: 11000, category: 'Quality', xpReward: 26, dependencies: ['d-story-1'],
        subtasks: [
            { id: 'd-st-4a', name: 'Quality rules definition', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'd-st-4b', name: 'Validation engine', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-4c', name: 'Alert system', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'd-st-4d', name: 'Edge case testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-5', title: 'Executive KPI Dashboard',
        description: 'As a C-suite executive, I want a KPI dashboard so that I can make data-driven decisions.',
        acceptanceCriteria: ['Real-time refresh (≤1 min lag)', 'Drill-down from summary to detail', 'Mobile-friendly layout'],
        storyPoints: 8, cost: 10000, category: 'Frontend', xpReward: 28, dependencies: ['d-story-2', 'd-story-3'],
        subtasks: [
            { id: 'd-st-5a', name: 'KPI requirements workshop', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'd-st-5b', name: 'Visualisation components', type: 'dev', points: 3, bestFit: 'junior-dev' },
            { id: 'd-st-5c', name: 'Backend aggregation API', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'd-st-5d', name: 'Dashboard UX testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-6', title: 'ML Prediction Model',
        description: 'As a business analyst, I want churn prediction so that we can proactively retain customers.',
        acceptanceCriteria: ['Model accuracy >75% AUC', 'Predictions updated daily', 'Explainability report per prediction'],
        storyPoints: 13, cost: 20000, category: 'Backend', xpReward: 42, dependencies: ['d-story-3'],
        subtasks: [
            { id: 'd-st-6a', name: 'Feature engineering', type: 'analysis', points: 3, bestFit: 'analyst' },
            { id: 'd-st-6b', name: 'Model training pipeline', type: 'dev', points: 5, bestFit: 'senior-dev' },
            { id: 'd-st-6c', name: 'Scoring API', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-6d', name: 'Model validation', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-7', title: 'Self-Service Reporting',
        description: 'As a business user, I want to build my own reports so that I am not blocked by the data team.',
        acceptanceCriteria: ['Drag-and-drop report builder', 'Save and share reports', 'Row-level security applied'],
        storyPoints: 8, cost: 12000, category: 'Frontend', xpReward: 30, dependencies: ['d-story-2'],
        subtasks: [
            { id: 'd-st-7a', name: 'Report builder UX design', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'd-st-7b', name: 'Query builder engine', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-7c', name: 'Report builder UI', type: 'dev', points: 3, bestFit: 'junior-dev' },
            { id: 'd-st-7d', name: 'Security & access testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-8', title: 'Data Catalog & Lineage',
        description: 'As a data consumer, I want a searchable catalog so that I can find and trust datasets.',
        acceptanceCriteria: ['All tables catalogued with descriptions', 'Lineage graph from source to dashboard', 'Search by keyword and tag'],
        storyPoints: 5, cost: 8000, category: 'Delivery', xpReward: 20, dependencies: ['d-story-2'],
        subtasks: [
            { id: 'd-st-8a', name: 'Metadata extraction', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'd-st-8b', name: 'Catalog UI', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'd-st-8c', name: 'Lineage accuracy testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-9', title: 'Scheduled Report Delivery',
        description: 'As a manager, I want automated reports emailed weekly so that I stay informed without logging in.',
        acceptanceCriteria: ['Configurable schedule (daily/weekly/monthly)', 'PDF and Excel export', 'Delivery confirmation logged'],
        storyPoints: 5, cost: 6000, category: 'Delivery', xpReward: 18, dependencies: ['d-story-5'],
        subtasks: [
            { id: 'd-st-9a', name: 'Scheduler design', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'd-st-9b', name: 'Export templates', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'd-st-9c', name: 'Delivery testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-10', title: 'Role-Based Data Access',
        description: 'As a security admin, I want row-level security so that users only see permitted data.',
        acceptanceCriteria: ['Policies enforced at query level', 'Admin can manage roles via UI', 'Access changes logged in audit trail'],
        storyPoints: 8, cost: 12000, category: 'Security', xpReward: 30, dependencies: ['d-story-2'],
        subtasks: [
            { id: 'd-st-10a', name: 'Access policy design', type: 'analysis', points: 2, bestFit: 'analyst' },
            { id: 'd-st-10b', name: 'Row-level security engine', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-10c', name: 'Admin UI for roles', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'd-st-10d', name: 'Permission testing', type: 'test', points: 2, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-11', title: 'Real-time Streaming Layer',
        description: 'As an operations team, I want real-time event streaming so that we can react to live data.',
        acceptanceCriteria: ['Kafka/Kinesis ingestion operational', 'Events processed within 30 seconds', 'Dead letter queue for failures'],
        storyPoints: 13, cost: 18000, category: 'Backend', xpReward: 40, dependencies: ['d-story-1'],
        subtasks: [
            { id: 'd-st-11a', name: 'Streaming architecture', type: 'dev', points: 3, bestFit: 'senior-dev' },
            { id: 'd-st-11b', name: 'Consumer services', type: 'dev', points: 4, bestFit: 'senior-dev' },
            { id: 'd-st-11c', name: 'Dead letter handling', type: 'dev', points: 3, bestFit: 'junior-dev' },
            { id: 'd-st-11d', name: 'Load & failover testing', type: 'test', points: 3, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-12', title: 'Data API for Consumers',
        description: 'As an app developer, I want a REST API so that I can pull curated data into my application.',
        acceptanceCriteria: ['Rate limiting at 1000 req/min', 'API versioning with backward compatibility', 'Swagger documentation auto-generated'],
        storyPoints: 5, cost: 8000, category: 'Backend', xpReward: 20, dependencies: ['d-story-2'],
        subtasks: [
            { id: 'd-st-12a', name: 'API design', type: 'analysis', points: 1, bestFit: 'analyst' },
            { id: 'd-st-12b', name: 'API implementation', type: 'dev', points: 2, bestFit: 'senior-dev' },
            { id: 'd-st-12c', name: 'Rate limiter', type: 'dev', points: 1, bestFit: 'junior-dev' },
            { id: 'd-st-12d', name: 'Contract testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-13', title: 'Cost Monitoring & Alerts',
        description: 'As a platform owner, I want cost tracking so that cloud spend stays within budget.',
        acceptanceCriteria: ['Daily cost breakdown by service', 'Alert at 80% of monthly budget', 'Auto-scaling rules respect cost limits'],
        storyPoints: 5, cost: 7000, category: 'DevOps', xpReward: 18, dependencies: [],
        subtasks: [
            { id: 'd-st-13a', name: 'Cost tagging strategy', type: 'analysis', points: 1, bestFit: 'analyst' },
            { id: 'd-st-13b', name: 'Monitoring dashboard', type: 'dev', points: 2, bestFit: 'junior-dev' },
            { id: 'd-st-13c', name: 'Alert rules', type: 'dev', points: 1, bestFit: 'senior-dev' },
            { id: 'd-st-13d', name: 'Budget threshold testing', type: 'test', points: 1, bestFit: 'qa' }
        ]
    },
    {
        id: 'd-story-14', title: 'Automated Testing Suite',
        description: 'As a data engineer, I want automated data tests so that regressions are caught in CI.',
        acceptanceCriteria: ['Schema validation on all tables', 'Row count anomaly detection', 'Tests run on every PR merge'],
        storyPoints: 5, cost: 8000, category: 'Quality', xpReward: 22, dependencies: ['d-story-3'],
        subtasks: [
            { id: 'd-st-14a', name: 'Test framework setup', type: 'dev', points: 2, bestFit: 'qa' },
            { id: 'd-st-14b', name: 'Schema tests', type: 'test', points: 2, bestFit: 'qa' },
            { id: 'd-st-14c', name: 'CI integration', type: 'dev', points: 1, bestFit: 'senior-dev' }
        ]
    },
    {
        id: 'd-story-15', title: 'Platform Documentation',
        description: 'As a new joiner, I want clear docs so that I can onboard to the platform quickly.',
        acceptanceCriteria: ['Architecture diagram up to date', 'Runbook for common operations', 'Data dictionary for all tables'],
        storyPoints: 3, cost: 5000, category: 'Delivery', xpReward: 14, dependencies: [],
        subtasks: [
            { id: 'd-st-15a', name: 'Architecture docs', type: 'review', points: 1, bestFit: 'senior-dev' },
            { id: 'd-st-15b', name: 'Runbook creation', type: 'review', points: 1, bestFit: 'sm' },
            { id: 'd-st-15c', name: 'Data dictionary', type: 'review', points: 1, bestFit: 'analyst' }
        ]
    }
];

// ============================================
// PROJECT SCENARIOS
// ============================================
const PROJECT_SCENARIOS = {
    cloudsync: {
        id: 'cloudsync',
        name: 'CloudSync Platform',
        icon: '☁️',
        tagline: 'Enterprise Web Platform',
        description: 'Build a real-time collaboration platform for distributed teams. Secure auth, REST APIs, responsive dashboard, and CI/CD automation.',
        briefDesc: 'Your organisation has been contracted to build <strong>CloudSync</strong> — a real-time collaboration platform for distributed teams. The product must support secure authentication, a RESTful API, a responsive dashboard, and CI/CD automation. You have 4 sprints to deliver a production-ready MVP. The board expects high quality, on-time delivery, and stakeholder alignment throughout.',
        stories: CLOUDSYNC_STORIES,
        riskProfile: 'balanced',
        color: '#5c6bc0'
    },
    healthapp: {
        id: 'healthapp',
        name: 'MediTrack Health',
        icon: '🏥',
        tagline: 'Mobile Health App',
        description: 'Deliver a patient-facing health app with telehealth, medication tracking, and offline access. HIPAA/GDPR compliance is critical.',
        briefDesc: 'Your team has been commissioned to develop <strong>MediTrack</strong> — a mobile health application for NHS patients. The app must support encrypted health records, telehealth video consultations, medication reminders, and offline access in rural areas. Regulatory compliance (HIPAA/GDPR) is non-negotiable. You have 4 sprints to deliver a certified, patient-safe MVP. Clinical governance and data protection are paramount.',
        stories: HEALTHAPP_STORIES,
        riskProfile: 'compliance-heavy',
        color: '#e53935'
    },
    dataplatform: {
        id: 'dataplatform',
        name: 'InsightFlow Analytics',
        icon: '📊',
        tagline: 'Data Analytics Platform',
        description: 'Build a data platform with ETL pipelines, ML predictions, and self-service reporting. Scalability and data quality are key challenges.',
        briefDesc: 'Your team is building <strong>InsightFlow</strong> — an enterprise data analytics platform. The system must ingest data from 12+ sources, transform it through ETL pipelines, serve an executive KPI dashboard, and power a churn-prediction ML model. You have 4 sprints to deliver a production-grade platform. Stakeholders expect data quality, scalability, and actionable insights on day one.',
        stories: DATAPLATFORM_STORIES,
        riskProfile: 'scalability-focused',
        color: '#00897b'
    }
};

// Active scenario (default: cloudsync for backward compatibility)
let USER_STORIES = CLOUDSYNC_STORIES;

// ============================================
// SPRINT DURATION OPTIONS
// Maps weeks to sprint days
// ============================================
const SPRINT_DURATIONS = {
    1: { days: 10, label: '1 Week', capacity: 20 },
    2: { days: 20, label: '2 Weeks', capacity: 34 },
    3: { days: 30, label: '3 Weeks', capacity: 48 },
    4: { days: 40, label: '4 Weeks', capacity: 60 }
};

// ============================================
// DIFFICULTY PRESETS
// ============================================
const DIFFICULTY_PRESETS = {
    easy:   { budget: 160000, projectHealth: 100, label: 'Easy' },
    normal: { budget: 120000, projectHealth: 100, label: 'Normal' },
    hard:   { budget: 90000,  projectHealth: 80,  label: 'Hard' }
};

// ============================================
// DEFINITION OF DONE RULES
// Each rule: debtReduction (per sprint), capacityPenalty
// ============================================
const DOD_RULES = {
    codeReview: { label: 'Code Review Required', debtReduction: 3, capacityPenalty: 2 },
    testing:    { label: 'Test Coverage >80%',   debtReduction: 5, capacityPenalty: 4 },
    docs:       { label: 'Documentation Updated', debtReduction: 2, capacityPenalty: 1 },
    security:   { label: 'Security Scan Passed', debtReduction: 4, capacityPenalty: 3 }
};

// ============================================
// GAME STATE
// Central state object tracking all game metrics.
// All mutations go through updateState().
// ============================================
const GameState = {
    // Phase management
    currentPhase: 'welcome', // welcome, brief, refinement, planning, sprint, retrospective, report

    currentSprint: 1,
    totalSprints: 4,
    xp: 0,
    projectHealth: 100,
    budget: 120000,
    sprintDays: 20,
    stakeholderSatisfaction: 100,
    backlogItems: [],
    boardItems: [],
    decisionLog: [],
    gameOver: false,

    // Sprint config
    difficulty: 'normal',
    scenario: 'cloudsync',
    sprintWeeks: 2,
    sprintCapacity: 34,

    // Product backlog (all stories not yet completed)
    productBacklog: [],
    // Stories committed to this sprint
    committedStories: [],
    // Stories completed across all sprints
    completedStories: [],

    // Technical Debt
    technicalDebt: 0, // 0-100 scale
    debtSources: [], // [{story: title, amount: number, sprint: number}]
    debtInterestPaid: 0, // Points lost to debt maintenance this sprint

    // Team morale (individual)
    teamMorale: {
        'sm': 100,
        'senior-dev': 100,
        'junior-dev': 100,
        'qa': 100,
        'analyst': 100
    },

    // Sprint tracking
    sprintHistory: [],
    achievements: [],
    sprintStartBudget: 120000,
    sprintStartHealth: 100,
    sprintStartSatisfaction: 100,
    sprintStartXP: 0,
    sprintStartDebt: 0,
    sprintTasksCompleted: 0,
    meetingsAttended: 0,

    // Process improvement buffs from retrospective (applied next sprint)
    activeBuffs: [],  // e.g. [{id: 'qa-speed', label: 'QA Focus', effect: {technicalDebt: -5}, duration: 1}]

    // Task assignment tracking
    taskAssignments: {},      // { subtaskId: memberId }
    dependencyViolations: [], // [{story, dependency}]

    // Definition of Done settings
    dodSettings: {
        codeReview: true,   // default on
        testing: false,
        docs: false,
        security: false
    },

    // Carry-over and WIP tracking
    carryOverItems: [],
    sprintCompletedItems: [],
    wipBoard: null,

    // Mini-game state
    codeReviewActive: false,
    blockerActive: false,

    // Team skill growth
    teamSkills: {
        'senior-dev': { level: 3, xp: 0, title: 'Experienced' },
        'junior-dev': { level: 1, xp: 0, title: 'Novice' },
        'qa': { level: 2, xp: 0, title: 'Competent' },
        'sm': { level: 2, xp: 0, title: 'Competent' },
        'analyst': { level: 2, xp: 0, title: 'Competent' }
    },

    // Last retro buff for visible impact banner
    lastRetroBuff: null, // { label, desc, concreteImpact }

    // Project Charter
    projectCharter: null, // { objective, successCriteria: [], constraints: [], riskAppetite }

    // Communication Plan
    commPlan: {
        standupFrequency: 'daily',       // daily, twice-weekly, weekly
        stakeholderUpdates: 'weekly',     // weekly, biweekly, sprint-end
        escalationPath: 'scrum-master'    // scrum-master, direct, formal-board
    },

    // Change Management
    changeLog: [],  // [{ sprint, request, decision, impact, rationale }]

    // Lessons Learned
    lessonsLearned: [], // [{ sprint, lesson, category }]
};

// ============================================
// UI ELEMENT REFERENCES
// ============================================
const UI = {
    metricSprint: document.getElementById('metric-sprint'),
    metricXP: document.getElementById('metric-xp'),
    metricHealth: document.getElementById('metric-health'),
    metricBudget: document.getElementById('metric-budget'),
    metricDays: document.getElementById('metric-days'),
    metricSatisfaction: document.getElementById('metric-satisfaction'),
    metricDebt: document.getElementById('metric-debt'),
    barHealth: document.getElementById('bar-health'),
    barSatisfaction: document.getElementById('bar-satisfaction'),
    barDebt: document.getElementById('bar-debt'),
    backlogCount: document.getElementById('backlog-count'),
    boardCount: document.getElementById('board-count'),
    backlogDropzone: document.getElementById('backlog-dropzone'),
    boardDropzone: document.getElementById('board-dropzone'),
    statusMessage: document.getElementById('status-message')
};

// ============================================
// RENDER FUNCTIONS
// ============================================

/**
 * Renders all dashboard metrics with change animations.
 */
function renderDashboard() {
    // Capture previous values for animation comparison
    const prevHealth = parseInt(UI.metricHealth.textContent) || 0;
    const prevSatisfaction = parseInt(UI.metricSatisfaction.textContent) || 0;
    const prevXP = parseInt(UI.metricXP.textContent.replace(/,/g, '')) || 0;
    const prevBudgetText = UI.metricBudget.textContent;

    // Update all displays
    UI.metricSprint.textContent = `${GameState.currentSprint} / ${GameState.totalSprints}`;
    UI.metricXP.textContent = GameState.xp.toLocaleString();
    UI.metricHealth.textContent = GameState.projectHealth;
    UI.barHealth.style.width = `${GameState.projectHealth}%`;
    UI.metricBudget.textContent = formatCurrency(GameState.budget);
    UI.metricDays.textContent = GameState.sprintDays;
    UI.metricSatisfaction.textContent = `${GameState.stakeholderSatisfaction}%`;
    UI.barSatisfaction.style.width = `${GameState.stakeholderSatisfaction}%`;
    UI.metricDebt.textContent = `${GameState.technicalDebt}%`;
    UI.barDebt.style.width = `${GameState.technicalDebt}%`;
    UI.backlogCount.textContent = `${GameState.backlogItems.length} items`;
    UI.boardCount.textContent = `${GameState.boardItems.length} items`;

    // Animate metric changes
    if (GameState.projectHealth !== prevHealth) {
        animateMetric('metric-health', GameState.projectHealth > prevHealth ? 'up' : 'down');
    }
    if (GameState.stakeholderSatisfaction !== prevSatisfaction) {
        animateMetric('metric-satisfaction', GameState.stakeholderSatisfaction > prevSatisfaction ? 'up' : 'down');
    }
    if (GameState.xp !== prevXP) {
        animateMetric('metric-xp', 'up');
    }
    if (formatCurrency(GameState.budget) !== prevBudgetText) {
        animateMetric('metric-budget', GameState.budget > parseCurrency(prevBudgetText) ? 'up' : 'down');
    }
}

/**
 * Adds a pulse animation to a metric card.
 */
function animateMetric(elementId, direction) {
    const el = document.getElementById(elementId);
    if (!el) return;
    const card = el.closest('.metric-card');
    if (!card) return;

    card.classList.remove('metric-pulse-up', 'metric-pulse-down');
    void card.offsetWidth; // Force reflow to restart animation
    card.classList.add(direction === 'up' ? 'metric-pulse-up' : 'metric-pulse-down');
    setTimeout(() => card.classList.remove('metric-pulse-up', 'metric-pulse-down'), 600);
}

/**
 * Formats a number as GBP currency string.
 */
function formatCurrency(amount) {
    return `£${amount.toLocaleString('en-GB')}`;
}

/**
 * Parses a GBP currency string back to a number.
 */
function parseCurrency(str) {
    return parseInt(str.replace(/[£,]/g, '')) || 0;
}

// ============================================
// STATE MUTATION
// ============================================

/**
 * Updates the GameState and re-renders the dashboard.
 * Clamps values to valid ranges and checks loss conditions.
 */
function updateState(changes) {
    for (const [key, value] of Object.entries(changes)) {
        if (key in GameState) {
            GameState[key] = value;
        }
    }

    GameState.projectHealth = clamp(GameState.projectHealth, 0, 100);
    GameState.stakeholderSatisfaction = clamp(GameState.stakeholderSatisfaction, 0, 100);
    GameState.budget = Math.max(0, GameState.budget);
    GameState.sprintDays = Math.max(0, GameState.sprintDays);
    GameState.currentSprint = clamp(GameState.currentSprint, 1, GameState.totalSprints);
    GameState.xp = Math.max(0, GameState.xp);
    GameState.technicalDebt = clamp(GameState.technicalDebt, 0, 100);

    renderDashboard();

    if (!GameState.gameOver) {
        if (GameState.budget <= 0) {
            triggerGameOver('budget');
        } else if (GameState.projectHealth <= 0) {
            triggerGameOver('health');
        } else if (GameState.technicalDebt >= 100) {
            triggerGameOver('debt');
        }
    }
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// ============================================
// STATUS MESSAGE
// ============================================

function setStatus(message) {
    UI.statusMessage.textContent = message;
}

// ============================================
// DRAG-AND-DROP (COMPLETE)
// ============================================
let dragSource = null;

function initDropzones() {
    const dropzones = document.querySelectorAll('.dropzone');

    dropzones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');

            const taskId = e.dataTransfer.getData('text/plain');
            if (!taskId) return;

            if (zone.id === 'board-dropzone' && dragSource === 'backlog') {
                moveTaskToBoard(taskId);
            } else if (zone.id === 'backlog-dropzone' && dragSource === 'board') {
                moveTaskToBacklog(taskId);
            }
            dragSource = null;
        });
    });
}

// ============================================
// INITIALISATION
// ============================================

function init() {
    renderDashboard();
    initDropzones();
    showWelcomeScreen();
    console.log('[SprintQuest] Game initialised.', GameState);
}

function showWelcomeScreen() {
    GameState.currentPhase = 'welcome';
    const welcome = document.getElementById('welcome-screen');
    if (welcome) {
        welcome.classList.remove('hidden');
        const highScoreEl = document.getElementById('welcome-highscore');
        const scores = loadHighScores();
        if (scores.length > 0) {
            highScoreEl.innerHTML = `<h4>Best Score</h4><p>${scores[0].grade} — ${scores[0].title} | ${scores[0].difficulty} | ${scores[0].date}</p>`;
        }
    }
}

function selectDifficulty(level) {
    GameState.difficulty = level;
    document.querySelectorAll('.difficulty-btn').forEach(btn => btn.classList.remove('active'));
    const selected = document.querySelector(`[data-difficulty="${level}"]`);
    if (selected) selected.classList.add('active');
}

function goBackToWelcome() {
    document.getElementById('brief-screen').classList.add('hidden');
    showWelcomeScreen();
}

function selectScenario(scenarioId) {
    GameState.scenario = scenarioId;
    document.querySelectorAll('.scenario-btn').forEach(btn => btn.classList.remove('active'));
    const selected = document.querySelector(`[data-scenario="${scenarioId}"]`);
    if (selected) selected.classList.add('active');
}

function startGame() {
    // Apply difficulty preset
    const preset = DIFFICULTY_PRESETS[GameState.difficulty];
    GameState.budget = preset.budget;
    GameState.projectHealth = preset.projectHealth;
    GameState.sprintStartBudget = preset.budget;
    GameState.sprintStartHealth = preset.projectHealth;
    GameState.sprintStartSatisfaction = 100;
    GameState.sprintStartXP = 0;

    // Apply selected scenario
    const scenarioId = GameState.scenario || 'cloudsync';
    const scenario = PROJECT_SCENARIOS[scenarioId];
    USER_STORIES = scenario.stories;

    // Initialize product backlog with scenario stories
    GameState.productBacklog = USER_STORIES.map(s => ({ ...s, priority: 'Could' }));
    GameState.completedStories = [];

    // Hide welcome, show brief
    document.getElementById('welcome-screen').classList.add('hidden');
    showBriefScreen();
}

// ============================================
// PROJECT BRIEF SCREEN
// ============================================

function showBriefScreen() {
    GameState.currentPhase = 'brief';
    const brief = document.getElementById('brief-screen');
    const diffBadge = document.getElementById('brief-difficulty');
    diffBadge.textContent = DIFFICULTY_PRESETS[GameState.difficulty].label;

    // Update brief with selected scenario
    const scenario = PROJECT_SCENARIOS[GameState.scenario || 'cloudsync'];
    document.getElementById('brief-project-name').textContent = scenario.name;
    document.getElementById('brief-project-desc').innerHTML = scenario.briefDesc;

    // Render team roster
    const roster = document.getElementById('team-roster');
    roster.innerHTML = TEAM_MEMBERS.map(member => `
        <div class="team-member">
            <div class="team-member-avatar">
                <img src="${CHARACTER_PORTRAITS[member.id]}" alt="${member.name}" class="team-member-portrait" />
            </div>
            <div class="team-member-info">
                <strong class="team-member-name">${member.name}</strong>
                <span class="team-member-role">${member.role}</span>
                <p class="team-member-personality">${member.personality}</p>
            </div>
        </div>
    `).join('');

    // Set default sprint duration
    selectSprintDuration(GameState.sprintWeeks);

    brief.classList.remove('hidden');
    renderDashboard();
}

function selectSprintDuration(weeks) {
    GameState.sprintWeeks = weeks;
    const dur = SPRINT_DURATIONS[weeks];
    GameState.sprintDays = dur.days;
    GameState.sprintCapacity = dur.capacity;

    document.querySelectorAll('.duration-btn').forEach(btn => btn.classList.remove('active'));
    const selected = document.querySelector(`[data-weeks="${weeks}"]`);
    if (selected) selected.classList.add('active');
}

function startSprintPlanning() {
    document.getElementById('brief-screen').classList.add('hidden');
    
    // Show Project Charter only on Sprint 1
    if (GameState.currentSprint === 1) {
        showProjectCharter();
    } else {
        showRefinementScreen();
    }
}

// ============================================
// PROJECT CHARTER
// ============================================

function showProjectCharter() {
    const scenario = PROJECT_SCENARIOS[GameState.scenario || 'cloudsync'];
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    const objectiveOptions = {
        cloudsync: [
            { id: 'speed', label: 'Rapid Market Entry', desc: 'Ship MVP within 4 sprints — speed over polish' },
            { id: 'quality', label: 'Enterprise-Grade Quality', desc: 'Fewer features but bulletproof reliability' },
            { id: 'scope', label: 'Maximum Feature Coverage', desc: 'Deliver as many stories as possible' }
        ],
        healthapp: [
            { id: 'safety', label: 'Patient Safety First', desc: 'Clinical accuracy and data protection are paramount' },
            { id: 'adoption', label: 'Maximise Patient Adoption', desc: 'Focus on UX and accessibility for broad reach' },
            { id: 'compliance', label: 'Regulatory Compliance', desc: 'Pass HIPAA/GDPR audit with zero findings' }
        ],
        dataplatform: [
            { id: 'accuracy', label: 'Data Accuracy & Trust', desc: 'Every number must be provably correct' },
            { id: 'speed', label: 'Time-to-Insight', desc: 'Get dashboards live fast — iterate on quality' },
            { id: 'scale', label: 'Scalable Architecture', desc: 'Build for 10x growth from day one' }
        ]
    };

    const objectives = objectiveOptions[GameState.scenario || 'cloudsync'];

    modal.innerHTML = `
        <div class="charter-screen">
            <div class="charter-header">
                <h2 class="charter-title">📜 Project Charter</h2>
                <p class="charter-subtitle">${scenario.name} — Formal Project Initiation</p>
            </div>

            <div class="charter-section">
                <h3>Project Objective</h3>
                <p class="charter-hint">Select the primary objective. This shapes how success is measured.</p>
                <div class="charter-options" id="charter-objectives">
                    ${objectives.map(obj => `
                        <button class="charter-option-btn" data-objective="${obj.id}" onclick="selectCharterObjective('${obj.id}')">
                            <strong>${obj.label}</strong>
                            <span>${obj.desc}</span>
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="charter-section">
                <h3>Success Criteria</h3>
                <p class="charter-hint">Select 2-3 measurable criteria for project success.</p>
                <div class="charter-checkboxes" id="charter-criteria">
                    <label class="charter-check"><input type="checkbox" value="on-time" checked> Deliver all sprints on schedule</label>
                    <label class="charter-check"><input type="checkbox" value="under-budget"> Finish under budget (≥20% remaining)</label>
                    <label class="charter-check"><input type="checkbox" value="quality" checked> Technical debt stays below 30%</label>
                    <label class="charter-check"><input type="checkbox" value="satisfaction"> Stakeholder satisfaction ≥80%</label>
                    <label class="charter-check"><input type="checkbox" value="velocity"> Deliver ≥80% of committed stories each sprint</label>
                </div>
            </div>

            <div class="charter-section">
                <h3>Key Constraints</h3>
                <div class="charter-constraints">
                    <div class="charter-constraint">💰 Fixed budget: ${formatCurrency(GameState.budget)}</div>
                    <div class="charter-constraint">📅 Fixed timeline: 4 sprints × ${GameState.sprintWeeks} week(s)</div>
                    <div class="charter-constraint">👥 Fixed team: 5 members (no hiring mid-project)</div>
                </div>
            </div>

            <div class="charter-section">
                <h3>Communication Plan</h3>
                <p class="charter-hint">Define how your team communicates. This affects event frequency and stakeholder relations.</p>
                <div class="charter-comm-grid">
                    <div class="comm-group">
                        <label class="comm-label">Standup Frequency</label>
                        <select id="comm-standup" class="comm-select" onchange="updateCommPlan()">
                            <option value="daily" selected>Daily</option>
                            <option value="twice-weekly">Twice Weekly</option>
                            <option value="weekly">Weekly</option>
                        </select>
                        <span class="comm-effect">Daily = catch issues early</span>
                    </div>
                    <div class="comm-group">
                        <label class="comm-label">Stakeholder Updates</label>
                        <select id="comm-stakeholder" class="comm-select" onchange="updateCommPlan()">
                            <option value="weekly" selected>Weekly</option>
                            <option value="biweekly">Bi-weekly</option>
                            <option value="sprint-end">Sprint-end only</option>
                        </select>
                        <span class="comm-effect">Frequent = slower satisfaction decay</span>
                    </div>
                    <div class="comm-group">
                        <label class="comm-label">Escalation Path</label>
                        <select id="comm-escalation" class="comm-select" onchange="updateCommPlan()">
                            <option value="scrum-master" selected>Through Scrum Master</option>
                            <option value="direct">Direct to Stakeholder</option>
                            <option value="formal-board">Formal Change Board</option>
                        </select>
                        <span class="comm-effect">Formal = structured change control</span>
                    </div>
                </div>
            </div>

            <button class="btn-primary charter-submit-btn" id="charter-submit-btn" onclick="submitProjectCharter()" disabled>
                ✓ Sign Charter & Begin Project
            </button>
        </div>
    `;

    overlay.classList.remove('hidden');
}

function selectCharterObjective(id) {
    document.querySelectorAll('#charter-objectives .charter-option-btn').forEach(btn => btn.classList.remove('active'));
    const selected = document.querySelector(`[data-objective="${id}"]`);
    if (selected) selected.classList.add('active');
    GameState._selectedObjective = id;
    document.getElementById('charter-submit-btn').disabled = false;
}

function updateCommPlan() {
    GameState.commPlan.standupFrequency = document.getElementById('comm-standup').value;
    GameState.commPlan.stakeholderUpdates = document.getElementById('comm-stakeholder').value;
    GameState.commPlan.escalationPath = document.getElementById('comm-escalation').value;
}

function submitProjectCharter() {
    const criteria = Array.from(document.querySelectorAll('#charter-criteria input:checked')).map(cb => cb.value);
    
    GameState.projectCharter = {
        objective: GameState._selectedObjective,
        successCriteria: criteria,
        constraints: ['fixed-budget', 'fixed-timeline', 'fixed-team'],
        commPlan: { ...GameState.commPlan }
    };
    delete GameState._selectedObjective;

    // Apply communication plan effects
    applyCommPlanEffects();

    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
    restoreModalStructure();
    
    showToast('📜 Project Charter signed! Your objectives and communication plan are locked in.', 'success');
    showLearningMoment('A Project Charter formally authorises the project and defines scope, objectives, and constraints. It\'s the first thing a PM creates — without it, there\'s no agreed baseline.');
    
    showRefinementScreen();
}

function applyCommPlanEffects() {
    // Communication plan effects are applied dynamically during sprint:
    // - standupFrequency affects number of standup events
    // - stakeholderUpdates affects satisfaction decay rate
    // - escalationPath affects whether scope creep triggers formal change control
}

// ============================================
// CHANGE MANAGEMENT (Formal Change Request Process)
// ============================================

const CHANGE_REQUESTS = [
    {
        id: 'cr-1',
        title: 'Add Single Sign-On (SSO)',
        requestedBy: 'VP of Engineering',
        justification: 'Enterprise clients require SSO for security compliance. Three deals are blocked without it.',
        impactAnalysis: { effort: '+8 story points', cost: '£10,000', timeline: '+3 days', risk: 'Medium' }
    },
    {
        id: 'cr-2',
        title: 'Dark Mode UI Theme',
        requestedBy: 'Head of Product',
        justification: 'User research shows 62% of users prefer dark mode. Competitors all have it.',
        impactAnalysis: { effort: '+5 story points', cost: '£5,000', timeline: '+2 days', risk: 'Low' }
    },
    {
        id: 'cr-3',
        title: 'Multi-language Support',
        requestedBy: 'Sales Director',
        justification: 'We\'re expanding to EMEA. Need German and French translations for Q3 launch.',
        impactAnalysis: { effort: '+13 story points', cost: '£15,000', timeline: '+5 days', risk: 'High' }
    },
    {
        id: 'cr-4',
        title: 'Advanced Analytics Dashboard',
        requestedBy: 'CEO',
        justification: 'Board presentation next month needs real-time usage metrics. High visibility.',
        impactAnalysis: { effort: '+8 story points', cost: '£8,000', timeline: '+3 days', risk: 'Medium' }
    },
    {
        id: 'cr-5',
        title: 'Mobile Push Notifications',
        requestedBy: 'Customer Success Manager',
        justification: 'Top 5 customer request. Churn risk without it.',
        impactAnalysis: { effort: '+5 story points', cost: '£6,000', timeline: '+2 days', risk: 'Low' }
    }
];

function triggerChangeRequest() {
    const usedIds = GameState.changeLog.map(c => c.request);
    const available = CHANGE_REQUESTS.filter(cr => !usedIds.includes(cr.id));
    if (available.length === 0) return;
    
    const cr = available[Math.floor(Math.random() * available.length)];
    
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    modal.innerHTML = `
        <div class="change-request-screen">
            <div class="cr-board-header">
                <h2 class="cr-board-title">📋 Change Request Board</h2>
                <span class="cr-badge">CR-${String(GameState.changeLog.length + 1).padStart(3, '0')}</span>
            </div>
            <div class="cr-form">
                <div class="cr-field">
                    <span class="cr-field-label">Request</span>
                    <span class="cr-field-value"><strong>${cr.title}</strong></span>
                </div>
                <div class="cr-field">
                    <span class="cr-field-label">Requested By</span>
                    <span class="cr-field-value">${cr.requestedBy}</span>
                </div>
                <div class="cr-field">
                    <span class="cr-field-label">Justification</span>
                    <span class="cr-field-value">${cr.justification}</span>
                </div>
                <div class="cr-impact-section">
                    <h4>Impact Analysis</h4>
                    <div class="cr-impact-grid">
                        <div class="cr-impact-item"><span class="cr-impact-label">Effort</span><span>${cr.impactAnalysis.effort}</span></div>
                        <div class="cr-impact-item"><span class="cr-impact-label">Cost</span><span>${cr.impactAnalysis.cost}</span></div>
                        <div class="cr-impact-item"><span class="cr-impact-label">Timeline</span><span>${cr.impactAnalysis.timeline}</span></div>
                        <div class="cr-impact-item"><span class="cr-impact-label">Risk</span><span>${cr.impactAnalysis.risk}</span></div>
                    </div>
                </div>
            </div>
            <div class="cr-decision-section">
                <h4>Decision</h4>
                <div class="cr-decisions">
                    <button class="cr-decision-btn cr-approve" onclick="submitChangeDecision('${cr.id}', 'approved', '${cr.title}')">
                        ✓ Approve<br><small>Accept into current sprint</small>
                    </button>
                    <button class="cr-decision-btn cr-defer" onclick="submitChangeDecision('${cr.id}', 'deferred', '${cr.title}')">
                        ⏳ Defer<br><small>Add to next sprint backlog</small>
                    </button>
                    <button class="cr-decision-btn cr-reject" onclick="submitChangeDecision('${cr.id}', 'rejected', '${cr.title}')">
                        ✗ Reject<br><small>Not aligned with charter</small>
                    </button>
                </div>
            </div>
        </div>
    `;

    overlay.classList.remove('hidden');
}

function submitChangeDecision(crId, decision, title) {
    const cr = CHANGE_REQUESTS.find(c => c.id === crId);
    let effect = {};
    let learningMsg = '';

    if (decision === 'approved') {
        const costNum = parseInt(cr.impactAnalysis.cost.replace(/[^0-9]/g, ''));
        const daysNum = parseInt(cr.impactAnalysis.timeline.replace(/[^0-9]/g, ''));
        effect = { budget: -costNum, sprintDays: -daysNum, stakeholderSatisfaction: 8 };
        updateState({ budget: GameState.budget - costNum, stakeholderSatisfaction: GameState.stakeholderSatisfaction + 8 });
        GameState.sprintDays = Math.max(0, GameState.sprintDays - daysNum);
        showToast(`✓ Change approved: "${title}" — Budget −£${costNum.toLocaleString()}, ${daysNum} days consumed`, 'info');
        learningMsg = 'Approving changes mid-sprint increases scope but may overload the team. The change board documents why the decision was made — essential for audit trails and lessons learned.';
    } else if (decision === 'deferred') {
        effect = { stakeholderSatisfaction: -5 };
        updateState({ stakeholderSatisfaction: GameState.stakeholderSatisfaction - 5 });
        showToast(`⏳ Change deferred: "${title}" — added to future backlog. Satisfaction −5%`, 'warning');
        learningMsg = 'Deferring is the safest option — it respects the current sprint goal while acknowledging the request. The PBI goes to the backlog for proper refinement and estimation.';
    } else {
        effect = { stakeholderSatisfaction: -10 };
        updateState({ stakeholderSatisfaction: GameState.stakeholderSatisfaction - 10 });
        showToast(`✗ Change rejected: "${title}" — not aligned with project charter. Satisfaction −10%`, 'error');
        learningMsg = 'Rejecting changes requires courage but protects the team. Referencing the Project Charter objective gives you a documented rationale that stakeholders can respect.';
    }

    GameState.changeLog.push({
        sprint: GameState.currentSprint,
        request: crId,
        title: title,
        decision: decision,
        impact: effect,
        rationale: decision === 'rejected' ? 'Not aligned with charter objective' : decision === 'deferred' ? 'Sprint capacity insufficient' : 'Business value justified'
    });

    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
    restoreModalStructure();
    showLearningMoment(learningMsg);
}

// ============================================
// LESSONS LEARNED
// ============================================

function generateLessonsLearned() {
    const sprintNum = GameState.currentSprint;
    const history = GameState.sprintHistory;
    const latest = history[history.length - 1];
    if (!latest) return [];

    const lessons = [];

    // Generate contextual lessons based on what happened
    if (latest.tasksCompleted < latest.totalCommitted) {
        lessons.push({ text: 'Overcommitting leads to carry-over. Better estimation and smaller commitments improve predictability.', category: 'Planning' });
    }
    if (latest.tasksCompleted >= latest.totalCommitted) {
        lessons.push({ text: 'Committing to achievable goals builds team confidence and stakeholder trust.', category: 'Planning' });
    }
    if (latest.debtDelta > 5) {
        lessons.push({ text: 'Technical debt grew significantly. Consider allocating capacity for refactoring in future sprints.', category: 'Quality' });
    }
    if (latest.debtDelta <= 0) {
        lessons.push({ text: 'Debt stayed flat or reduced — Definition of Done and code reviews are paying off.', category: 'Quality' });
    }
    if (latest.satisfactionDelta < -10) {
        lessons.push({ text: 'Stakeholder satisfaction dropped sharply. More frequent communication and expectation management needed.', category: 'Communication' });
    }
    if (latest.healthDelta < -15) {
        lessons.push({ text: 'Project health took a major hit. Risk mitigation strategies should be pre-planned, not reactive.', category: 'Risk' });
    }
    if (GameState.changeLog.filter(c => c.sprint === sprintNum).length > 0) {
        lessons.push({ text: 'Change requests were processed this sprint. The formal change board ensured decisions were documented and justified.', category: 'Change Mgmt' });
    }
    if (latest.failedDependencies > 0) {
        lessons.push({ text: 'Dependency failures caused rework. Mapping dependencies during refinement prevents sprint-end surprises.', category: 'Planning' });
    }

    // Always add a process-level lesson
    const processLessons = [
        { text: 'Inspect and adapt: the retrospective is where teams identify root causes, not just symptoms.', category: 'Process' },
        { text: 'Transparency is a Scrum pillar — hiding problems today creates bigger problems tomorrow.', category: 'Process' },
        { text: 'Self-organising teams make better decisions when given clear goals and trust.', category: 'Process' },
        { text: 'The sprint goal provides focus. Without it, teams chase individual tasks instead of collective value.', category: 'Process' }
    ];
    lessons.push(processLessons[sprintNum % processLessons.length]);

    return lessons.slice(0, 4); // Max 4 lessons per sprint
}

function buildLessonsLearnedHTML(lessons) {
    if (lessons.length === 0) return '';
    return `
        <div class="retro-lessons">
            <h3 class="retro-lessons-title">📝 Lessons Learned</h3>
            <p class="retro-lessons-desc">Record key takeaways from this sprint (select to add to project log):</p>
            <div class="retro-lessons-list">
                ${lessons.map((l, i) => `
                    <label class="retro-lesson-item">
                        <input type="checkbox" class="lesson-checkbox" data-index="${i}" checked>
                        <span class="lesson-category">${l.category}</span>
                        <span class="lesson-text">${l.text}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `;
}

// ============================================
// DEBT TRACKING & VISUALIZATION
// ============================================

function trackDebtSource(storyTitle, amount, reason) {
    if (amount <= 0) return;
    GameState.debtSources.push({
        story: storyTitle,
        amount: amount,
        sprint: GameState.currentSprint,
        reason: reason || 'development'
    });
}

function renderDebtSources() {
    const panel = document.getElementById('debt-sources-panel');
    if (!panel) return;

    if (GameState.debtSources.length === 0) {
        panel.classList.add('hidden');
        return;
    }

    // Aggregate by story
    const aggregated = {};
    GameState.debtSources.forEach(src => {
        const key = src.story;
        if (!aggregated[key]) aggregated[key] = { total: 0, reasons: [] };
        aggregated[key].total += src.amount;
        if (!aggregated[key].reasons.includes(src.reason)) {
            aggregated[key].reasons.push(src.reason);
        }
    });

    const sorted = Object.entries(aggregated).sort((a, b) => b[1].total - a[1].total);
    const maxDebt = sorted[0][1].total;

    panel.innerHTML = `
        <h4 class="debt-panel-title">🔧 Debt Sources</h4>
        <div class="debt-source-list">
            ${sorted.slice(0, 5).map(([story, data]) => `
                <div class="debt-source-item">
                    <div class="debt-source-bar-track">
                        <div class="debt-source-bar" style="width: ${(data.total / maxDebt) * 100}%"></div>
                    </div>
                    <span class="debt-source-name">${story}</span>
                    <span class="debt-source-amount">+${data.total}%</span>
                    <span class="debt-source-reason">${data.reasons.join(', ')}</span>
                </div>
            `).join('')}
        </div>
    `;
    panel.classList.remove('hidden');
}

// ============================================
// BACKLOG REFINEMENT SCREEN
// ============================================

function showRefinementScreen() {
    GameState.currentPhase = 'refinement';
    GameState.committedStories = [];

    // === COMPOUNDING TECHNICAL DEBT: reduce capacity ===
    const baseCapacity = SPRINT_DURATIONS[GameState.sprintWeeks].capacity;
    const debtPenalty = Math.floor(baseCapacity * (GameState.technicalDebt / 200)); // 50% debt = 25% capacity loss
    GameState.sprintCapacity = Math.max(Math.floor(baseCapacity * 0.4), baseCapacity - debtPenalty);

    // === TEAM SKILL BONUS: experienced team delivers more ===
    const teamSkillBonus = GameState._teamSkillBonus || 0;
    if (teamSkillBonus > 0) {
        GameState.sprintCapacity += teamSkillBonus;
        GameState._teamSkillBonus = 0;
    }

    // === DEBT INTEREST MECHANIC: points lost to maintenance ===
    const debtInterest = Math.floor(GameState.technicalDebt / 10); // Every 10% debt = 1 point lost
    GameState.debtInterestPaid = debtInterest;

    // === APPLY ACTIVE BUFFS from retrospective ===
    if (GameState.activeBuffs.length > 0) {
        const buff = GameState.activeBuffs[0];
        let concreteImpact = '';
        
        if (buff.effect.sprintCapacity) {
            GameState.sprintCapacity += buff.effect.sprintCapacity;
            concreteImpact = `+${buff.effect.sprintCapacity} capacity points — you can deliver more this sprint`;
        }
        if (buff.effect.technicalDebt) {
            const before = GameState.technicalDebt;
            updateState({ technicalDebt: GameState.technicalDebt + buff.effect.technicalDebt });
            concreteImpact = `Reduced tech debt from ${before}% to ${GameState.technicalDebt}% — saving ${Math.abs(Math.floor(buff.effect.technicalDebt / 10))} capacity points from interest`;
        }
        if (buff.effect.projectHealth) {
            updateState({ projectHealth: GameState.projectHealth + buff.effect.projectHealth });
            concreteImpact = `+${buff.effect.projectHealth} project health — more buffer against risks`;
        }

        GameState.lastRetroBuff = { label: buff.label, desc: buff.desc || '', concreteImpact };
        GameState.activeBuffs = [];
    }

    const screen = document.getElementById('refinement-screen');
    document.getElementById('refinement-sprint').textContent = `Sprint ${GameState.currentSprint}`;

    // Show last retro improvement banner
    const retroBannerEl = document.getElementById('retro-improvement-banner');
    if (retroBannerEl) {
        if (GameState.lastRetroBuff && GameState.currentSprint > 1) {
            retroBannerEl.innerHTML = `<span class="retro-banner-icon">✨</span> <strong>Last sprint's improvement (${GameState.lastRetroBuff.label}):</strong> ${GameState.lastRetroBuff.concreteImpact}`;
            retroBannerEl.classList.remove('hidden');
            GameState.lastRetroBuff = null;
        } else {
            retroBannerEl.classList.add('hidden');
        }
    }

    // Show sprint comparison dashboard (after sprint 2+)
    const comparisonEl = document.getElementById('sprint-comparison-dashboard');
    if (comparisonEl) {
        if (GameState.sprintHistory.length >= 2) {
            comparisonEl.innerHTML = buildSprintComparisonDashboard();
            comparisonEl.classList.remove('hidden');
        } else {
            comparisonEl.classList.add('hidden');
        }
    }

    // Show debt penalty if any
    const capacityLabel = debtPenalty > 0
        ? `${GameState.sprintCapacity} pts (−${debtPenalty} from tech debt)`
        : `${GameState.sprintCapacity} pts`;
    document.getElementById('refinement-capacity').textContent = capacityLabel;
    document.getElementById('refinement-budget').textContent = formatCurrency(GameState.budget);

    // Show debt interest warning
    const debtWarningEl = document.getElementById('debt-interest-warning');
    if (debtWarningEl) {
        if (debtInterest > 0) {
            debtWarningEl.innerHTML = `<span class="debt-interest-icon">⚠️</span> <strong>${debtInterest} story points</strong> lost to debt maintenance this sprint (${GameState.technicalDebt}% debt)`;
            debtWarningEl.classList.remove('hidden');
        } else {
            debtWarningEl.classList.add('hidden');
        }
    }

    // Show debt sources panel
    renderDebtSources();

    renderRefinementStories();
    updateRefinementCapacity();

    // Wire DoD panel checkboxes
    initDoDPanel();

    screen.classList.remove('hidden');
    renderDashboard();
    setStatus(`Backlog Refinement — prioritise and select stories for Sprint ${GameState.currentSprint}`);
}

function initDoDPanel() {
    const checkboxes = {
        codeReview: document.getElementById('dod-code-review'),
        testing: document.getElementById('dod-testing'),
        docs: document.getElementById('dod-docs'),
        security: document.getElementById('dod-security')
    };

    // Restore saved settings
    Object.entries(checkboxes).forEach(([key, cb]) => {
        if (cb) cb.checked = GameState.dodSettings[key];
    });

    // Update summary and capacity on change
    Object.entries(checkboxes).forEach(([key, cb]) => {
        if (!cb) return;
        cb.addEventListener('change', () => {
            GameState.dodSettings[key] = cb.checked;
            updateDoDSummary();
            updateRefinementCapacity();
        });
    });

    updateDoDSummary();
}

function getDoDEffects() {
    let totalDebtReduction = 0;
    let totalCapacityPenalty = 0;
    Object.entries(GameState.dodSettings).forEach(([key, enabled]) => {
        if (enabled && DOD_RULES[key]) {
            totalDebtReduction += DOD_RULES[key].debtReduction;
            totalCapacityPenalty += DOD_RULES[key].capacityPenalty;
        }
    });
    return { debtReduction: totalDebtReduction, capacityPenalty: totalCapacityPenalty };
}

function updateDoDSummary() {
    const { debtReduction, capacityPenalty } = getDoDEffects();
    const el = document.getElementById('dod-summary-value');
    if (el) {
        el.textContent = debtReduction > 0
            ? `−${debtReduction} debt/sprint, −${capacityPenalty} capacity`
            : 'No standards set (debt will grow faster)';
        el.style.color = debtReduction > 0 ? '' : 'var(--color-danger)';
    }
}

function renderRefinementStories() {
    const container = document.getElementById('refinement-stories');
    container.innerHTML = '';

    if (GameState.productBacklog.length === 0) {
        container.innerHTML = '<p class="placeholder-text">All stories have been completed!</p>';
        return;
    }

    // Sort: Must > Should > Could > Won't
    const priorityOrder = { 'Must': 0, 'Should': 1, 'Could': 2, "Won't": 3 };
    const sorted = [...GameState.productBacklog].sort((a, b) =>
        (priorityOrder[a.priority] || 2) - (priorityOrder[b.priority] || 2)
    );

    sorted.forEach(story => {
        const isSelected = GameState.committedStories.some(s => s.id === story.id);
        const dependencyIds = story.dependencies || [];
        const availableDependencyIds = new Set([
            ...GameState.completedStories.map(s => s.id),
            ...GameState.committedStories.map(s => s.id)
        ]);
        availableDependencyIds.delete(story.id);

        const dependencyInfo = dependencyIds.map(depId => {
            const depStory = USER_STORIES.find(s => s.id === depId);
            return {
                label: depStory ? depStory.title : depId,
                isMet: availableDependencyIds.has(depId)
            };
        });

        const hasBlockedDependencies = dependencyInfo.some(dep => !dep.isMet);
        const dependenciesHTML = dependencyInfo.length > 0
            ? `<div class="story-dependencies ${hasBlockedDependencies ? 'story-dependencies-blocked' : ''}">
                <span class="deps-label">Requires:</span>
                ${dependencyInfo.map(dep => `<span class="dep-chip ${dep.isMet ? 'dep-met' : 'dep-unmet'}">${dep.label}</span>`).join('')}
            </div>`
            : '';

        const card = document.createElement('div');
        card.className = `refinement-story ${isSelected ? 'story-selected' : ''} ${hasBlockedDependencies ? 'story-blocked' : ''}`;
        card.setAttribute('data-story-id', story.id);

        const criteriaHTML = story.acceptanceCriteria.map(c => `<li>${c}</li>`).join('');

        card.innerHTML = `
            <div class="story-top">
                <div class="story-select-box ${isSelected ? 'selected' : ''}" data-story-id="${story.id}">
                    ${isSelected ? '&#10003;' : ''}
                </div>
                <div class="story-main">
                    <div class="story-title-row">
                        <h3 class="story-title">${story.title}</h3>
                        <span class="story-points">${story.storyPoints} pts</span>
                    </div>
                    <p class="story-desc">${story.description}</p>
                    <ul class="story-criteria">${criteriaHTML}</ul>
                    <div class="story-meta">
                        <span class="meta-tag meta-category">${story.category}</span>
                        <span class="meta-tag meta-cost">£${story.cost.toLocaleString('en-GB')}</span>
                        <span class="meta-tag meta-xp">+${story.xpReward} XP</span>
                    </div>
                    ${dependenciesHTML}
                </div>
            </div>
            <div class="story-priority-row">
                <span class="priority-label">Priority:</span>
                <div class="priority-buttons">
                    <button class="priority-btn ${story.priority === 'Must' ? 'active priority-must' : ''}" onclick="setStoryPriority('${story.id}', 'Must')">Must</button>
                    <button class="priority-btn ${story.priority === 'Should' ? 'active priority-should' : ''}" onclick="setStoryPriority('${story.id}', 'Should')">Should</button>
                    <button class="priority-btn ${story.priority === 'Could' ? 'active priority-could' : ''}" onclick="setStoryPriority('${story.id}', 'Could')">Could</button>
                    <button class="priority-btn ${story.priority === "Won't" ? 'active priority-wont' : ''}" onclick="setStoryPriority('${story.id}', &quot;Won't&quot;)">Won't</button>
                </div>
            </div>
        `;

        // Click to toggle selection
        const selectBox = card.querySelector('.story-select-box');
        selectBox.addEventListener('click', () => toggleStorySelection(story.id));

        container.appendChild(card);
    });
}

function setStoryPriority(storyId, priority) {
    const story = GameState.productBacklog.find(s => s.id === storyId);
    if (story) {
        story.priority = priority;
        renderRefinementStories();
    }
}

function toggleStorySelection(storyId) {
    const idx = GameState.committedStories.findIndex(s => s.id === storyId);
    if (idx !== -1) {
        // Deselect
        GameState.committedStories.splice(idx, 1);
    } else {
        // Select — check capacity and budget
        const story = GameState.productBacklog.find(s => s.id === storyId);
        if (!story) return;

        const currentPoints = GameState.committedStories.reduce((sum, s) => sum + s.storyPoints, 0);
        const currentCost = GameState.committedStories.reduce((sum, s) => sum + s.cost, 0);

        if (currentPoints + story.storyPoints > GameState.sprintCapacity) {
            showToast(`Exceeds team capacity! ${currentPoints + story.storyPoints} pts > ${GameState.sprintCapacity} pts limit.`, 'error');
            return;
        }
        if (currentCost + story.cost > GameState.budget) {
            showToast(`Exceeds budget! £${(currentCost + story.cost).toLocaleString('en-GB')} > ${formatCurrency(GameState.budget)} available.`, 'error');
            return;
        }

        GameState.committedStories.push({ ...story });
    }

    updateRefinementCapacity();
    renderRefinementStories();
}

function updateRefinementCapacity() {
    // Apply DoD capacity penalty
    const { capacityPenalty } = getDoDEffects();
    const effectiveCapacity = Math.max(10, GameState.sprintCapacity - capacityPenalty);

    // Update capacity display
    const capEl = document.getElementById('refinement-capacity');
    if (capacityPenalty > 0) {
        capEl.textContent = `${effectiveCapacity} pts (−${capacityPenalty} from DoD)`;
    } else {
        capEl.textContent = `${effectiveCapacity} pts`;
    }

    const totalPoints = GameState.committedStories.reduce((sum, s) => sum + s.storyPoints, 0);
    const el = document.getElementById('refinement-selected');
    el.textContent = `${totalPoints} pts`;
    el.classList.toggle('over-capacity', totalPoints > effectiveCapacity);
}

function commitToSprint() {
    if (GameState.committedStories.length === 0) {
        showToast('Select at least one story to commit to the sprint.', 'error');
        return;
    }

    // Check dependency violations
    const committedIds = GameState.committedStories.map(s => s.id);
    const completedIds = GameState.completedStories.map(s => s.id);
    const allAvailable = [...committedIds, ...completedIds];

    const violations = [];
    GameState.committedStories.forEach(story => {
        if (story.dependencies && story.dependencies.length > 0) {
            story.dependencies.forEach(depId => {
                if (!allAvailable.includes(depId)) {
                    const depStory = USER_STORIES.find(s => s.id === depId);
                    violations.push({ story: story.title, dependency: depStory ? depStory.title : depId });
                }
            });
        }
    });

    if (violations.length > 0) {
        const msg = violations.map(v => `"${v.story}" requires "${v.dependency}"`).join('\n');
        showToast(`🚫 Dependency blocked! ${msg}. Complete prerequisites first or accept delivery risk.`, 'error');
        // Store violations — will cause story failure during sprint
        GameState.dependencyViolations = violations;
        showLearningMoment('In real projects, starting work without dependencies met leads to rework and wasted effort. Plan story sequencing carefully during refinement.');
    } else {
        GameState.dependencyViolations = [];
    }

    // Hide refinement, show task assignment
    document.getElementById('refinement-screen').classList.add('hidden');
    showTaskAssignment();
}

// ============================================
// SPRINT PLANNING SCREEN (existing backlog/board view)
// ============================================

// ============================================
// TASK ASSIGNMENT SCREEN
// Player assigns sub-tasks to team members
// ============================================

function showTaskAssignment() {
    GameState.currentPhase = 'task-assignment';
    GameState.taskAssignments = {}; // { subtaskId: memberId }

    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    // Gather all subtasks from committed stories
    const allSubtasks = GameState.committedStories.flatMap(story =>
        (story.subtasks || []).map(st => ({ ...st, storyTitle: story.title }))
    );

    const teamBins = [
        { id: 'senior-dev', name: 'Marcus', role: 'Senior Dev', portrait: CHARACTER_PORTRAITS['senior-dev'] },
        { id: 'junior-dev', name: 'Aisha', role: 'Junior Dev', portrait: CHARACTER_PORTRAITS['junior-dev'] },
        { id: 'qa', name: 'Tom', role: 'QA', portrait: CHARACTER_PORTRAITS['qa'] },
        { id: 'sm', name: 'Priya', role: 'Scrum Master', portrait: CHARACTER_PORTRAITS['sm'] },
        { id: 'analyst', name: 'Selene', role: 'Analyst', portrait: CHARACTER_PORTRAITS['analyst'] }
    ];

    // Build conveyor UI
    modal.innerHTML = `
        <div class="conveyor-game">
            <div class="conveyor-header">
                <h2>🏭 Task Sorting Station</h2>
                <p class="conveyor-hint">Drag tasks from the belt to the right team member. Match skills for bonus points!</p>
                <div class="conveyor-stats">
                    <span class="conveyor-score" id="conv-score">Score: 0</span>
                    <span class="conveyor-remaining" id="conv-remaining">Tasks: ${allSubtasks.length}</span>
                    <span class="conveyor-timer" id="conv-timer">⏱ --</span>
                </div>
            </div>
            <div class="conveyor-belt" id="conveyor-belt">
                <div class="conveyor-track" id="conveyor-track"></div>
            </div>
            <div class="conveyor-bins" id="conveyor-bins">
                ${teamBins.map(b => `
                    <div class="conveyor-bin" data-member-id="${b.id}" id="bin-${b.id}">
                        <img src="${b.portrait}" class="conveyor-bin-portrait" alt="${b.name}" />
                        <span class="conveyor-bin-name">${b.name}</span>
                        <span class="conveyor-bin-role">${b.role}</span>
                        <div class="conveyor-bin-count" id="bin-count-${b.id}">0</div>
                    </div>
                `).join('')}
            </div>
            <div class="conveyor-done hidden" id="conveyor-done">
                <button class="btn-start-sprint" id="btn-conveyor-done">Continue to Sprint →</button>
            </div>
        </div>
    `;

    overlay.classList.remove('hidden');

    // Conveyor game state
    const convState = {
        subtasks: [...allSubtasks],
        queue: [],       // tasks currently on belt
        assigned: 0,
        score: 0,
        maxOnBelt: 4,
        spawnInterval: null,
        timerInterval: null,
        elapsed: 0,
        dragging: null
    };

    // Spawn tasks onto the belt
    function spawnTask() {
        if (convState.subtasks.length === 0 && convState.queue.length === 0) {
            clearInterval(convState.spawnInterval);
            checkDone();
            return;
        }
        if (convState.queue.length >= convState.maxOnBelt || convState.subtasks.length === 0) return;

        const task = convState.subtasks.shift();
        convState.queue.push(task);

        const typeIcon = task.type === 'dev' ? '💻' : task.type === 'test' ? '🧪' : task.type === 'analysis' ? '📊' : '📋';
        const el = document.createElement('div');
        el.className = 'conveyor-task';
        el.dataset.subtaskId = task.id;
        el.dataset.bestFit = task.bestFit;
        el.draggable = true;
        el.innerHTML = `
            <span class="conv-task-icon">${typeIcon}</span>
            <span class="conv-task-name">${task.name}</span>
            <span class="conv-task-pts">${task.points}pts</span>
        `;

        // Touch support
        el.addEventListener('touchstart', (e) => handleTouchStart(e, el), { passive: false });
        el.addEventListener('touchmove', handleTouchMove, { passive: false });
        el.addEventListener('touchend', (e) => handleTouchEnd(e, el, task, convState), { passive: false });

        // Drag events
        el.addEventListener('dragstart', (e) => {
            convState.dragging = { el, task };
            el.classList.add('conv-task-dragging');
            e.dataTransfer.setData('text/plain', task.id);
            e.dataTransfer.effectAllowed = 'move';
        });
        el.addEventListener('dragend', () => {
            el.classList.remove('conv-task-dragging');
            convState.dragging = null;
        });

        const track = document.getElementById('conveyor-track');
        track.appendChild(el);

        // Animate in
        requestAnimationFrame(() => el.classList.add('conv-task-visible'));
    }

    // Drop zones
    teamBins.forEach(bin => {
        const binEl = document.getElementById(`bin-${bin.id}`);

        binEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            binEl.classList.add('conveyor-bin-hover');
        });
        binEl.addEventListener('dragleave', () => {
            binEl.classList.remove('conveyor-bin-hover');
        });
        binEl.addEventListener('drop', (e) => {
            e.preventDefault();
            binEl.classList.remove('conveyor-bin-hover');
            if (!convState.dragging) return;

            const { el: taskEl, task } = convState.dragging;
            assignTask(task, bin.id, taskEl, convState);
        });
    });

    // Timer
    convState.timerInterval = setInterval(() => {
        convState.elapsed++;
        const timerEl = document.getElementById('conv-timer');
        if (timerEl) timerEl.textContent = `⏱ ${convState.elapsed}s`;
    }, 1000);

    // Start spawning
    spawnTask();
    spawnTask(); // Start with 2 on belt
    convState.spawnInterval = setInterval(spawnTask, 2000);

    function assignTask(task, memberId, taskEl, state) {
        const isGoodFit = task.bestFit === memberId;

        // Visual feedback
        taskEl.classList.add(isGoodFit ? 'conv-task-correct' : 'conv-task-wrong');
        setTimeout(() => taskEl.remove(), 400);

        // Remove from queue
        state.queue = state.queue.filter(t => t.id !== task.id);

        // Record assignment
        GameState.taskAssignments[task.id] = memberId;
        state.assigned++;

        // Score
        if (isGoodFit) {
            state.score += task.points * 10;
            flashBin(memberId, 'good');
        } else {
            state.score += task.points * 3;
            flashBin(memberId, 'bad');
        }

        // Update UI
        document.getElementById('conv-score').textContent = `Score: ${state.score}`;
        document.getElementById('conv-remaining').textContent = `Tasks: ${allSubtasks.length - state.assigned}`;
        const countEl = document.getElementById(`bin-count-${memberId}`);
        if (countEl) countEl.textContent = parseInt(countEl.textContent) + 1;

        checkDone();
    }

    function flashBin(memberId, type) {
        const binEl = document.getElementById(`bin-${memberId}`);
        binEl.classList.add(`conv-bin-flash-${type}`);
        setTimeout(() => binEl.classList.remove(`conv-bin-flash-${type}`), 600);
    }

    function checkDone() {
        if (convState.assigned >= allSubtasks.length) {
            clearInterval(convState.spawnInterval);
            clearInterval(convState.timerInterval);
            document.getElementById('conveyor-done').classList.remove('hidden');

            // Show final score
            const total = allSubtasks.length;
            const goodFits = allSubtasks.filter(st => GameState.taskAssignments[st.id] === st.bestFit).length;
            const pct = Math.round((goodFits / total) * 100);
            const scoreEl = document.getElementById('conv-score');
            scoreEl.textContent = `Final Score: ${convState.score} | ${pct}% skill match`;
        }
    }

    // Touch handling for mobile
    let touchClone = null;
    let touchTask = null;

    function handleTouchStart(e, el) {
        e.preventDefault();
        touchTask = convState.queue.find(t => t.id === el.dataset.subtaskId);
        if (!touchTask) return;

        touchClone = el.cloneNode(true);
        touchClone.classList.add('conv-task-touch-clone');
        document.body.appendChild(touchClone);
        const touch = e.touches[0];
        touchClone.style.left = (touch.clientX - 50) + 'px';
        touchClone.style.top = (touch.clientY - 20) + 'px';
        el.classList.add('conv-task-dragging');
    }

    function handleTouchMove(e) {
        e.preventDefault();
        if (!touchClone) return;
        const touch = e.touches[0];
        touchClone.style.left = (touch.clientX - 50) + 'px';
        touchClone.style.top = (touch.clientY - 20) + 'px';
    }

    function handleTouchEnd(e, el, task, state) {
        e.preventDefault();
        if (!touchClone) return;
        const touch = e.changedTouches[0];
        touchClone.remove();
        touchClone = null;
        el.classList.remove('conv-task-dragging');

        // Find which bin was dropped on
        const bins = document.querySelectorAll('.conveyor-bin');
        for (const bin of bins) {
            const rect = bin.getBoundingClientRect();
            if (touch.clientX >= rect.left && touch.clientX <= rect.right &&
                touch.clientY >= rect.top && touch.clientY <= rect.bottom) {
                assignTask(task, bin.dataset.memberId, el, state);
                return;
            }
        }
    }

    // Done button
    document.getElementById('btn-conveyor-done').addEventListener('click', () => {
        applyAssignmentEffects();
        overlay.classList.add('hidden');
        restoreModalStructure();
        finalizeSprint();
    }, { once: true });
}

function updateWorkloadDisplay() {
    // No longer needed — conveyor game handles display
}

function applyAssignmentEffects() {
    const allSubtasks = GameState.committedStories.flatMap(s => s.subtasks || []);
    let goodFits = 0;
    let badFits = 0;

    allSubtasks.forEach(st => {
        const assigned = GameState.taskAssignments[st.id];
        if (assigned === st.bestFit) {
            goodFits++;
        } else if (assigned) {
            badFits++;
        }
    });

    const total = allSubtasks.length;
    const fitRatio = goodFits / total;

    // Good assignments → bonus days, reduced debt
    if (fitRatio >= 0.7) {
        updateState({ sprintDays: GameState.sprintDays + 2 });
        showToast('Great task assignments! Team is well-aligned. (+2 effective days)', 'success');
    } else if (fitRatio < 0.3) {
        updateState({ technicalDebt: GameState.technicalDebt + 8 });
        showToast('Poor skill matching — expect slower progress and technical shortcuts. (+8 debt)', 'error');
    }

    // Overloaded members lose morale
    const workload = { 'senior-dev': 0, 'junior-dev': 0, 'qa': 0, 'sm': 0, 'analyst': 0 };
    allSubtasks.forEach(st => {
        const assigned = GameState.taskAssignments[st.id];
        if (assigned) workload[assigned] += st.points;
    });

    Object.entries(workload).forEach(([memberId, pts]) => {
        if (pts > 10 && GameState.teamMorale[memberId] !== undefined) {
            GameState.teamMorale[memberId] = clamp(GameState.teamMorale[memberId] - 10, 0, 100);
        }
    });
}

function finalizeSprint() {
    // Convert committed stories to board items
    GameState.backlogItems = GameState.committedStories.map(s => ({
        id: s.id,
        title: s.title,
        description: s.description,
        cost: s.cost,
        duration: Math.ceil(s.storyPoints * (GameState.sprintDays / GameState.sprintCapacity)),
        xpReward: s.xpReward,
        storyPoints: s.storyPoints,
        category: s.category,
        acceptanceCriteria: s.acceptanceCriteria || [],
        dependencies: s.dependencies || []
    }));
    GameState.boardItems = [];
    GameState.sprintTasksCompleted = 0;

    // Remove committed stories from product backlog
    const committedIds = GameState.committedStories.map(s => s.id);
    GameState.productBacklog = GameState.productBacklog.filter(s => !committedIds.includes(s.id));

    // Show planning screen
    showPlanningScreen();
}

function showPlanningScreen() {
    GameState.currentPhase = 'planning';
    document.getElementById('dashboard').style.display = '';
    document.getElementById('play-area').style.display = '';

    renderColumn('backlog');
    renderColumn('board');
    renderDashboard();

    setStatus(`Sprint ${GameState.currentSprint} Planning — drag stories to the board, then start the sprint.`);
}

// ============================================
// TASK CARD RENDERING
// ============================================

function loadBacklog() {
    // Now handled by commitToSprint() — this is a no-op for compatibility
    renderColumn('backlog');
    renderColumn('board');
    renderDashboard();
}

function renderColumn(column) {
    const isBacklog = column === 'backlog';
    const container = isBacklog ? UI.backlogDropzone : UI.boardDropzone;
    const items = isBacklog ? GameState.backlogItems : GameState.boardItems;

    container.innerHTML = '';

    if (items.length === 0) {
        const placeholder = document.createElement('p');
        placeholder.className = 'placeholder-text';
        placeholder.textContent = isBacklog
            ? 'No tasks remaining in backlog.'
            : 'Click tasks in the backlog to move them here.';
        container.appendChild(placeholder);
    } else {
        items.forEach(task => {
            container.appendChild(createTaskCard(task, isBacklog));
        });
    }
}

function createTaskCard(task, inBacklog) {
    const dependencyIds = task.dependencies || [];
    const completedIds = new Set(GameState.completedStories.map(s => s.id));
    const currentSprintIds = new Set([
        ...GameState.backlogItems.map(item => item.id),
        ...GameState.boardItems.map(item => item.id)
    ]);

    const dependencyInfo = dependencyIds.map(depId => {
        const depStory = USER_STORIES.find(s => s.id === depId);
        let status = 'unmet';
        if (completedIds.has(depId)) status = 'met';
        else if (currentSprintIds.has(depId)) status = 'planned';
        return {
            label: depStory ? depStory.title : depId,
            status
        };
    });

    const hasBlockedDependencies = dependencyInfo.some(dep => dep.status === 'unmet');
    const dependenciesHTML = dependencyInfo.length > 0
        ? `<div class="task-dependencies ${hasBlockedDependencies ? 'task-dependencies-blocked' : ''}">
            <span class="deps-label">Requires:</span>
            ${dependencyInfo.map(dep => `<span class="dep-chip dep-${dep.status}">${dep.label}</span>`).join('')}
        </div>`
        : '';

    const card = document.createElement('div');
    card.className = 'task-card'
        + (inBacklog ? ' task-card--backlog' : ' task-card--board')
        + (hasBlockedDependencies ? ' task-card--blocked' : '');
    card.setAttribute('data-task-id', task.id);
    card.setAttribute('draggable', 'true');

    card.innerHTML = `
        <div class="task-card-header">
            <h3 class="task-card-title">${task.title}</h3>
            ${!inBacklog ? '<span class="task-return-hint">&#8617; click to return</span>' : ''}
        </div>
        <p class="task-card-desc">${task.description}</p>
        ${dependenciesHTML}
        <div class="task-card-meta">
            ${task.category ? `<span class="meta-tag meta-category">${task.category}</span>` : ''}
            ${task.storyPoints ? `<span class="meta-tag meta-points">${task.storyPoints} pts</span>` : ''}
            <span class="meta-tag meta-cost">£${task.cost.toLocaleString('en-GB')}</span>
            <span class="meta-tag meta-duration">${task.duration} days</span>
            <span class="meta-tag meta-xp">+${task.xpReward} XP</span>
        </div>
    `;

    // Drag-and-drop events
    card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        dragSource = inBacklog ? 'backlog' : 'board';
        card.classList.add('dragging');
    });
    card.addEventListener('dragend', () => {
        card.classList.remove('dragging');
        dragSource = null;
    });

    // Click handlers — backlog cards move to board, board cards return
    if (inBacklog) {
        card.addEventListener('click', () => moveTaskToBoard(task.id));
    } else {
        card.addEventListener('click', () => moveTaskToBacklog(task.id));
    }

    return card;
}

// ============================================
// TASK MOVEMENT & VALIDATION
// ============================================

function moveTaskToBoard(taskId) {
    if (GameState.gameOver) return;

    const taskIndex = GameState.backlogItems.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const task = GameState.backlogItems[taskIndex];

    if (task.cost > GameState.budget) {
        showToast(`Insufficient budget! "${task.title}" costs £${task.cost.toLocaleString('en-GB')} but you only have ${formatCurrency(GameState.budget)} remaining.`, 'error');
        return;
    }

    if (task.duration > GameState.sprintDays) {
        showToast(`Not enough time! "${task.title}" requires ${task.duration} days but you only have ${GameState.sprintDays} days remaining.`, 'error');
        return;
    }

    GameState.backlogItems.splice(taskIndex, 1);
    GameState.boardItems.push(task);
    GameState.sprintTasksCompleted++;

    updateState({
        budget: GameState.budget - task.cost,
        sprintDays: GameState.sprintDays - task.duration,
        xp: GameState.xp + task.xpReward
    });

    renderColumn('backlog');
    renderColumn('board');

    showToast(`Added "${task.title}" to sprint. +${task.xpReward} XP earned.`, 'success');
    setStatus(`Added "${task.title}" to sprint. +${task.xpReward} XP earned.`);
}

/**
 * Returns a task from the Active Sprint Board back to the Backlog.
 * Refunds cost, time, and XP.
 */
function moveTaskToBacklog(taskId) {
    if (GameState.gameOver) return;

    const taskIndex = GameState.boardItems.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const task = GameState.boardItems[taskIndex];

    GameState.boardItems.splice(taskIndex, 1);
    GameState.backlogItems.push(task);
    GameState.sprintTasksCompleted = Math.max(0, GameState.sprintTasksCompleted - 1);

    updateState({
        budget: GameState.budget + task.cost,
        sprintDays: GameState.sprintDays + task.duration,
        xp: GameState.xp - task.xpReward
    });

    renderColumn('backlog');
    renderColumn('board');

    showToast(`Returned "${task.title}" to backlog. Budget and time refunded.`, 'info');
    setStatus(`Returned "${task.title}" to backlog.`);
}

// ============================================
// TOAST NOTIFICATIONS
// Supports error, success, and info types.
// ============================================

function showToast(message, type = 'error') {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function showLearningMoment(message) {
    let container = document.getElementById('learning-moment-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'learning-moment-container';
        container.className = 'learning-moment-container';
        document.body.appendChild(container);
    }

    const moment = document.createElement('div');
    moment.className = 'learning-moment';
    moment.innerHTML = `<span class="learning-icon">💡</span><span class="learning-text">${message}</span>`;
    container.appendChild(moment);

    setTimeout(() => {
        moment.classList.add('learning-moment-fade-out');
        setTimeout(() => moment.remove(), 500);
    }, 7000);
}

// ============================================
// SCENARIO-SPECIFIC RISK EVENTS
// Additional events triggered based on the active project type.
// ============================================
const SCENARIO_RISK_EVENTS = {
    healthapp: [
        {
            id: 'h-risk-1', title: 'Clinical Data Breach Alert',
            image: 'assets/scene_crisis.jpg', icon: '<span class="event-icon icon-lock"></span>',
            description: 'A vulnerability scanner flagged potential patient data exposure. The Information Commissioner\'s Office must be notified within 72 hours if confirmed.',
            choices: [
                { label: 'Immediate lockdown & forensic audit', impact: 'Budget −£15,000 | Health +10', effect: { budget: -15000, projectHealth: 10 }, learningMoment: 'GDPR mandates breach notification within 72 hours. Immediate containment limits damage and demonstrates due diligence to regulators.' },
                { label: 'Patch the vulnerability quietly', impact: 'Free | Health −20 | Satisfaction −15%', effect: { projectHealth: -20, stakeholderSatisfaction: -15 }, learningMoment: 'Concealing breaches violates GDPR Article 33. Fines can reach €20M or 4% of annual turnover. Transparency is legally and ethically required.' },
                { label: 'Engage external security consultants', impact: 'Budget −£8,000 | Days −3', effect: { budget: -8000, sprintDays: -3 }, learningMoment: 'External experts bring objectivity and specialised tools. In healthcare, independent audits carry more weight with regulators than internal reviews.' }
            ]
        },
        {
            id: 'h-risk-2', title: 'Device Fragmentation Issue',
            image: 'assets/scene_blocked.jpg', icon: '<span class="event-icon icon-warn"></span>',
            description: 'The app crashes on Samsung devices running Android 11. This affects 22% of the target patient population.',
            choices: [
                { label: 'Dedicated compatibility sprint', impact: 'Budget −£6,000 | Days −4 | Full coverage', effect: { budget: -6000, sprintDays: -4, projectHealth: 5 }, learningMoment: 'Device fragmentation is the #1 mobile challenge. Testing on real devices (not just emulators) catches issues that affect real patients.' },
                { label: 'Exclude affected devices from launch', impact: 'Satisfaction −20%', effect: { stakeholderSatisfaction: -20 }, learningMoment: 'Excluding devices excludes patients. In health apps, accessibility is not optional — NHS Digital requires broad device support for equity of access.' },
                { label: 'Use a cross-platform framework workaround', impact: 'Budget −£3,000 | Health −10', effect: { budget: -3000, projectHealth: -10 }, learningMoment: 'Quick framework patches may introduce new issues. Technical debt in health apps can have patient safety implications — proceed with caution.' }
            ]
        },
        {
            id: 'h-risk-3', title: 'NHS Integration API Change',
            image: 'assets/scene_blocked.jpg', icon: '<span class="event-icon icon-trend"></span>',
            description: 'NHS Spine has updated their FHIR API specification. Your patient lookup module is now incompatible.',
            choices: [
                { label: 'Rewrite integration layer', impact: 'Budget −£10,000 | Days −5', effect: { budget: -10000, sprintDays: -5 }, learningMoment: 'Healthcare APIs evolve with regulatory changes. Building adapter patterns (anti-corruption layers) isolates your code from external API volatility.' },
                { label: 'Use the deprecated version with fallback', impact: 'Health −15 | Satisfaction −5%', effect: { projectHealth: -15, stakeholderSatisfaction: -5 }, learningMoment: 'Deprecated APIs get switched off without warning. In clinical systems, an API failure during a consultation could delay patient care.' },
                { label: 'Partner with NHS Digital for guidance', impact: 'Budget −£4,000 | Days −2', effect: { budget: -4000, sprintDays: -2 }, learningMoment: 'Engaging directly with platform providers often reveals upcoming changes early. Proactive partnerships reduce surprise in regulated industries.' }
            ]
        }
    ],
    dataplatform: [
        {
            id: 'd-risk-1', title: 'Data Quality Crisis',
            image: 'assets/scene_crisis.jpg', icon: '<span class="event-icon icon-fire"></span>',
            description: 'The CEO\'s dashboard is showing impossible numbers — negative revenue and 300% growth. Source data has been corrupted upstream.',
            choices: [
                { label: 'Halt all reports & investigate source', impact: 'Budget −£5,000 | Days −4 | Trust preserved', effect: { budget: -5000, sprintDays: -4, stakeholderSatisfaction: 5 }, learningMoment: 'Bad data erodes trust faster than no data. Data quality gates should block propagation of known-bad records — "garbage in, garbage out" is a real business risk.' },
                { label: 'Add data quality filters downstream', impact: 'Budget −£3,000 | Health −10', effect: { budget: -3000, projectHealth: -10 }, learningMoment: 'Filtering downstream masks the root cause. The issue will resurface in other reports. Fix data at the source, not the symptom.' },
                { label: 'Show "data under review" disclaimer', impact: 'Satisfaction −15%', effect: { stakeholderSatisfaction: -15 }, learningMoment: 'Stakeholders remember when they can\'t trust your data. A single public data error can set adoption back months — proactive quality is cheaper than reactive trust repair.' }
            ]
        },
        {
            id: 'd-risk-2', title: 'ML Model Bias Detected',
            image: 'assets/scene_overwhelmed.jpg', icon: '<span class="event-icon icon-warn"></span>',
            description: 'The churn prediction model has a 40% higher false-positive rate for customers under 25. Marketing is about to launch a retention campaign based on it.',
            choices: [
                { label: 'Retrain model with balanced dataset', impact: 'Budget −£12,000 | Days −5 | Model fair', effect: { budget: -12000, sprintDays: -5, projectHealth: 10 }, learningMoment: 'Model bias can cause discrimination and legal liability. Fairness metrics (demographic parity, equalized odds) should be part of every ML model\'s acceptance criteria.' },
                { label: 'Add bias warning to predictions', impact: 'Budget −£2,000 | Satisfaction −10%', effect: { budget: -2000, stakeholderSatisfaction: -10 }, learningMoment: 'Warnings are better than nothing, but don\'t fix the underlying issue. Biased models lead to biased business decisions — transparency alone isn\'t sufficient.' },
                { label: 'Ship as-is (low visibility risk)', impact: 'Health −20', effect: { projectHealth: -20 }, learningMoment: 'Shipping biased models creates legal, ethical, and reputational risk. The EU AI Act classifies this as a high-risk use case requiring fairness documentation.' }
            ]
        },
        {
            id: 'd-risk-3', title: 'Cloud Cost Spike',
            image: 'assets/scene_crisis.jpg', icon: '<span class="event-icon icon-trend"></span>',
            description: 'Overnight batch processing triggered auto-scaling. The monthly cloud bill is projected to exceed budget by £25,000.',
            choices: [
                { label: 'Emergency cost optimisation sprint', impact: 'Budget −£5,000 | Days −3', effect: { budget: -5000, sprintDays: -3 }, learningMoment: 'Cloud cost management requires guardrails from day one. Spend alerts, reserved instances, and query optimisation should be in the Definition of Done for data pipelines.' },
                { label: 'Set hard spending limits', impact: 'Health −15 | Pipeline may throttle', effect: { projectHealth: -15 }, learningMoment: 'Hard limits protect budget but may kill critical jobs mid-run. Data platforms need graceful degradation — prioritise essential pipelines over ad-hoc queries.' },
                { label: 'Absorb the cost this month', impact: 'Budget −£25,000', effect: { budget: -25000 }, learningMoment: 'Absorbing costs without fixing the root cause guarantees it happens again. FinOps practices (tagging, budgets, right-sizing) prevent cloud bill surprises.' }
            ]
        }
    ],
    cloudsync: [] // default project uses the generic RISK_EVENTS only
};

function getScenarioRiskEvents() {
    const scenarioId = GameState.scenario || 'cloudsync';
    const scenarioEvents = SCENARIO_RISK_EVENTS[scenarioId] || [];
    return [...RISK_EVENTS, ...scenarioEvents];
}

// ============================================
// RISK EVENTS (7 total)
// Random incidents triggered when a sprint starts.
// ============================================
const RISK_EVENTS = [
    {
        id: 'risk-1',
        title: 'Server Crash',
        image: 'assets/scene_crisis.jpg',
        icon: '<span class="event-icon icon-fire"></span>',
        description: 'The production server went down overnight. Clients are affected and the team is scrambling. How do you respond?',
        choices: [
            { label: 'Emergency cloud migration', impact: 'Budget −£5,000 | Health preserved', effect: { budget: -5000 }, learningMoment: 'In real projects, cloud redundancy and disaster recovery plans prevent costly emergency migrations. Investing in infrastructure upfront saves more long-term.' },
            { label: 'Patch and restart (risky)', impact: 'Free | Health −20', effect: { projectHealth: -20 }, learningMoment: 'Quick patches without root cause analysis often lead to recurring failures. Studies show 60% of "quick fixes" create new issues within 30 days.' },
            { label: 'Overtime weekend fix', impact: 'Budget −£2,000 | Health −10 | Satisfaction −5%', effect: { budget: -2000, projectHealth: -10, stakeholderSatisfaction: -5 }, learningMoment: 'Overtime may seem cheaper, but it burns out the team and often produces lower-quality solutions due to fatigue. Sustainable pace is a core Agile principle.' }
        ]
    },
    {
        id: 'risk-2',
        title: 'Key Developer Sick',
        image: 'assets/scene_blocked.jpg',
        icon: '<span class="event-icon icon-medic"></span>',
        description: 'Your lead developer is out for the rest of the sprint with no notice. Critical tasks are blocked. What\'s your plan?',
        choices: [
            { label: 'Hire a contractor immediately', impact: 'Budget −£8,000 | Sprint continues smoothly', effect: { budget: -8000 }, learningMoment: 'The "bus factor" measures project risk if key people leave. Teams with high bus factors (cross-trained members) recover faster from absences.' },
            { label: 'Redistribute work to the team', impact: 'Free | Health −15 | Days −3', effect: { projectHealth: -15, sprintDays: -3 }, learningMoment: 'Redistributing work builds team resilience but can overload others. In Scrum, the team self-organises to handle gaps — but capacity must be honestly re-assessed.' },
            { label: 'Delay affected tasks to next sprint', impact: 'Satisfaction −15%', effect: { stakeholderSatisfaction: -15 }, learningMoment: 'Transparent communication about delays builds long-term trust. Stakeholders prefer honest timelines over missed promises — this is a core Agile value.' }
        ]
    },
    {
        id: 'risk-3',
        title: 'Scope Creep Request',
        image: 'assets/scene_overwhelmed.jpg',
        icon: '<span class="event-icon icon-trend"></span>',
        description: 'A senior stakeholder insists on adding a "small" feature mid-sprint. The team is already stretched thin. How do you handle it?',
        choices: [
            { label: 'Accept and absorb the work', impact: 'Satisfaction +10% | Health −25 | Days −4', effect: { stakeholderSatisfaction: 10, projectHealth: -25, sprintDays: -4 }, learningMoment: 'Accepting scope changes mid-sprint violates the Sprint Goal. The Scrum Guide states: nothing that endangers the Sprint Goal should be added during the sprint.' },
            { label: 'Negotiate for next sprint', impact: 'Satisfaction −10% | Project stays on track', effect: { stakeholderSatisfaction: -10 }, learningMoment: 'Saying "not now, but next sprint" is the Scrum-recommended approach. It protects the current sprint while showing stakeholders their request is valued.' },
            { label: 'Propose a trade-off (swap a task)', impact: 'Budget −£3,000 | Health −5', effect: { budget: -3000, projectHealth: -5 }, learningMoment: 'Trading scope (removing one item to add another) respects sprint capacity. This is a valid negotiation tactic that keeps WIP manageable.' }
        ]
    },
    {
        id: 'risk-4',
        title: 'Data Breach Scare',
        image: 'assets/scene_crisis.jpg',
        icon: '<span class="event-icon icon-lock"></span>',
        description: 'The security team flagged suspicious activity in the staging environment. Logs show unusual access patterns. There may have been a data leak.',
        choices: [
            { label: 'Full security lockdown & investigation', impact: 'Budget −£10,000 | Health +5 | Days −5', effect: { budget: -10000, projectHealth: 5, sprintDays: -5 }, learningMoment: 'Security incidents cost an average of £3.4M if not contained quickly. The cost of investigation is always less than the cost of a breach reaching production.' },
            { label: 'Rotate credentials and monitor', impact: 'Budget −£3,000 | Health −10', effect: { budget: -3000, projectHealth: -10 }, learningMoment: 'Credential rotation is a good first step but without investigation, the root cause remains. This is a calculated risk — acceptable if monitoring is robust.' },
            { label: 'Acknowledge but defer to next sprint', impact: 'Free | Health −25 | Satisfaction −10%', effect: { projectHealth: -25, stakeholderSatisfaction: -10 }, learningMoment: 'Deferring security issues is one of the riskiest decisions in software. Regulatory fines (GDPR: up to 4% of revenue) make this far more expensive than early action.' }
        ]
    },
    {
        id: 'risk-5',
        title: 'Third-Party API Deprecation',
        image: 'assets/scene_blocked.jpg',
        icon: '<span class="event-icon icon-warn"></span>',
        description: 'A critical third-party API your system depends on just announced end-of-life in 30 days. Several modules rely on it.',
        choices: [
            { label: 'Build an in-house replacement', impact: 'Budget −£12,000 | Days −6 | Long-term stability', effect: { budget: -12000, sprintDays: -6, projectHealth: 10 }, learningMoment: 'Building in-house gives full control but is expensive. Real teams weigh "build vs buy" by considering maintenance cost, not just initial development.' },
            { label: 'Migrate to a competing service', impact: 'Budget −£6,000 | Health −5', effect: { budget: -6000, projectHealth: -5 }, learningMoment: 'Migrating to another vendor is faster but creates the same dependency risk. Evaluate vendor stability, SLAs, and exit strategies before committing.' },
            { label: 'Negotiate an extension with the vendor', impact: 'Budget −£2,000 | Satisfaction −5%', effect: { budget: -2000, stakeholderSatisfaction: -5 }, learningMoment: 'Vendor negotiations buy time but don\'t solve the root problem. Use this breathing room to plan a proper migration — don\'t let it become permanent technical debt.' }
        ]
    },
    {
        id: 'risk-6',
        title: 'Regulatory Compliance Audit',
        image: 'assets/scene_warning.jpg',
        icon: '<span class="event-icon icon-doc"></span>',
        description: 'An unexpected compliance audit has been scheduled. The team needs to prepare documentation and demonstrate GDPR adherence immediately.',
        choices: [
            { label: 'Dedicate the team to full compliance', impact: 'Days −5 | Health +10 | Satisfaction +10%', effect: { sprintDays: -5, projectHealth: 10, stakeholderSatisfaction: 10 }, learningMoment: 'Compliance is non-negotiable in regulated industries. Teams that build compliance into their DoD avoid these costly emergency preparations.' },
            { label: 'Hire a compliance consultant', impact: 'Budget −£7,000 | Satisfaction +5%', effect: { budget: -7000, stakeholderSatisfaction: 5 }, learningMoment: 'External expertise accelerates compliance but the team must still own the knowledge. Pair your developers with the consultant for knowledge transfer.' },
            { label: 'Provide minimal documentation', impact: 'Free | Health −20 | Satisfaction −15%', effect: { projectHealth: -20, stakeholderSatisfaction: -15 }, learningMoment: 'Cutting corners on compliance can result in fines, lawsuits, and loss of customer trust. The short-term time saving is rarely worth the long-term risk.' }
        ]
    },
    {
        id: 'risk-7',
        title: 'Team Conflict',
        image: 'assets/scene_conflict.png',
        icon: '<span class="event-icon icon-clash"></span>',
        description: 'Two senior developers have a fundamental disagreement about the architecture. The team is divided and productivity has dropped. How do you mediate?',
        choices: [
            { label: 'Facilitate a design review session', impact: 'Days −2 | Health +5 | XP +15', effect: { sprintDays: -2, projectHealth: 5, xp: 15 }, learningMoment: 'Facilitated technical discussions lead to better architecture decisions. The Scrum Master role exists specifically to help teams resolve conflicts constructively.' },
            { label: 'Make the call yourself as PM', impact: 'Health −10 | Satisfaction −5% | Quick resolution', effect: { projectHealth: -10, stakeholderSatisfaction: -5 }, learningMoment: 'Top-down technical decisions undermine team autonomy — a core Agile principle. Self-organising teams produce better solutions when given space to debate.' },
            { label: 'Bring in an external architect', impact: 'Budget −£5,000 | Health +10', effect: { budget: -5000, projectHealth: 10 }, learningMoment: 'External experts can break deadlocks objectively, but rely on them sparingly. The goal is to build internal capability, not external dependency.' }
        ]
    }
];

// ============================================
// STAKEHOLDER DIALOGUES (6 total)
// Meeting conversations with branching choices.
// ============================================
const STAKEHOLDER_DIALOGUES = [
    {
        id: 'dialogue-1',
        title: 'Quarterly Review Meeting',
        image: 'assets/scene_meeting.jpg',
        icon: '<span class="event-icon icon-person"></span>',
        description: 'The Product Owner says: "The board is asking why we haven\'t shipped Feature X yet. They\'re not happy with the pace. What do you tell them?"',
        choices: [
            { label: '"We\'re prioritising quality over speed — here\'s our test coverage data."', impact: 'Satisfaction +10% | XP +10', effect: { stakeholderSatisfaction: 10, xp: 10 }, learningMoment: 'Backing claims with data builds trust. In Agile, transparency through metrics (velocity, coverage, burndown) is more persuasive than promises.' },
            { label: '"We can fast-track it, but we\'ll need to cut testing."', impact: 'Satisfaction +5% | Health −15', effect: { stakeholderSatisfaction: 5, projectHealth: -15 }, learningMoment: 'Cutting testing to meet deadlines is one of the most common — and costly — shortcuts. Defects found in production cost 10-100x more to fix than those caught in testing.' }
        ]
    },
    {
        id: 'dialogue-2',
        title: 'Budget Committee Check-in',
        image: 'assets/scene_meeting.jpg',
        icon: '<span class="event-icon icon-money"></span>',
        description: 'The Finance Director asks: "Your burn rate is higher than projected. Can you justify the additional spend, or should we tighten the budget?"',
        choices: [
            { label: '"The investment in CI/CD will save us 30% on future sprints."', impact: 'Satisfaction +15% | Budget −£2,000', effect: { stakeholderSatisfaction: 15, budget: -2000, xp: 15 }, learningMoment: 'Justifying technical investments with ROI data is essential. CI/CD pipelines typically reduce deployment failures by 50% and save hours per release cycle.' },
            { label: '"We\'ll reduce scope to stay within budget."', impact: 'Satisfaction −10% | Budget preserved', effect: { stakeholderSatisfaction: -10 }, learningMoment: 'Scope reduction is a valid budget control tool. In Agile, we deliver the highest-value features first — so cutting low-priority items protects the most important work.' }
        ]
    },
    {
        id: 'dialogue-3',
        title: 'Team Morale Discussion',
        image: 'assets/scene_teamwork.jpg',
        icon: '<span class="event-icon icon-heart"></span>',
        description: 'The Scrum Master reports: "The team is burning out. Two members have flagged concerns about workload. The stakeholders want more output. What\'s your call?"',
        choices: [
            { label: '"Let\'s give the team a recovery day and reset expectations."', impact: 'Health +10 | Satisfaction −5%', effect: { projectHealth: 10, stakeholderSatisfaction: -5, xp: 10 }, learningMoment: 'Sustainable pace is an Agile principle. Research shows burned-out teams make 3x more errors. A short recovery prevents longer-term productivity loss.' },
            { label: '"Push through — we\'ll celebrate after the release."', impact: 'Satisfaction +5% | Health −20', effect: { stakeholderSatisfaction: 5, projectHealth: -20 }, learningMoment: 'Pushing through burnout leads to turnover, bugs, and declining velocity. Teams that ignore burnout signals typically see a 40% productivity drop within weeks.' }
        ]
    },
    {
        id: 'dialogue-4',
        title: 'CEO Strategic Pivot',
        image: 'assets/scene_meeting.jpg',
        icon: '<span class="event-icon icon-building"></span>',
        description: 'The CEO drops by unexpectedly: "We\'re pivoting our target market. I need the product to support enterprise clients by next quarter. Can your team adapt?"',
        choices: [
            { label: '"We\'ll create a phased roadmap to get there incrementally."', impact: 'Satisfaction +15% | XP +20', effect: { stakeholderSatisfaction: 15, xp: 20 }, learningMoment: 'Incremental delivery is Agile\'s superpower. Breaking big pivots into small, deliverable increments reduces risk and lets you get feedback at each step.' },
            { label: '"That would require doubling the team — here\'s the cost."', impact: 'Satisfaction −5% | Budget −£5,000', effect: { stakeholderSatisfaction: -5, budget: -5000, xp: 10 }, learningMoment: 'Being honest about resource constraints builds credibility. Brook\'s Law: adding people to a late project makes it later. Scaling needs planning, not just headcount.' }
        ]
    },
    {
        id: 'dialogue-5',
        title: 'Client Feature Request',
        image: 'assets/scene_meeting.jpg',
        icon: '<span class="event-icon icon-speech"></span>',
        description: 'Your biggest client calls: "We love the product, but we desperately need SSO integration. Can you prioritise it? We\'ll renew for 2 years if you do."',
        choices: [
            { label: '"We\'ll slot it into the current sprint as a priority."', impact: 'Satisfaction +20% | Days −5 | Budget −£4,000', effect: { stakeholderSatisfaction: 20, sprintDays: -5, budget: -4000 }, learningMoment: 'Client pressure is real, but mid-sprint changes disrupt flow and increase context switching. The short-term win may cost more than the revenue gained.' },
            { label: '"It\'s on the roadmap for next quarter — let\'s align timelines."', impact: 'Satisfaction −5% | XP +10', effect: { stakeholderSatisfaction: -5, xp: 10 }, learningMoment: 'Setting expectations through a roadmap shows professionalism. Clients respect teams that deliver reliably over those that promise everything immediately.' }
        ]
    },
    {
        id: 'dialogue-6',
        title: 'Security Incident Briefing',
        image: 'assets/scene_warning.jpg',
        icon: '<span class="event-icon icon-shield"></span>',
        description: 'The CISO requests a meeting: "We had a near-miss security incident last week. I want to know how your team is handling security in this project."',
        choices: [
            { label: '"We\'ve integrated security into our CI pipeline with automated scanning."', impact: 'Satisfaction +10% | Health +5 | XP +15', effect: { stakeholderSatisfaction: 10, projectHealth: 5, xp: 15 }, learningMoment: 'DevSecOps — integrating security into CI/CD — catches vulnerabilities 100x cheaper than finding them in production. It\'s now considered industry best practice.' },
            { label: '"Security is scheduled for a later phase — we\'re focused on features now."', impact: 'Satisfaction −15% | Health −10', effect: { stakeholderSatisfaction: -15, projectHealth: -10 }, learningMoment: 'Deferring security is the #1 cause of breaches. "Shift left" means building security in from day one — retrofitting it later costs 6x more on average.' }
        ]
    }
];

// ============================================
// ACHIEVEMENTS (8 badges)
// ============================================
const ACHIEVEMENTS = [
    { id: 'under-budget', title: 'Under Budget', icon: 'money', desc: 'Finish with 50%+ budget remaining' },
    { id: 'perfect-health', title: 'Perfect Health', icon: 'heart', desc: 'Finish with 100% project health' },
    { id: 'crowd-pleaser', title: 'Crowd Pleaser', icon: 'star', desc: 'Finish with 90%+ stakeholder satisfaction' },
    { id: 'speed-demon', title: 'Speed Demon', icon: 'bolt', desc: 'Assign 5+ tasks in a single sprint' },
    { id: 'xp-master', title: 'XP Master', icon: 'target', desc: 'Earn 200+ total XP' },
    { id: 'survivor', title: 'Survivor', icon: 'shield', desc: 'Win with health at or below 20%' },
    { id: 'diplomat', title: 'Diplomat', icon: 'handshake', desc: 'Attend 4+ stakeholder meetings' },
    { id: 'flawless', title: 'Flawless Victory', icon: 'crown', desc: 'Achieve A+ grade' },
    { id: 'debt-free', title: 'Clean Code', icon: 'star', desc: 'Finish with 0% technical debt' },
    { id: 'team-player', title: 'Team Player', icon: 'heart', desc: 'Keep all team morale above 70%' }
];

// ============================================
// TEAM MEMBER EVENTS
// Unique problems triggered by specific team members.
// ============================================
const TEAM_EVENTS = [
    {
        memberId: 'junior-dev',
        title: 'Aisha Underestimated a Story',
        image: 'assets/scene_overwhelmed.jpg',
        icon: '<span class="event-icon icon-warn"></span>',
        description: 'Aisha confidently took on the authentication module but has hit a wall with OAuth flows. She\'s been stuck for 2 days and hasn\'t asked for help. The story is now at risk.',
        choices: [
            { label: 'Pair her with Marcus for mentoring', impact: 'Days -2 | Aisha morale +15 | Health +5', effect: { sprintDays: -2, projectHealth: 5 }, moraleEffect: { 'junior-dev': 15, 'senior-dev': -5 }, learningMoment: 'Pair programming accelerates learning and catches errors early. Studies show paired developers produce 15% fewer defects while building team knowledge.' },
            { label: 'Reassign the story to Marcus', impact: 'Days -1 | Aisha morale -20 | Fast fix', effect: { sprintDays: -1 }, moraleEffect: { 'junior-dev': -20, 'senior-dev': -5 }, learningMoment: 'Reassignment is fast but damages psychological safety. Team members who fear having work taken away stop raising blockers early — making future problems worse.' },
            { label: 'Give her more time to figure it out', impact: 'Days -4 | Debt +10 | Aisha morale +5', effect: { sprintDays: -4, technicalDebt: 10 }, moraleEffect: { 'junior-dev': 5 }, learningMoment: 'Autonomy without support leads to technical debt. A good Scrum Master creates an environment where asking for help is normal — not a sign of weakness.' }
        ]
    },
    {
        memberId: 'senior-dev',
        title: 'Marcus Refuses the Tech Stack',
        image: 'assets/scene_conflict.png',
        icon: '<span class="event-icon icon-clash"></span>',
        description: 'Marcus has written a passionate Slack essay about why the chosen framework is "fundamentally flawed." He\'s pushing for a complete rewrite using his preferred stack. The team is divided.',
        choices: [
            { label: 'Call a team architecture review', impact: 'Days -3 | Health +10 | Marcus morale +10', effect: { sprintDays: -3, projectHealth: 10 }, moraleEffect: { 'senior-dev': 10, 'junior-dev': 5 }, learningMoment: 'Architecture Decision Records (ADRs) document why choices were made. Structured reviews channel passion into productive outcomes and prevent endless debates.' },
            { label: 'Override him — stick with the plan', impact: 'Marcus morale -25 | No time lost', effect: {}, moraleEffect: { 'senior-dev': -25 }, learningMoment: 'Ignoring senior engineers\' concerns damages trust and motivation. Even if the decision stands, the reasoning must be communicated — people accept decisions they understand.' },
            { label: 'Compromise — adopt his suggestion for one module', impact: 'Budget -£3,000 | Debt +8 | Marcus morale +15', effect: { budget: -3000, technicalDebt: 8 }, moraleEffect: { 'senior-dev': 15 }, learningMoment: 'Mixed tech stacks increase complexity. Compromises feel fair but can create maintenance headaches — two frameworks means two sets of expertise needed.' }
        ]
    },
    {
        memberId: 'qa',
        title: 'Tom Found a Critical Bug',
        image: 'assets/scene_crisis.jpg',
        icon: '<span class="event-icon icon-fire"></span>',
        description: 'Tom\'s automated test suite caught a data corruption bug in production that nobody else noticed. It\'s affecting 5% of user sessions. It needs immediate attention but the sprint is packed.',
        choices: [
            { label: 'Stop everything — fix the bug now', impact: 'Days -3 | Debt -15 | Health +10 | Tom morale +10', effect: { sprintDays: -3, technicalDebt: -15, projectHealth: 10 }, moraleEffect: { 'qa': 10 }, learningMoment: 'Production bugs affecting users are always urgent. The \'stop the line\' principle from Lean manufacturing means quality issues halt everything until resolved.' },
            { label: 'Hotfix it minimally and move on', impact: 'Days -1 | Debt +5 | Satisfaction -5%', effect: { sprintDays: -1, technicalDebt: 5, stakeholderSatisfaction: -5 }, moraleEffect: { 'qa': -10 }, learningMoment: 'Hotfixes that don\'t address root cause often create more bugs. Each patch adds complexity, making the next fix harder — this is how technical debt compounds.' },
            { label: 'Log it for next sprint', impact: 'Debt +15 | Health -10 | Satisfaction -10%', effect: { technicalDebt: 15, projectHealth: -10, stakeholderSatisfaction: -10 }, moraleEffect: { 'qa': -20 }, learningMoment: 'Ignoring known production bugs erodes user trust and team morale. QA engineers who feel ignored stop reporting issues — creating a dangerous blind spot.' }
        ]
    },
    {
        memberId: 'sm',
        title: 'Priya Flagged a Process Issue',
        image: 'assets/scene_warning.jpg',
        icon: '<span class="event-icon icon-doc"></span>',
        description: 'Priya noticed the team is skipping code reviews and the definition of done. Velocity looks good on paper, but quality is slipping. She wants to slow down and enforce standards.',
        choices: [
            { label: 'Enforce strict code reviews immediately', impact: 'Days -2 | Debt -10 | Health +10', effect: { sprintDays: -2, technicalDebt: -10, projectHealth: 10 }, moraleEffect: { 'sm': 10, 'senior-dev': 5, 'junior-dev': -5 }, learningMoment: 'The Definition of Done exists to prevent \'undone\' work from accumulating. Teams that enforce DoD consistently have 40% fewer production defects.' },
            { label: 'Keep the pace — we\'ll fix quality later', impact: 'Debt +12 | Satisfaction +5% | Priya morale -15', effect: { technicalDebt: 12, stakeholderSatisfaction: 5 }, moraleEffect: { 'sm': -15, 'qa': -10 }, learningMoment: '\'We\'ll fix it later\' is the most expensive phrase in software. Technical debt compounds like financial debt — interest payments (bugs, slowdowns) grow every sprint.' },
            { label: 'Compromise — reviews only for critical paths', impact: 'Days -1 | Debt -5 | Balanced', effect: { sprintDays: -1, technicalDebt: -5 }, moraleEffect: { 'sm': 5 }, learningMoment: 'Risk-based quality strategies focus effort where it matters most. Not all code needs the same level of review — payment logic needs more scrutiny than UI tweaks.' }
        ]
    },
    {
        memberId: 'junior-dev',
        title: 'Aisha Has a Bold New Idea',
        image: 'assets/scene_idea.jpg',
        icon: '<span class="event-icon icon-trend"></span>',
        description: 'Aisha proposes using a cutting-edge library that could cut development time by 40% for the notification system. Marcus is skeptical — "It has 12 stars on GitHub." Tom worries about testing.',
        choices: [
            { label: 'Let her try it in a spike', impact: 'Days -2 | If it works: massive time save', effect: { sprintDays: -2, budget: -1000 }, moraleEffect: { 'junior-dev': 15 }, learningMoment: 'Spikes are time-boxed experiments to reduce uncertainty. They\'re a Scrum best practice for evaluating new technology without committing the whole team.' },
            { label: 'Stick with proven tech', impact: 'Safe choice | Aisha morale -10', effect: {}, moraleEffect: { 'junior-dev': -10, 'senior-dev': 5 }, learningMoment: 'Conservative tech choices reduce risk but can stifle innovation. Balance is key — always hearing \'no\' demotivates creative team members over time.' },
            { label: 'Ask her to prove it works first (POC)', impact: 'Days -1 | Balanced approach', effect: { sprintDays: -1 }, moraleEffect: { 'junior-dev': 5, 'senior-dev': 5 }, learningMoment: 'Proof of Concepts let the team evaluate evidence before committing. This respects both innovation (Aisha) and caution (Marcus) — data-driven decisions.' }
        ]
    },
    {
        memberId: 'senior-dev',
        title: 'Marcus is Mentoring Too Much',
        image: 'assets/scene_teamwork.jpg',
        icon: '<span class="event-icon icon-person"></span>',
        description: 'Marcus has been spending 60% of his time helping Aisha instead of his own stories. His tasks are slipping behind. He says "investing in the team is more important than any single sprint."',
        choices: [
            { label: 'Set mentoring boundaries (max 20%)', impact: 'Marcus morale -10 | Days recovered', effect: { sprintDays: 2 }, moraleEffect: { 'senior-dev': -10, 'junior-dev': -5 }, learningMoment: 'Mentoring is valuable but must be sustainable. Effective teams allocate explicit time for knowledge sharing — it shouldn\'t come at the cost of sprint commitments.' },
            { label: 'Support his approach', impact: 'Days -3 | Aisha grows | Long-term investment', effect: { sprintDays: -3, xp: 15 }, moraleEffect: { 'senior-dev': 10, 'junior-dev': 20 }, learningMoment: 'Investing in team capability pays compound returns. Junior developers who receive mentoring become productive 3x faster, benefiting all future sprints.' },
            { label: 'Redistribute his stories to the team', impact: 'Budget -£2,000 | Workload balanced', effect: { budget: -2000 }, moraleEffect: { 'senior-dev': 5 }, learningMoment: 'Workload redistribution acknowledges reality. In Scrum, the team collectively owns sprint goals — rigid individual assignments miss the point of self-organisation.' }
        ]
    },
    {
        memberId: 'qa',
        title: 'Tom Wants More Test Automation',
        image: 'assets/scene_testing.jpg',
        icon: '<span class="event-icon icon-shield"></span>',
        description: 'Tom presents data showing 30% of bugs slip through manual testing. He wants 2 days to set up proper E2E automation. "Pay now or pay much more later," he says.',
        choices: [
            { label: 'Give him the time', impact: 'Days -2 | Debt -12 | Quality boost', effect: { sprintDays: -2, technicalDebt: -12, projectHealth: 5 }, moraleEffect: { 'qa': 15 }, learningMoment: 'Test automation has proven ROI: automated suites catch regressions instantly and free QA to do exploratory testing. The payback period is typically 2-3 sprints.' },
            { label: 'Not this sprint — we\'re too busy', impact: 'Debt +8 | Tom morale -15', effect: { technicalDebt: 8 }, moraleEffect: { 'qa': -15 }, learningMoment: 'Repeatedly deferring quality improvements is how projects become unmaintainable. Each sprint without automation means more manual effort and more bugs slipping through.' },
            { label: 'Hire a temp QA to free up his time', impact: 'Budget -£4,000 | Days -1 | Best of both', effect: { budget: -4000, sprintDays: -1, technicalDebt: -8 }, moraleEffect: { 'qa': 10 }, learningMoment: 'Creative resourcing can solve capacity problems. Temporary support lets the team invest in long-term improvements without sacrificing current sprint delivery.' }
        ]
    },
    {
        memberId: 'sm',
        title: 'Priya Reports Burnout Signs',
        image: 'assets/scene_overwhelmed.jpg',
        icon: '<span class="event-icon icon-heart"></span>',
        description: 'Priya pulls you aside: "The team is showing burnout signals. Late commits at 2am, sarcastic standups, people going quiet. We need to act before someone quits."',
        choices: [
            { label: 'Team day off + reset expectations', impact: 'Days -2 | All morale +15 | Health +5', effect: { sprintDays: -2, projectHealth: 5 }, moraleEffect: { 'sm': 15, 'senior-dev': 15, 'junior-dev': 15, 'qa': 15 }, learningMoment: 'The cost of replacing a developer is 50-200% of their salary. A day off to prevent turnover is one of the best investments a product owner can make.' },
            { label: 'One-on-ones with each team member', impact: 'Days -1 | Targeted morale boost', effect: { sprintDays: -1 }, moraleEffect: { 'sm': 10, 'senior-dev': 10, 'junior-dev': 10, 'qa': 10 }, learningMoment: 'Regular 1:1s are where trust is built. They surface problems early, let people feel heard, and prevent small frustrations from becoming resignations.' },
            { label: 'Push through — only 1 sprint left', impact: 'Satisfaction +5% | All morale -10', effect: { stakeholderSatisfaction: 5 }, moraleEffect: { 'sm': -10, 'senior-dev': -10, 'junior-dev': -10, 'qa': -10 }, learningMoment: 'Ignoring burnout signals is a leadership failure. Teams pushed past their limit produce lower quality, make dangerous shortcuts, and carry resentment into future projects.' }
        ]
    }
];

// ============================================
// DAILY STANDUP EVENTS
// Quick decisions that pop up 2-3 per sprint
// ============================================
const STANDUP_EVENTS = [
    {
        title: 'Morning Standup: Blocker Report',
        image: 'assets/scene_blocked.jpg',
        icon: '<span class="event-icon icon-warn"></span>',
        description: 'Marcus reports: "I\'m blocked on the API integration — the third-party docs are wrong. I\'ve been going in circles for a day."',
        choices: [
            { label: 'Pair him with Aisha for fresh eyes', impact: 'Days -1 | Good teamwork', effect: { sprintDays: -1, xp: 5 }, moraleEffect: { 'senior-dev': 5, 'junior-dev': 5 }, learningMoment: 'Fresh perspectives solve problems faster. Standups exist to surface blockers quickly — a 1-day block caught early prevents a 5-day block later.' },
            { label: 'Contact the vendor support team', impact: 'Budget -£500 | Quick unblock', effect: { budget: -500 }, moraleEffect: { 'senior-dev': 5 }, learningMoment: 'External support costs money but saves developer time. Experienced PMs know when to spend budget to unblock vs. when to let the team solve it.' }
        ]
    },
    {
        title: 'Standup: Scope Question',
        image: 'assets/scene_teamwork.jpg',
        icon: '<span class="event-icon icon-speech"></span>',
        description: 'Aisha asks: "This story says \'user-friendly error messages\' — does that mean we need internationalisation? That\'s way more work."',
        choices: [
            { label: 'Keep it simple — English only for now', impact: 'No extra time | Debt +5', effect: { technicalDebt: 5 }, moraleEffect: {}, learningMoment: 'YAGNI (You Aren\'t Gonna Need It) says don\'t build what isn\'t needed yet. But vague acceptance criteria cause these debates — better refinement prevents them.' },
            { label: 'Good catch — add i18n support', impact: 'Days -2 | Future-proof | Debt -3', effect: { sprintDays: -2, technicalDebt: -3, xp: 8 }, moraleEffect: { 'junior-dev': 5 }, learningMoment: 'Adding i18n early is 10x cheaper than retrofitting later. This is a case where a junior\'s question reveals an assumption the team missed during refinement.' }
        ]
    },
    {
        title: 'Standup: Testing Bottleneck',
        image: 'assets/scene_testing.jpg',
        icon: '<span class="event-icon icon-lock"></span>',
        description: 'Tom says: "I have 4 stories to test but only got the builds yesterday. I can\'t do thorough testing in one day. Something has to give."',
        choices: [
            { label: 'Extend testing into tomorrow', impact: 'Days -1 | Quality maintained', effect: { sprintDays: -1 }, moraleEffect: { 'qa': 5 }, learningMoment: 'Testing bottlenecks reveal a process problem: stories should be testable incrementally, not all at once. Continuous integration means continuous testing.' },
            { label: 'Ship with lighter testing', impact: 'No days lost | Debt +8', effect: { technicalDebt: 8 }, moraleEffect: { 'qa': -10 }, learningMoment: 'Shipping without adequate testing is gambling with user trust. 70% of production incidents trace back to insufficient test coverage on shipped features.' }
        ]
    },
    {
        title: 'Standup: Knowledge Gap',
        image: 'assets/scene_warning.jpg',
        icon: '<span class="event-icon icon-person"></span>',
        description: 'Priya flags: "Only Marcus knows how the payment module works. If he\'s out, we\'re stuck. Should we document it now or risk it?"',
        choices: [
            { label: 'Marcus documents it today', impact: 'Days -1 | Debt -5 | Risk reduced', effect: { sprintDays: -1, technicalDebt: -5, xp: 5 }, moraleEffect: { 'senior-dev': -5 }, learningMoment: 'Knowledge silos ("bus factor = 1") are one of the biggest risks in software teams. Documentation and pairing reduce this risk before it becomes a crisis.' },
            { label: 'We\'ll cross that bridge when we come to it', impact: 'No time lost | Risk accepted', effect: { technicalDebt: 3 }, moraleEffect: {}, learningMoment: 'Accepting known risks without mitigation is a gamble. Good PMs track these in a risk register and have contingency plans — not just hope.' }
        ]
    },
    {
        title: 'Standup: Tool Outage',
        image: 'assets/scene_crisis.jpg',
        icon: '<span class="event-icon icon-fire"></span>',
        description: 'The CI/CD pipeline is broken since last night. Builds are failing. Tom caught it first thing.',
        choices: [
            { label: 'All hands on fixing CI first', impact: 'Days -1 | Pipeline restored', effect: { sprintDays: -1, technicalDebt: -3 }, moraleEffect: { 'qa': 5 }, learningMoment: 'A broken CI pipeline means no one can deploy or verify their work. Fixing infrastructure immediately prevents cascading delays across the whole team.' },
            { label: 'Deploy manually for now, fix later', impact: 'Debt +10 | Work continues', effect: { technicalDebt: 10 }, moraleEffect: { 'qa': -5, 'sm': -5 }, learningMoment: 'Manual deployments are error-prone and unrepeatable. CI/CD exists because humans make mistakes under pressure — automation ensures consistency.' }
        ]
    },
    {
        title: 'Standup: Dependency Update',
        image: 'assets/scene_testing.jpg',
        icon: '<span class="event-icon icon-trend"></span>',
        description: 'Marcus notices a critical security patch was released for a core dependency. "We should update now, but it might break things."',
        choices: [
            { label: 'Update and run full test suite', impact: 'Days -1 | Debt -5 | Secure', effect: { sprintDays: -1, technicalDebt: -5, projectHealth: 3 }, moraleEffect: { 'senior-dev': 5 }, learningMoment: 'Keeping dependencies updated is a security best practice. The equifax breach (143M records) happened because of an unpatched known vulnerability.' },
            { label: 'Schedule it for next sprint', impact: 'Risk accepted | Debt +5', effect: { technicalDebt: 5 }, moraleEffect: {}, learningMoment: 'Deferring security patches is a calculated risk. Track it visibly in the backlog — if it lingers, the risk compounds as attackers learn about the vulnerability.' }
        ]
    },
    {
        title: 'Standup: Feature Creep Alert',
        image: 'assets/scene_overwhelmed.jpg',
        icon: '<span class="event-icon icon-doc"></span>',
        description: 'Aisha excitedly says: "I added dark mode while working on the dashboard — it only took an extra hour!" Priya looks concerned.',
        choices: [
            { label: 'Great initiative — keep it', impact: 'Satisfaction +5% | Debt +5', effect: { stakeholderSatisfaction: 5, technicalDebt: 5, xp: 3 }, moraleEffect: { 'junior-dev': 10, 'sm': -5 }, learningMoment: 'Gold plating (adding unrequested features) feels productive but adds untested, unplanned code. It bypasses prioritisation and can introduce hidden bugs.' },
            { label: 'Revert it — we follow the sprint plan', impact: 'No debt | Aisha morale -10', effect: {}, moraleEffect: { 'junior-dev': -10, 'sm': 10 }, learningMoment: 'Sprint discipline means only delivering what was planned and agreed. New ideas go to the backlog for proper refinement, estimation, and prioritisation.' }
        ]
    },
    {
        title: 'Standup: Velocity Check',
        image: 'assets/scene_warning.jpg',
        icon: '<span class="event-icon icon-chart"></span>',
        description: 'Priya shares: "We\'re at 40% completion with 60% of sprint time gone. We might need to cut scope or push harder."',
        choices: [
            { label: 'Drop the lowest priority story', impact: 'Satisfaction -5% | Realistic', effect: { stakeholderSatisfaction: -5, xp: 5 }, moraleEffect: { 'sm': 5 }, learningMoment: 'Cutting scope to protect quality is a sign of mature Agile practice. Delivering 3 stories well is better than 5 stories poorly — stakeholders learn to trust your estimates.' },
            { label: 'Team can handle it — keep everything', impact: 'Morale pressure | Push through', effect: {}, moraleEffect: { 'senior-dev': -5, 'junior-dev': -5, 'qa': -5 }, learningMoment: 'Refusing to adjust scope when data shows you\'re behind leads to rushed work and burnout. Velocity is empirical — use it to make honest decisions.' }
        ]
    }
];

// ============================================
// POSITIVE RANDOM EVENTS
// Good things that can happen during a sprint
// ============================================
const POSITIVE_EVENTS = [
    {
        title: 'Unexpected Breakthrough',
        image: 'assets/scene_idea.jpg',
        icon: '<span class="event-icon icon-trophy"></span>',
        description: 'Aisha found an open-source library that solves a complex problem you were going to build from scratch. It\'s well-maintained and saves the team days of work!',
        choices: [
            { label: 'Adopt it immediately', impact: 'Days +3 | Budget saved | Debt -5', effect: { sprintDays: 3, technicalDebt: -5, xp: 10 }, moraleEffect: { 'junior-dev': 15 }, learningMoment: 'Open-source evaluation is a key skill. Good teams assess: maintenance activity, test coverage, community size, and licence compatibility before adopting.' },
            { label: 'Review it thoroughly first', impact: 'Days +1 | More cautious', effect: { sprintDays: 1, xp: 5 }, moraleEffect: { 'junior-dev': 5, 'senior-dev': 5 }, learningMoment: 'Due diligence on dependencies prevents supply-chain attacks and abandonware risk. A day of evaluation can save weeks of future migration pain.' }
        ]
    },
    {
        title: 'Client Sends Praise',
        image: 'assets/scene_success.jpg',
        icon: '<span class="event-icon icon-heart"></span>',
        description: 'Your biggest client emails: "The team has been amazing! The last demo blew us away. Here\'s a £5,000 bonus to say thanks." The team is buzzing.',
        choices: [
            { label: 'Team celebration lunch', impact: 'Budget +£4,000 | All morale +10', effect: { budget: 4000, xp: 10 }, moraleEffect: { 'sm': 10, 'senior-dev': 10, 'junior-dev': 10, 'qa': 10 }, learningMoment: 'Celebrating wins builds team cohesion. Recognition is the #1 driver of employee engagement — small celebrations have outsized impact on retention.' },
            { label: 'Invest the bonus in tooling', impact: 'Budget +£5,000 | Debt -5', effect: { budget: 5000, technicalDebt: -5 }, moraleEffect: { 'sm': 5, 'senior-dev': 5, 'junior-dev': 5, 'qa': 5 }, learningMoment: 'Investing windfall in developer experience (better tools, faster builds) compounds over every future sprint. Happy developers with good tools ship faster.' }
        ]
    },
    {
        title: 'Intern Saves the Day',
        image: 'assets/scene_idea.jpg',
        icon: '<span class="event-icon icon-person"></span>',
        description: 'A summer intern (who no one expected much from) wrote a script that automates your entire deployment testing process. It just works.',
        choices: [
            { label: 'Promote the approach team-wide', impact: 'Debt -8 | Days +2 | XP +10', effect: { technicalDebt: -8, sprintDays: 2, xp: 10 }, moraleEffect: { 'qa': 10 }, learningMoment: 'Innovation can come from anywhere. Creating a culture where anyone can contribute improvements — regardless of seniority — is a hallmark of high-performing teams.' },
            { label: 'Great work! Note it for next quarter', impact: 'Debt -3 | Minimal disruption', effect: { technicalDebt: -3, xp: 5 }, moraleEffect: {}, learningMoment: 'Delaying adoption of good solutions to avoid disruption is a common trap. The longer you wait, the more manual work accumulates before you switch.' }
        ]
    },
    {
        title: 'Competitor Goes Down',
        image: 'assets/scene_success.jpg',
        icon: '<span class="event-icon icon-building"></span>',
        description: 'Your main competitor had a major outage. Their unhappy customers are looking at alternatives. The sales team is fielding calls. Stakeholders are ecstatic.',
        choices: [
            { label: 'Capitalise — prioritise reliability features', impact: 'Satisfaction +15% | Debt -5 | XP +10', effect: { stakeholderSatisfaction: 15, technicalDebt: -5, xp: 10 }, moraleEffect: {}, learningMoment: 'Competitor failures are opportunities to differentiate on reliability. Building trust through uptime and stability creates lasting competitive advantage.' },
            { label: 'Stay the course — don\'t get distracted', impact: 'Satisfaction +10% | Focus maintained', effect: { stakeholderSatisfaction: 10, xp: 5 }, moraleEffect: {}, learningMoment: 'Staying focused on your roadmap despite external noise shows discipline. Reacting to every market event leads to strategy drift and confused priorities.' }
        ]
    },
    {
        title: 'Perfect Sprint Velocity',
        image: 'assets/scene_success.jpg',
        icon: '<span class="event-icon icon-chart"></span>',
        description: 'The team is in a flow state! Everything is clicking — reviews are fast, tests pass first time, and communication is excellent. Priya is delighted.',
        choices: [
            { label: 'Ride the momentum — pull in another story', impact: 'Days +2 | XP +15 | All morale +5', effect: { sprintDays: 2, xp: 15 }, moraleEffect: { 'sm': 5, 'senior-dev': 5, 'junior-dev': 5, 'qa': 5 }, learningMoment: 'When teams hit flow state, pulling in extra work can be great — but only if the team agrees. Sustainable pace means not burning goodwill during good days.' },
            { label: 'Bank the extra time for quality', impact: 'Debt -8 | Health +5', effect: { technicalDebt: -8, projectHealth: 5, xp: 10 }, moraleEffect: { 'sm': 10 }, learningMoment: 'Using spare capacity for quality improvements (refactoring, test coverage) compounds over time. This is how elite teams maintain velocity sprint over sprint.' }
        ]
    },
    {
        title: 'Hackathon Winner',
        image: 'assets/scene_teamwork.jpg',
        icon: '<span class="event-icon icon-trophy"></span>',
        description: 'Marcus and Aisha entered a weekend hackathon and built a prototype that solves a key technical challenge on the roadmap. They\'re energised and proud.',
        choices: [
            { label: 'Integrate their prototype into the project', impact: 'Days +3 | Debt -5 | Great teamwork', effect: { sprintDays: 3, technicalDebt: -5, xp: 15 }, moraleEffect: { 'senior-dev': 15, 'junior-dev': 15 }, learningMoment: 'Hackathon prototypes prove feasibility fast. Integrating them keeps team momentum high and rewards initiative — but ensure production-quality standards are still met.' },
            { label: 'Log it for future use — stay focused', impact: 'XP +5 | Noted', effect: { xp: 5 }, moraleEffect: { 'senior-dev': -5, 'junior-dev': -5 }, learningMoment: 'Shelving good work dampens creativity. If the prototype is solid, find a way to include it — otherwise team members stop bringing innovations to the table.' }
        ]
    }
];

// ============================================
// SPRINT REVIEW QUESTIONS
// Stakeholder panel asks questions after sprint
// ============================================
const SPRINT_REVIEW_QUESTIONS = [
    {
        title: 'Sprint Review: Feature Demo',
        icon: '<span class="event-icon icon-speech"></span>',
        description: 'The Product Owner asks: "Can you demo what was delivered this sprint? How does it map to the acceptance criteria?"',
        choices: [
            { label: 'Show a polished, rehearsed demo', impact: 'Satisfaction +10% | XP +10', effect: { stakeholderSatisfaction: 10, xp: 10 }, moraleEffect: {}, learningMoment: 'Sprint Reviews should demo working software. A polished demo shows professionalism, but be careful not to hide problems — transparency builds long-term trust.' },
            { label: 'Show raw work-in-progress honestly', impact: 'Satisfaction +5% | Health +5 | Trust built', effect: { stakeholderSatisfaction: 5, projectHealth: 5, xp: 5 }, moraleEffect: {}, learningMoment: 'Radical transparency in Sprint Reviews builds trust. Stakeholders who see honest progress (including struggles) make better decisions about priorities.' }
        ]
    },
    {
        title: 'Sprint Review: Technical Debt Question',
        icon: '<span class="event-icon icon-doc"></span>',
        description: 'The CTO asks: "I\'ve heard rumblings about technical shortcuts. How much debt are we carrying and what\'s the plan to address it?"',
        choices: [
            { label: 'Be transparent about current debt levels', impact: 'Satisfaction +5% | Health +5 | XP +10', effect: { stakeholderSatisfaction: 5, projectHealth: 5, xp: 10 }, moraleEffect: { 'sm': 5 }, learningMoment: 'Honesty about technical debt helps stakeholders make informed priority decisions. Hidden debt always surfaces eventually — and surprises destroy trust.' },
            { label: 'Downplay it — "Everything is under control"', impact: 'Satisfaction +10% | Debt +8 (hidden)', effect: { stakeholderSatisfaction: 10, technicalDebt: 8 }, moraleEffect: { 'sm': -10, 'qa': -5 }, learningMoment: 'Hiding problems from stakeholders is a short-term gain with long-term cost. When the truth emerges (it always does), credibility damage is often irreversible.' }
        ]
    },
    {
        title: 'Sprint Review: Velocity Concern',
        icon: '<span class="event-icon icon-chart"></span>',
        description: 'A board member challenges: "Your velocity seems lower than the industry benchmark. Are we getting value for money?"',
        choices: [
            { label: '"Quality output beats raw velocity — here\'s our defect rate."', impact: 'Satisfaction +10% | XP +15', effect: { stakeholderSatisfaction: 10, xp: 15 }, moraleEffect: { 'qa': 5 }, learningMoment: 'Velocity is a planning tool, not a performance metric. Comparing velocity across teams is meaningless — focus on value delivered and defect rates instead.' },
            { label: '"We\'ll increase velocity next sprint — I\'ll push the team harder."', impact: 'Satisfaction +5% | Morale hit', effect: { stakeholderSatisfaction: 5 }, moraleEffect: { 'senior-dev': -10, 'junior-dev': -10, 'qa': -5 }, learningMoment: 'Promising to "push harder" treats developers like machines. Velocity increases come from removing waste and improving process — not from working longer hours.' }
        ]
    },
    {
        title: 'Sprint Review: Roadmap Alignment',
        icon: '<span class="event-icon icon-building"></span>',
        description: 'The CEO asks: "Where are we against the original roadmap? Are we on track for the Q4 launch?"',
        choices: [
            { label: '"We\'re adapting to feedback — here\'s our adjusted timeline."', impact: 'Satisfaction +5% | XP +10 | Honest', effect: { stakeholderSatisfaction: 5, xp: 10 }, moraleEffect: {}, learningMoment: 'Agile embraces change. An adjusted timeline based on real data is more trustworthy than a fixed plan that ignores reality. Inspect and adapt.' },
            { label: '"Absolutely on track — no concerns at all."', impact: 'Satisfaction +15% | Risk: over-promising', effect: { stakeholderSatisfaction: 15, technicalDebt: 5 }, moraleEffect: { 'sm': -5 }, learningMoment: 'Over-promising feels good now but creates expectation debt. When reality doesn\'t match the promise, the credibility crash is far worse than early honesty.' }
        ]
    },
    {
        title: 'Sprint Review: Team Capability',
        icon: '<span class="event-icon icon-person"></span>',
        description: 'The HR Director asks: "Do you have the right team composition? Do you need more people, or different skills?"',
        choices: [
            { label: '"The team is strong — we need time, not headcount."', impact: 'XP +10 | Morale +5 all', effect: { xp: 10 }, moraleEffect: { 'sm': 5, 'senior-dev': 5, 'junior-dev': 5, 'qa': 5 } },
            { label: '"We could use a senior frontend specialist."', impact: 'Budget -£5,000 | Capacity +5 next sprint', effect: { budget: -5000, xp: 5 }, moraleEffect: {} }
        ]
    }
];

function checkAchievements() {
    const earned = [];
    const initialBudget = DIFFICULTY_PRESETS[GameState.difficulty].budget;

    if (GameState.budget >= initialBudget * 0.5) earned.push('under-budget');
    if (GameState.projectHealth === 100) earned.push('perfect-health');
    if (GameState.stakeholderSatisfaction >= 90) earned.push('crowd-pleaser');
    if (GameState.sprintHistory.some(s => s.tasksCompleted >= 5)) earned.push('speed-demon');
    if (GameState.xp >= 200) earned.push('xp-master');
    if (GameState.projectHealth > 0 && GameState.projectHealth <= 20) earned.push('survivor');
    if (GameState.meetingsAttended >= 4) earned.push('diplomat');
    if (calculateGrade().grade === 'A+') earned.push('flawless');
    if (GameState.technicalDebt === 0) earned.push('debt-free');
    const allMoraleHigh = Object.values(GameState.teamMorale).every(m => m >= 70);
    if (allMoraleHigh) earned.push('team-player');

    GameState.achievements = earned;
    return earned;
}

// ============================================
// MODAL CONTROLLER
// Reusable system for displaying events & dialogues.
// ============================================

function openModal(config) {
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    // Restore standard structure if it was replaced by a custom view
    if (!document.getElementById('modal-title')) {
        restoreModalStructure();
    }

    const titleEl = document.getElementById('modal-title');
    const iconEl = document.getElementById('modal-icon');
    const bodyEl = document.getElementById('modal-body');
    const choicesEl = document.getElementById('modal-choices');

    titleEl.textContent = config.title;
    iconEl.innerHTML = config.icon;

    // Show event image if provided
    let imageHTML = '';
    if (config.image) {
        imageHTML = `<img src="${config.image}" alt="" class="modal-event-image" />`;
    }
    bodyEl.innerHTML = imageHTML + `<p class="modal-event-desc">${config.description}</p>`;

    choicesEl.innerHTML = '';
    config.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'modal-choice-btn';
        btn.innerHTML = `
            ${choice.label}
            <span class="choice-impact">${choice.impact}</span>
        `;
        btn.addEventListener('click', () => {
            applyChoiceEffect(choice.effect);
            closeModal();
            if (config.onComplete) config.onComplete(choice);
        });
        choicesEl.appendChild(btn);
    });

    overlay.classList.remove('hidden');
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
}

function applyChoiceEffect(effect) {
    const changes = {};
    for (const [key, delta] of Object.entries(effect)) {
        if (key in GameState) {
            changes[key] = GameState[key] + delta;
        }
    }
    updateState(changes);
}

/**
 * Applies morale changes to individual team members.
 */
function applyMoraleEffect(moraleEffect) {
    if (!moraleEffect) return;
    for (const [memberId, delta] of Object.entries(moraleEffect)) {
        if (memberId in GameState.teamMorale) {
            GameState.teamMorale[memberId] = clamp(GameState.teamMorale[memberId] + delta, 0, 100);
        }
    }
    // Low morale impacts project health
    const avgMorale = Object.values(GameState.teamMorale).reduce((a, b) => a + b, 0) / 4;
    if (avgMorale < 40) {
        updateState({ projectHealth: GameState.projectHealth - 5 });
        showToast('Team morale is critically low — project health impacted.', 'error');
    }
}

/**
 * Restores the standard modal inner HTML structure
 * after it has been replaced by a custom view (retrospective, report).
 */
function restoreModalStructure() {
    const modal = document.getElementById('modal');
    modal.classList.remove('report-modal');
    modal.innerHTML = `
        <div class="modal-header">
            <span class="modal-icon" id="modal-icon"><span class="event-icon icon-warn"></span></span>
            <h2 class="modal-title" id="modal-title">Event Title</h2>
        </div>
        <p class="modal-body" id="modal-body">Event description goes here.</p>
        <div class="modal-choices" id="modal-choices"></div>
    `;
}

// ============================================
// SPRINT FLOW — REAL-TIME OFFICE VIEW WITH TIMER
// ============================================

// Sprint timer durations in seconds per sprint-week setting
const SPRINT_TIMER_DURATIONS = {
    1: 120,
    2: 120,
    3: 120,
    4: 120
};

const DEFAULT_SPRINT_TIMER_SECONDS = 120;

const BUBBLE_TIMEOUT = 15; // seconds before bad outcome

// Sprint active state
let sprintTimer = null;
let sprintTimeRemaining = 0;
let sprintTotalTime = 0;
let sprintEventQueue = [];
let activeBubble = null;
let bubbleTimeoutTimer = null;
let bubbleCountdown = BUBBLE_TIMEOUT;
let bubbleCountdownInterval = null;

// === Selene (Analyst) Actions ===
const ANALYST_ACTIONS = [
    { id: 'stakeholder-checkin', label: '📋 Stakeholder Check-in', desc: 'Reach out to stakeholders to align expectations', effect: { stakeholderSatisfaction: 5 }, cooldown: false },
    { id: 'clarify-requirements', label: '🔍 Clarify Requirements', desc: 'Dig into acceptance criteria to reduce ambiguity', effect: { technicalDebt: -4 }, cooldown: false },
    { id: 'impact-analysis', label: '🛡️ Impact Analysis', desc: 'Assess risks and dependencies proactively', effect: { projectHealth: 5 }, cooldown: false },
    { id: 'facilitate-workshop', label: '🤝 Facilitate Workshop', desc: 'Run a team alignment session to boost morale', effect: { morale: 8 }, cooldown: false },
    { id: 'document-insights', label: '📝 Document Insights', desc: 'Capture process learnings for the organization', effect: { xp: 10 }, cooldown: false },
];

function resetAnalystCooldowns() {
    ANALYST_ACTIONS.forEach(a => a.cooldown = false);
}

function openAnalystActionMenu() {
    // Don't open if a bubble event is active
    if (activeBubble) return;

    const existing = document.getElementById('analyst-action-menu');
    if (existing) { existing.remove(); return; }

    const charEl = document.getElementById('sa-char-analyst');
    if (!charEl) return;

    const menu = document.createElement('div');
    menu.id = 'analyst-action-menu';
    menu.className = 'analyst-action-menu';
    menu.innerHTML = `
        <div class="analyst-menu-header">
            <img src="${CHARACTER_PORTRAITS['analyst']}" class="analyst-menu-portrait" alt="Selene" />
            <div>
                <span class="analyst-menu-name">Selene</span>
                <span class="analyst-menu-role">Business Analyst</span>
            </div>
            <button class="analyst-menu-close" onclick="document.getElementById('analyst-action-menu').remove()">✕</button>
        </div>
        <div class="analyst-menu-actions">
            ${ANALYST_ACTIONS.map(action => `
                <button class="analyst-action-btn ${action.cooldown ? 'used' : ''}" 
                        data-action-id="${action.id}" 
                        ${action.cooldown ? 'disabled' : ''}>
                    <span class="analyst-action-label">${action.label}</span>
                    <span class="analyst-action-desc">${action.desc}</span>
                    <span class="analyst-action-effect">${formatActionEffect(action.effect)}</span>
                    ${action.cooldown ? '<span class="analyst-action-used">✓ Used this sprint</span>' : ''}
                </button>
            `).join('')}
        </div>
    `;

    document.querySelector('.sa-office-inner').appendChild(menu);

    // Attach click handlers
    menu.querySelectorAll('.analyst-action-btn:not(.used)').forEach(btn => {
        btn.addEventListener('click', () => {
            const actionId = btn.dataset.actionId;
            executeAnalystAction(actionId);
        });
    });
}

function formatActionEffect(effect) {
    const parts = [];
    if (effect.stakeholderSatisfaction) parts.push(`+${effect.stakeholderSatisfaction} Satisfaction`);
    if (effect.technicalDebt) parts.push(`${effect.technicalDebt} Tech Debt`);
    if (effect.projectHealth) parts.push(`+${effect.projectHealth} Health`);
    if (effect.morale) parts.push(`+${effect.morale} Team Morale`);
    if (effect.xp) parts.push(`+${effect.xp} XP`);
    return parts.join(', ');
}

function executeAnalystAction(actionId) {
    const action = ANALYST_ACTIONS.find(a => a.id === actionId);
    if (!action || action.cooldown) return;

    // Mark as used
    action.cooldown = true;

    // Apply effects
    if (action.effect.stakeholderSatisfaction) {
        updateState({ stakeholderSatisfaction: clamp(GameState.stakeholderSatisfaction + action.effect.stakeholderSatisfaction, 0, 100) });
    }
    if (action.effect.technicalDebt) {
        updateState({ technicalDebt: clamp(GameState.technicalDebt + action.effect.technicalDebt, 0, 100) });
    }
    if (action.effect.projectHealth) {
        updateState({ projectHealth: clamp(GameState.projectHealth + action.effect.projectHealth, 0, 100) });
    }
    if (action.effect.morale) {
        Object.keys(GameState.teamMorale).forEach(key => {
            GameState.teamMorale[key] = clamp(GameState.teamMorale[key] + action.effect.morale, 0, 100);
        });
    }
    if (action.effect.xp) {
        updateState({ xp: GameState.xp + action.effect.xp });
    }

    // Show toast
    showToast(`📊 Selene: ${action.label} — ${formatActionEffect(action.effect)}`, 'success');

    // Close menu and reopen to refresh state
    const menu = document.getElementById('analyst-action-menu');
    if (menu) menu.remove();
    openAnalystActionMenu();
}

function startSprint() {
    if (GameState.gameOver) return;

    if (GameState.boardItems.length === 0) {
        showToast('You must assign at least one task to the Active Sprint Board before starting.', 'error');
        return;
    }

    // Reset Selene's action cooldowns for new sprint
    resetAnalystCooldowns();

    // Snapshot sprint start values for retrospective
    GameState.sprintStartBudget = GameState.budget;
    GameState.sprintStartHealth = GameState.projectHealth;
    GameState.sprintStartSatisfaction = GameState.stakeholderSatisfaction;
    GameState.sprintStartXP = GameState.xp;
    GameState.sprintStartDebt = GameState.technicalDebt;

    // === CARRY-OVER LOGIC ===
    // Determine which stories get completed based on effective capacity
    const { capacityPenalty } = getDoDEffects();
    const effectiveCapacity = Math.max(10, GameState.sprintCapacity - capacityPenalty);
    const totalCommitted = GameState.boardItems.reduce((sum, item) => sum + (item.storyPoints || 0), 0);

    // Sort board items by story points (smallest first = greedy completion)
    const sortedItems = [...GameState.boardItems].sort((a, b) => (a.storyPoints || 0) - (b.storyPoints || 0));
    let pointsUsed = 0;
    const completedItems = [];
    const incompleteItems = [];

    sortedItems.forEach(item => {
        if (pointsUsed + (item.storyPoints || 0) <= effectiveCapacity) {
            pointsUsed += (item.storyPoints || 0);
            completedItems.push(item);
        } else {
            incompleteItems.push(item);
        }
    });

    // Mark completed stories
    completedItems.forEach(item => {
        if (!GameState.completedStories.some(s => s.id === item.id)) {
            GameState.completedStories.push(item);
        }
    });

    // Apply carry-over penalty if overcommitted
    if (incompleteItems.length > 0) {
        const penaltyPts = incompleteItems.reduce((s, i) => s + (i.storyPoints || 0), 0);
        const satisfactionLoss = Math.min(15, Math.ceil(penaltyPts / 2));
        const moraleLoss = Math.min(10, Math.ceil(penaltyPts / 3));
        updateState({ stakeholderSatisfaction: GameState.stakeholderSatisfaction - satisfactionLoss });
        Object.keys(GameState.teamMorale).forEach(key => {
            GameState.teamMorale[key] = clamp(GameState.teamMorale[key] - moraleLoss, 0, 100);
        });
    }

    // Technical debt passive growth (reduced by Definition of Done)
    const { debtReduction } = getDoDEffects();
    const rawDebtGrowth = Math.floor(completedItems.length * 2);
    const netDebtGrowth = Math.max(0, rawDebtGrowth - debtReduction);
    updateState({ technicalDebt: GameState.technicalDebt + netDebtGrowth });

    // Track which stories contributed to debt
    if (netDebtGrowth > 0) {
        const perStoryDebt = Math.ceil(netDebtGrowth / completedItems.length);
        completedItems.forEach(item => {
            trackDebtSource(item.title, perStoryDebt, 'no full DoD coverage');
        });
    }

    // If no DoD at all, extra penalty
    if (debtReduction === 0) {
        const extraDebt = Math.floor(completedItems.length * 1.5);
        updateState({ technicalDebt: GameState.technicalDebt + extraDebt });
        completedItems.forEach(item => {
            trackDebtSource(item.title, Math.ceil(extraDebt / completedItems.length), 'no DoD');
        });
        showToast('No Definition of Done! Quality shortcuts adding extra technical debt.', 'warning');
    }

    // === DEBT INTEREST: reduce effective capacity ===
    const debtInterest = GameState.debtInterestPaid || 0;
    if (debtInterest > 0) {
        showToast(`📉 Tech debt maintenance: ${debtInterest} story points consumed by debt servicing.`, 'warning');
    }

    // === DEPENDENCY ENFORCEMENT: fail stories with unmet dependencies ===
    const failedDependencies = [];
    completedItems.forEach((item, idx) => {
        if (item.dependencies && item.dependencies.length > 0) {
            const unmetDeps = item.dependencies.filter(depId => 
                !GameState.completedStories.some(s => s.id === depId) || 
                completedItems.findIndex(c => c.id === depId) >= idx
            );
            if (unmetDeps.length > 0) {
                failedDependencies.push(item);
            }
        }
    });

    // Remove failed stories from completed, add to carry-over
    failedDependencies.forEach(item => {
        const idx = completedItems.indexOf(item);
        if (idx > -1) {
            completedItems.splice(idx, 1);
            incompleteItems.push(item);
        }
        // Remove from completedStories if already added
        const csIdx = GameState.completedStories.findIndex(s => s.id === item.id);
        if (csIdx > -1) GameState.completedStories.splice(csIdx, 1);
    });

    if (failedDependencies.length > 0) {
        const failedNames = failedDependencies.map(i => `"${i.title}"`).join(', ');
        showToast(`🚫 Dependency failure! ${failedNames} could not be completed — prerequisite stories not done.`, 'error');
        const depDebtPenalty = failedDependencies.length * 5;
        updateState({ technicalDebt: GameState.technicalDebt + depDebtPenalty });
        failedDependencies.forEach(item => {
            trackDebtSource(item.title, 5, 'dependency failure');
        });
        showLearningMoment('Stories with unmet dependencies fail in real sprints too. Proper sequencing during refinement prevents wasted effort and rework.');
    }

    // Update carry-over after dependency enforcement
    GameState.carryOverItems = incompleteItems;
    GameState.sprintCompletedItems = completedItems;

    if (GameState.gameOver) return;

    // === WIP KANBAN STATE ===
    GameState.wipBoard = {
        todo: completedItems.map(i => ({ ...i, status: 'todo' })),
        inProgress: [],
        done: [],
        wipLimit: 3,
        contextSwitchFired: false
    };

    // Switch to sprint active screen
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('play-area').style.display = 'none';
    document.getElementById('sprint-active-screen').classList.remove('hidden');

    // Build the event queue for this sprint
    buildSprintEventQueue();

    // Render the office view
    renderOfficeView();

    // Render WIP Kanban board
    renderWipKanban();

    // Start the countdown timer
    sprintTotalTime = SPRINT_TIMER_DURATIONS[GameState.sprintWeeks] || DEFAULT_SPRINT_TIMER_SECONDS;
    sprintTimeRemaining = sprintTotalTime;

    document.getElementById('sa-sprint-label').textContent = `Sprint ${GameState.currentSprint}`;
    updateSprintTimerDisplay();
    updateSprintMetrics();

    sprintTimer = setInterval(() => {
        sprintTimeRemaining--;
        updateSprintTimerDisplay();

        // Advance WIP board over time
        advanceWipBoard();

        if (sprintTimeRemaining <= 0) {
            endSprintActive();
        }
    }, 1000);

    // Schedule random events
    scheduleSprintEvents();
}

function buildSprintEventQueue() {
    sprintEventQueue = [];

    const maxStandups = GameState.sprintWeeks >= 3 ? 3 : 2;
    const avgMorale = Object.values(GameState.teamMorale).reduce((a, b) => a + b, 0) / 4;

    // === DYNAMIC EVENT DECK ===
    // Adjust probabilities based on current metrics
    let riskChance = 0.7;  // base: 70% risk, 30% positive

    // High debt → more risk events
    if (GameState.technicalDebt > 50) riskChance += 0.15;
    // Low morale → more team/negative events
    if (avgMorale < 50) riskChance += 0.1;
    // Low health → slightly more positive (mercy mechanic)
    if (GameState.projectHealth < 30) riskChance -= 0.2;
    // High satisfaction → more risk to keep pressure
    if (GameState.stakeholderSatisfaction > 85) riskChance += 0.1;

    riskChance = Math.max(0.3, Math.min(0.9, riskChance));

    // Add standup events — weight by metrics
    for (let i = 0; i < maxStandups; i++) {
        const standup = pickWeightedStandup();
        sprintEventQueue.push({ ...standup, type: 'standup', targetMember: getRandomTeamMember() });
    }

    // Add team event — higher chance when morale is low
    const teamEventChance = avgMorale < 60 ? 0.9 : 0.7;
    if (Math.random() < teamEventChance) {
        const teamEvent = pickWeightedTeamEvent();
        sprintEventQueue.push({ ...teamEvent, type: 'team', targetMember: teamEvent.memberId });
    }

    // Add main event (risk or positive based on dynamic probability)
    const isPositive = Math.random() >= riskChance;
    const riskPool = getScenarioRiskEvents();
    const pool = isPositive ? POSITIVE_EVENTS : riskPool;
    const mainEvent = pool[Math.floor(Math.random() * pool.length)];
    sprintEventQueue.push({ ...mainEvent, type: isPositive ? 'positive' : 'risk', targetMember: getRandomTeamMember() });

    // If debt is very high, add an extra risk event (compounding pressure)
    if (GameState.technicalDebt > 60 && Math.random() < 0.5) {
        const extraRisk = riskPool[Math.floor(Math.random() * riskPool.length)];
        sprintEventQueue.push({ ...extraRisk, type: 'risk', targetMember: getRandomTeamMember() });
    }

    // Add a formal change request event (50% chance from sprint 2+)
    if (GameState.currentSprint >= 2 && Math.random() < 0.5) {
        const crEvent = {
            id: 'risk-3', // scope creep ID triggers change board when formal escalation
            title: 'Scope Creep Request',
            image: 'assets/scene_overwhelmed.jpg',
            icon: '<span class="event-icon icon-trend"></span>',
            description: 'A senior stakeholder insists on adding a "small" feature mid-sprint. The team is already stretched thin. How do you handle it?',
            choices: [
                { label: 'Accept and absorb the work', impact: 'Satisfaction +10% | Health −25 | Days −4', effect: { stakeholderSatisfaction: 10, projectHealth: -25, sprintDays: -4 }, learningMoment: 'Accepting scope changes mid-sprint violates the Sprint Goal. The Scrum Guide states: nothing that endangers the Sprint Goal should be added during the sprint.' },
                { label: 'Negotiate for next sprint', impact: 'Satisfaction −10% | Project stays on track', effect: { stakeholderSatisfaction: -10 }, learningMoment: 'Saying "not now, but next sprint" is the Scrum-recommended approach. It protects the current sprint while showing stakeholders their request is valued.' },
                { label: 'Propose a trade-off (swap a task)', impact: 'Budget −£3,000 | Health −5', effect: { budget: -3000, projectHealth: -5 }, learningMoment: 'Trading scope (removing one item to add another) respects sprint capacity. This is a valid negotiation tactic that keeps WIP manageable.' }
            ]
        };
        sprintEventQueue.push({ ...crEvent, type: 'risk', targetMember: 'pm' });
    }

    // Communication plan: adjust standup count
    const standupMultiplier = GameState.commPlan.standupFrequency === 'daily' ? 1 : GameState.commPlan.standupFrequency === 'twice-weekly' ? 0.6 : 0.3;
    // Remove excess standups if less frequent
    if (standupMultiplier < 1) {
        const standups = sprintEventQueue.filter(e => e.type === 'standup');
        const toRemove = Math.floor(standups.length * (1 - standupMultiplier));
        for (let i = 0; i < toRemove; i++) {
            const idx = sprintEventQueue.findIndex(e => e.type === 'standup');
            if (idx > -1) sprintEventQueue.splice(idx, 1);
        }
    }

    // Add dynamic sprint review that reacts to actual delivery
    const review = buildDynamicReview();
    sprintEventQueue.push({ ...review, type: 'review', targetMember: 'pm' });

    // Shuffle the queue (except review which stays last)
    const reviewEvent = sprintEventQueue.pop();
    shuffleArray(sprintEventQueue);
    sprintEventQueue.push(reviewEvent);
}

/**
 * Build a dynamic sprint review event based on actual delivery performance.
 */
function buildDynamicReview() {
    const completed = (GameState.sprintCompletedItems || []).length;
    const total = GameState.boardItems.length;
    const carryOver = (GameState.carryOverItems || []).length;
    const ratio = total > 0 ? completed / total : 1;
    const debt = GameState.technicalDebt;

    // Determine stakeholder mood
    let mood, description, choices;

    if (ratio >= 1.0) {
        // All stories completed — praise
        mood = 'impressed';
        description = `The Product Owner is beaming: "Outstanding! You delivered all ${completed} stories this sprint. The board is very pleased with the progress. How would you like us to communicate this to the wider business?"`;
        choices = [
            { label: '"Let the work speak for itself — steady is better than flashy."', impact: 'Satisfaction +12% | XP +15 | Humble', effect: { stakeholderSatisfaction: 12, xp: 15 }, moraleEffect: { 'sm': 5 } },
            { label: '"Let\'s showcase this at the all-hands — team deserves recognition!"', impact: 'Satisfaction +8% | Morale +10 all', effect: { stakeholderSatisfaction: 8, xp: 10 }, moraleEffect: { 'senior-dev': 10, 'junior-dev': 10, 'qa': 10, 'analyst': 10 } }
        ];
    } else if (ratio >= 0.7) {
        // Good delivery
        mood = 'satisfied';
        description = `The Product Owner nods: "Solid sprint — ${completed}/${total} stories done. ${carryOver > 0 ? `Though ${carryOver} story(ies) spilled over.` : ''} What's your plan for maintaining this pace?"`;
        choices = [
            { label: '"We\'ll refine our estimates next sprint for better accuracy."', impact: 'XP +10 | Satisfaction +5%', effect: { stakeholderSatisfaction: 5, xp: 10 }, moraleEffect: {} },
            { label: '"The team can push harder — we\'ll increase velocity."', impact: 'Satisfaction +10% | Morale −5', effect: { stakeholderSatisfaction: 10 }, moraleEffect: { 'senior-dev': -5, 'junior-dev': -5, 'qa': -5 } }
        ];
    } else if (ratio >= 0.4) {
        // Mediocre — concern
        mood = 'concerned';
        description = `The Product Owner frowns: "Only ${completed} out of ${total} stories completed? ${carryOver} stories are carrying over. We're falling behind the roadmap. What happened?"`;
        choices = [
            { label: '"We hit unexpected complexity — our estimates were off."', impact: 'Satisfaction −5% | Honest | XP +5', effect: { stakeholderSatisfaction: -5, xp: 5 }, moraleEffect: { 'sm': 5 } },
            { label: '"External blockers slowed us down — we\'ll recover next sprint."', impact: 'Satisfaction +0% | Risky promise', effect: { xp: 3 }, moraleEffect: { 'sm': -5 } }
        ];
    } else {
        // Poor delivery — harsh
        mood = 'angry';
        description = `The Product Owner slams the desk: "This is unacceptable. Only ${completed} out of ${total} stories?! ${carryOver} items carrying over — that's a ${Math.round((1 - ratio) * 100)}% miss rate! The CEO is asking questions. I need answers."`;
        choices = [
            { label: '"I take responsibility. We overcommitted — here\'s our corrective plan."', impact: 'Satisfaction −10% | Health −5 | Trust preserved', effect: { stakeholderSatisfaction: -10, projectHealth: -5, xp: 5 }, moraleEffect: { 'sm': 5 } },
            { label: '"The scope was unclear from the start — requirements kept changing."', impact: 'Satisfaction −15% | Blame shifting', effect: { stakeholderSatisfaction: -15, xp: 0 }, moraleEffect: { 'analyst': -10, 'sm': -10 } }
        ];
    }

    // Add debt-specific follow-up if debt is high
    if (debt > 40 && ratio < 0.8) {
        description += ` The CTO adds: "And with ${debt}% technical debt, we're heading for a wall."`;
    }

    return {
        title: `Sprint Review: Stakeholder Reaction`,
        icon: '<span class="event-icon icon-speech"></span>',
        image: mood === 'angry' ? 'assets/scene_crisis.jpg' : mood === 'concerned' ? 'assets/scene_warning.jpg' : 'assets/scene_success.jpg',
        description,
        choices
    };
}

/**
 * Pick a standup event weighted by current game state.
 * Prefers blocker/testing events when debt is high, velocity events when behind.
 */
function pickWeightedStandup() {
    // Simple weighted random — give 2x weight to relevant events
    const weighted = STANDUP_EVENTS.map(e => {
        let weight = 1;
        if (GameState.technicalDebt > 40 && (e.title.includes('Testing') || e.title.includes('Tool') || e.title.includes('Dependency'))) weight = 2;
        if (GameState.boardItems.length > 4 && e.title.includes('Velocity')) weight = 2;
        return { event: e, weight };
    });
    return weightedPick(weighted);
}

/**
 * Pick a team event weighted by morale — favors events for team members with lowest morale.
 */
function pickWeightedTeamEvent() {
    const lowestMoraleMember = Object.entries(GameState.teamMorale).sort((a, b) => a[1] - b[1])[0][0];
    const weighted = TEAM_EVENTS.map(e => {
        let weight = 1;
        if (e.memberId === lowestMoraleMember) weight = 3;
        return { event: e, weight };
    });
    return weightedPick(weighted);
}

function weightedPick(weightedArray) {
    const totalWeight = weightedArray.reduce((sum, w) => sum + w.weight, 0);
    let roll = Math.random() * totalWeight;
    for (const item of weightedArray) {
        roll -= item.weight;
        if (roll <= 0) return item.event;
    }
    return weightedArray[weightedArray.length - 1].event;
}

function getRandomTeamMember() {
    const members = ['sm', 'senior-dev', 'junior-dev', 'qa'];
    return members[Math.floor(Math.random() * members.length)];
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function scheduleSprintEvents() {
    if (sprintEventQueue.length === 0) return;

    const totalEvents = sprintEventQueue.length;
    const leadInSeconds = Math.min(10, Math.max(2, Math.floor(sprintTotalTime * 0.1)));
    const tailBufferSeconds = Math.min(20, Math.max(5, Math.floor(sprintTotalTime * 0.2)));
    const availableTime = Math.max(1, sprintTotalTime - leadInSeconds - tailBufferSeconds);
    const interval = availableTime / totalEvents;

    sprintEventQueue.forEach((event, index) => {
        const delay = (leadInSeconds + interval * index + Math.random() * (interval * 0.5)) * 1000;
        setTimeout(() => {
            if (sprintTimeRemaining > 0 && !GameState.gameOver) {
                triggerBubbleEvent(event);
            }
        }, delay);
    });
}

// Character sprite mappings
const CHARACTER_OFFICE_SPRITES = {
    'pm': 'assets/Projectmanager_office.png',
    'sm': 'assets/girl_1_office.png',
    'senior-dev': 'assets/boy2_office.png',
    'junior-dev': 'assets/red_hair_boy_office.png',
    'qa': 'assets/boy3_office.png',
    'analyst': 'assets/selene_office.png'
};

const CHARACTER_PORTRAITS = {
    'pm': 'assets/Projectmanager.png',
    'sm': 'assets/girl_1.png',
    'senior-dev': 'assets/boy2.png',
    'junior-dev': 'assets/red_hair_boy.png',
    'qa': 'assets/boy3.png',
    'analyst': 'assets/selene.jpg'
};

function renderOfficeView() {
    const office = document.getElementById('sa-office');

    // Character positions exported from position-editor (all values in % of image)
    const CHAR_POSITIONS = {
        'pm':         { x: 50.7, y: 44.8, w: 8.3, h: 16.7 },
        'sm':         { x: 34.3, y: 68.3, w: 8.3, h: 16.7 },
        'senior-dev': { x: 12.7, y: 45.8, w: 8.3, h: 16.7 },
        'junior-dev': { x: 48.2, y: 68.8, w: 8.3, h: 16.7 },
        'qa':         { x: 16.6, y: 68.7, w: 8.3, h: 16.7 },
        'analyst':    { x: 30, y: 45, w: 8.3, h: 16.7 },
    };
    const TV_POS = { x: 24.7, y: 0, w: 16.4, h: 17.7 };

    let officeHTML = '<div class="sa-office-inner">';

    // Background scene (coolschool office)
    officeHTML += '<div class="sa-scene-bg"></div>';

    // TV (decorative, no timer)
    officeHTML += `
        <div class="sa-tv-wrapper" style="position:absolute; left:${TV_POS.x}%; top:${TV_POS.y}%; width:${TV_POS.w}%; height:${TV_POS.h}%;">
            <img src="assets/tv.png" class="sa-tile sa-tv" alt="TV" />
        </div>
    `;

    // Characters
    TEAM_MEMBERS.forEach(member => {
        const pos = CHAR_POSITIONS[member.id];
        if (!pos) return;
        const officeSprite = CHARACTER_OFFICE_SPRITES[member.id];

        officeHTML += `
            <div class="sa-character" id="sa-char-${member.id}" data-member="${member.id}"
                 style="position:absolute; left:${pos.x}%; top:${pos.y}%; width:${pos.w}%; height:${pos.h}%;">
                <div class="sa-bubble-area" id="sa-bubble-${member.id}"></div>
                <img src="${officeSprite}" alt="${member.name}" class="sa-office-sprite" />
            </div>
        `;
    });

    officeHTML += '</div>';

    office.innerHTML = officeHTML;

    // Add click handler for Selene (analyst) actions
    const analystChar = document.getElementById('sa-char-analyst');
    if (analystChar) {
        analystChar.style.cursor = 'pointer';
        analystChar.addEventListener('click', (e) => {
            e.stopPropagation();
            openAnalystActionMenu();
        });
    }

    // Render portrait bar
    renderPortraitBar();
}

function renderPortraitBar() {
    const bar = document.getElementById('sa-portrait-bar');

    bar.innerHTML = TEAM_MEMBERS.map(member => {
        const portrait = CHARACTER_PORTRAITS[member.id];
        return `
            <div class="sa-portrait" id="sa-portrait-${member.id}" data-member="${member.id}">
                <div class="sa-portrait-img-wrap">
                    <img src="${portrait}" alt="${member.name}" class="sa-portrait-img" />
                </div>
                <div class="sa-portrait-info">
                    <span class="sa-portrait-name">${member.name}</span>
                    <span class="sa-portrait-role">${member.role}</span>
                </div>
            </div>
        `;
    }).join('');
}

function triggerBubbleEvent(event) {
    // CHANGE MANAGEMENT: Intercept scope creep if formal change board is active
    if (event.id === 'risk-3' && GameState.commPlan.escalationPath === 'formal-board') {
        triggerChangeRequest();
        return;
    }

    // If there's already an active bubble, queue this one
    if (activeBubble) {
        // Force the timeout on the current bubble
        handleBubbleTimeout();
    }

    activeBubble = event;
    const targetId = event.targetMember || 'pm';
    const isExternal = event.type === 'review' || 
                       (event.title && (event.title.includes('Client') || event.title.includes('CEO') || event.title.includes('Budget') || event.title.includes('Stakeholder')));

    if (isExternal) {
        // Show as phone call on PM character
        showPhoneCall(event);
    } else {
        // Show as bubble on target character
        showCharacterBubble(targetId, event);
    }
}

function showCharacterBubble(memberId, event) {
    const bubbleArea = document.getElementById(`sa-bubble-${memberId}`);
    if (!bubbleArea) return;

    const charEl = document.getElementById(`sa-char-${memberId}`);
    if (charEl) charEl.classList.add('sa-char-alert');

    // Highlight portrait
    const portrait = document.getElementById(`sa-portrait-${memberId}`);
    if (portrait) portrait.classList.add('sa-portrait-alert');

    // Determine bubble icon based on event type
    let icon = '❗';
    if (event.type === 'positive') icon = '✨';
    else if (event.type === 'standup') icon = '💬';
    else if (event.type === 'team') icon = '⚠️';
    else if (event.type === 'risk') icon = '🔥';

    bubbleCountdown = BUBBLE_TIMEOUT;

    bubbleArea.innerHTML = `
        <div class="sa-bubble" data-member="${memberId}" onclick="openBubbleChoices('${memberId}')">
            <span class="sa-bubble-icon">${icon}</span>
            <span class="sa-bubble-text">${event.title}</span>
            <div class="sa-bubble-timer-ring">
                <svg viewBox="0 0 36 36">
                    <circle class="sa-ring-bg" cx="18" cy="18" r="15.9"></circle>
                    <circle class="sa-ring-fill" id="sa-ring-fill" cx="18" cy="18" r="15.9"
                            stroke-dasharray="100" stroke-dashoffset="0"></circle>
                </svg>
                <span class="sa-bubble-countdown" id="sa-bubble-countdown">${BUBBLE_TIMEOUT}</span>
            </div>
        </div>
    `;

    bubbleArea.classList.add('sa-bubble-visible');

    // Start countdown
    startBubbleCountdown(memberId);

    // Play a subtle pulse animation
    bubbleArea.querySelector('.sa-bubble').classList.add('sa-bubble-bounce');
}

function showPhoneCall(event) {
    const phoneEl = document.getElementById('sa-phone-call');
    phoneEl.classList.remove('hidden');
    phoneEl.onclick = () => openPhoneCallChoices();

    activeBubble = event;
    bubbleCountdown = BUBBLE_TIMEOUT;

    // Also show on PM character
    const pmBubble = document.getElementById('sa-bubble-pm');
    if (pmBubble) {
        pmBubble.innerHTML = `
            <div class="sa-bubble sa-bubble-phone" onclick="openPhoneCallChoices()">
                <span class="sa-bubble-icon">📱</span>
                <span class="sa-bubble-text">${event.title}</span>
                <div class="sa-bubble-timer-ring">
                    <svg viewBox="0 0 36 36">
                        <circle class="sa-ring-bg" cx="18" cy="18" r="15.9"></circle>
                        <circle class="sa-ring-fill" id="sa-ring-fill" cx="18" cy="18" r="15.9"
                                stroke-dasharray="100" stroke-dashoffset="0"></circle>
                    </svg>
                    <span class="sa-bubble-countdown" id="sa-bubble-countdown">${BUBBLE_TIMEOUT}</span>
                </div>
            </div>
        `;
        pmBubble.classList.add('sa-bubble-visible');
    }

    const pmChar = document.getElementById('sa-char-pm');
    if (pmChar) pmChar.classList.add('sa-char-alert');

    startBubbleCountdown('pm');
}

function startBubbleCountdown(memberId) {
    clearInterval(bubbleCountdownInterval);
    clearTimeout(bubbleTimeoutTimer);

    bubbleCountdownInterval = setInterval(() => {
        bubbleCountdown--;
        const countdownEl = document.getElementById('sa-bubble-countdown');
        const ringEl = document.getElementById('sa-ring-fill');

        if (countdownEl) countdownEl.textContent = bubbleCountdown;
        if (ringEl) {
            const offset = ((BUBBLE_TIMEOUT - bubbleCountdown) / BUBBLE_TIMEOUT) * 100;
            ringEl.style.strokeDashoffset = offset;
        }

        if (bubbleCountdown <= 5) {
            const bubbleEl = document.querySelector('.sa-bubble');
            if (bubbleEl) bubbleEl.classList.add('sa-bubble-urgent');
        }

        if (bubbleCountdown <= 0) {
            clearInterval(bubbleCountdownInterval);
            handleBubbleTimeout();
        }
    }, 1000);
}

function handleBubbleTimeout() {
    clearInterval(bubbleCountdownInterval);
    clearTimeout(bubbleTimeoutTimer);

    if (!activeBubble) return;

    const event = activeBubble;

    // Apply the WORST outcome (last choice is usually worst, or first risky one)
    const worstChoice = event.choices[event.choices.length - 1];
    applyChoiceEffect(worstChoice.effect);
    if (worstChoice.moraleEffect) applyMoraleEffect(worstChoice.moraleEffect);

    GameState.decisionLog.push({
        sprint: GameState.currentSprint,
        event: event.title,
        choice: '⏰ Timed out — ' + worstChoice.label,
        impact: worstChoice.impact,
        effect: worstChoice.effect
    });

    showToast(`⏰ Too slow! "${event.title}" — worst outcome applied.`, 'error');

    // Clear the bubble
    clearAllBubbles();
    updateSprintMetrics();

    if (GameState.gameOver) {
        endSprintActive();
    }
}

function openBubbleChoices(memberId) {
    clearInterval(bubbleCountdownInterval);

    if (!activeBubble) return;

    const event = activeBubble;

    // Pause feel — show modal with choices
    openModal({
        title: event.title,
        icon: event.icon || '<span class="event-icon icon-warn"></span>',
        image: event.image || '',
        description: event.description,
        choices: event.choices.map(c => ({
            ...c,
            label: c.label,
            impact: c.impact
        })),
        onComplete: (choice) => {
            if (choice.moraleEffect) applyMoraleEffect(choice.moraleEffect);

            GameState.decisionLog.push({
                sprint: GameState.currentSprint,
                event: event.title,
                choice: choice.label,
                impact: choice.impact,
                effect: choice.effect
            });

            if (event.type === 'review') {
                GameState.meetingsAttended++;
            }

            // Show learning moment if available
            if (choice.learningMoment) {
                showLearningMoment(choice.learningMoment);
            }

            clearAllBubbles();
            updateSprintMetrics();

            if (GameState.gameOver) {
                endSprintActive();
            }
        }
    });
}

function openPhoneCallChoices() {
    // Hide phone call overlay
    document.getElementById('sa-phone-call').classList.add('hidden');
    openBubbleChoices('pm');
}

function clearAllBubbles() {
    activeBubble = null;

    // Clear all bubble areas and portrait highlights
    TEAM_MEMBERS.forEach(member => {
        const bubbleArea = document.getElementById(`sa-bubble-${member.id}`);
        if (bubbleArea) {
            bubbleArea.innerHTML = '';
            bubbleArea.classList.remove('sa-bubble-visible');
        }
        const charEl = document.getElementById(`sa-char-${member.id}`);
        if (charEl) charEl.classList.remove('sa-char-alert');
        const portrait = document.getElementById(`sa-portrait-${member.id}`);
        if (portrait) portrait.classList.remove('sa-portrait-alert');
    });

    // Hide phone call
    document.getElementById('sa-phone-call').classList.add('hidden');
}

function updateSprintTimerDisplay() {
    const mins = Math.floor(sprintTimeRemaining / 60);
    const secs = sprintTimeRemaining % 60;
    const timeStr = `${mins}:${secs.toString().padStart(2, '0')}`;
    document.getElementById('sa-timer-text').textContent = timeStr;

    // Update TV timer (removed - timer only in top bar now)
    // const tvTimer = document.getElementById('sa-tv-timer');
    // if (tvTimer) tvTimer.textContent = timeStr;

    const fillPct = (sprintTimeRemaining / sprintTotalTime) * 100;
    document.getElementById('sa-timer-fill').style.width = `${fillPct}%`;

    // Color change as time runs out
    const fill = document.getElementById('sa-timer-fill');
    if (fillPct <= 20) {
        fill.classList.add('sa-timer-danger');
        fill.classList.remove('sa-timer-warning');
    } else if (fillPct <= 40) {
        fill.classList.add('sa-timer-warning');
        fill.classList.remove('sa-timer-danger');
    } else {
        fill.classList.remove('sa-timer-warning', 'sa-timer-danger');
    }
}

function updateSprintMetrics() {
    document.getElementById('sa-health').textContent = GameState.projectHealth;
    document.getElementById('sa-budget').textContent = formatCurrency(GameState.budget);
    document.getElementById('sa-satisfaction').textContent = `${GameState.stakeholderSatisfaction}%`;
    document.getElementById('sa-debt').textContent = `${GameState.technicalDebt}%`;
}

// ============================================
// WIP KANBAN BOARD (during active sprint)
// ============================================

function toggleKanbanOverlay() {
    const overlay = document.getElementById('kanban-overlay');
    overlay.classList.toggle('hidden');
}

function renderWipKanban() {
    if (!GameState.wipBoard) return;
    const { todo, inProgress, done, wipLimit } = GameState.wipBoard;

    const todoEl = document.getElementById('wip-todo-items');
    const progressEl = document.getElementById('wip-progress-items');
    const doneEl = document.getElementById('wip-done-items');

    if (!todoEl) return;

    todoEl.innerHTML = todo.map(item => `
        <div class="wip-card wip-card-todo">${item.title}<span class="wip-card-pts">${item.storyPoints || 0}pts</span></div>
    `).join('');

    progressEl.innerHTML = inProgress.map(item => `
        <div class="wip-card wip-card-progress">${item.title}<span class="wip-card-pts">${item.storyPoints || 0}pts</span></div>
    `).join('');

    doneEl.innerHTML = done.map(item => `
        <div class="wip-card wip-card-done">${item.title}<span class="wip-card-pts">${item.storyPoints || 0}pts</span></div>
    `).join('');

    document.getElementById('wip-todo-count').textContent = todo.length;
    document.getElementById('wip-progress-count').textContent = inProgress.length;
    document.getElementById('wip-done-count').textContent = done.length;

    // Highlight WIP limit breach
    const badge = document.getElementById('wip-limit-badge');
    const progressHeader = document.querySelector('.wip-col-progress');
    if (inProgress.length > wipLimit) {
        badge.classList.add('wip-limit-breached');
        if (progressHeader) progressHeader.classList.add('wip-breached');
    } else {
        badge.classList.remove('wip-limit-breached');
        if (progressHeader) progressHeader.classList.remove('wip-breached');
    }
}

function advanceWipBoard() {
    if (!GameState.wipBoard) return;
    if (GameState.codeReviewActive || GameState.blockerActive) return; // Don't advance during mini-games
    const board = GameState.wipBoard;

    // Advance items every ~15 seconds of sprint time
    const advanceInterval = 15;
    if (sprintTimeRemaining % advanceInterval !== 0) return;

    // Move items from In Progress → Done (may trigger code review challenge)
    if (board.inProgress.length > 0) {
        const finishing = board.inProgress[0];
        // 40% chance of triggering code review mini-game
        if (Math.random() < 0.4 && !board.lastReviewTime || (sprintTimeRemaining < board.lastReviewTime - 30)) {
            board.lastReviewTime = sprintTimeRemaining;
            triggerCodeReviewChallenge(finishing);
            return;
        }
        board.inProgress.shift();
        board.done.push(finishing);
    }

    // Move items from To Do → In Progress (may trigger blocker)
    if (board.todo.length > 0) {
        const starting = board.todo.shift();
        board.inProgress.push(starting);
        // 25% chance of blocker appearing on newly started task
        if (Math.random() < 0.25 && !board.blockerFiredThisCycle) {
            board.blockerFiredThisCycle = true;
            setTimeout(() => triggerBlockerIntervention(starting), 3000);
        }
    }

    // Reset blocker flag periodically
    if (sprintTimeRemaining % 45 === 0) {
        board.blockerFiredThisCycle = false;
    }

    // WIP limit check — if exceeded, apply context switching penalty
    if (board.inProgress.length > board.wipLimit && !board.contextSwitchFired) {
        board.contextSwitchFired = true;
        const penalty = (board.inProgress.length - board.wipLimit) * 3;
        updateState({ technicalDebt: GameState.technicalDebt + penalty });
        showToast(`⚠️ WIP Limit breached! Context switching adding +${penalty} tech debt.`, 'warning');
        updateSprintMetrics();
    }

    // Reset context switch flag when back under limit
    if (board.inProgress.length <= board.wipLimit) {
        board.contextSwitchFired = false;
    }

    renderWipKanban();
}

// ============================================
// CODE REVIEW MINI-GAME
// Player matches code issues to categories to move tasks to Done
// ============================================

const CODE_REVIEW_CHALLENGES = [
    {
        snippet: 'password = request.body.password;\ndb.query("SELECT * FROM users WHERE pass=" + password);',
        issue: 'SQL Injection vulnerability — user input directly concatenated into query',
        category: 'Security',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'for (let i = 0; i < users.length; i++) {\n  await db.query("SELECT * FROM orders WHERE user_id=" + users[i].id);\n}',
        issue: 'N+1 query problem — should batch into single query',
        category: 'Performance',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'function calc(a,b,c,d,e,f) {\n  return a*b+c/d-e*f;\n}',
        issue: 'Unclear function name and parameters — impossible to maintain',
        category: 'Style',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'if (user.age = 18) {\n  grantAccess();\n}',
        issue: 'Assignment (=) instead of comparison (===) — always true',
        category: 'Bug',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'const token = "sk_live_abc123def456";\nfetch("/api/pay", { headers: { auth: token } });',
        issue: 'Hardcoded secret key in source code — will leak in version control',
        category: 'Security',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'const allProducts = await db.products.findAll();\nreturn allProducts.filter(p => p.active).slice(0, 10);',
        issue: 'Loading entire table then filtering in memory — should filter in query',
        category: 'Performance',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'let x = getData();\nif (x != null) {\n  if (x.items != undefined) {\n    if (x.items.length > 0) {\n      process(x.items[0]);\n    }\n  }\n}',
        issue: 'Deep nesting — use early returns or optional chaining for readability',
        category: 'Style',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'array.forEach(item => {\n  if (item.status === "done") return;\n  total += item.value;\n});\nreturn total;',
        issue: 'Using return in forEach doesn\'t skip iteration — use filter or for...of',
        category: 'Bug',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'app.use(cors({ origin: "*" }));\napp.use(express.json({ limit: "50mb" }));',
        issue: 'Wildcard CORS and oversized body limit — open to abuse',
        category: 'Security',
        options: ['Bug', 'Security', 'Performance', 'Style']
    },
    {
        snippet: 'useEffect(() => {\n  setInterval(() => fetchData(), 1000);\n}, []);',
        issue: 'Interval never cleared — memory leak and stacking requests',
        category: 'Bug',
        options: ['Bug', 'Security', 'Performance', 'Style']
    }
];

function triggerCodeReviewChallenge(task) {
    GameState.codeReviewActive = true;
    const challenge = CODE_REVIEW_CHALLENGES[Math.floor(Math.random() * CODE_REVIEW_CHALLENGES.length)];

    const overlay = document.getElementById('kanban-overlay');
    const card = overlay.querySelector('.kanban-overlay-card');

    // Store original content
    const originalContent = card.innerHTML;

    card.innerHTML = `
        <div class="cr-challenge">
            <div class="cr-header">
                <h2 class="cr-title">🔍 Code Review Challenge</h2>
                <p class="cr-subtitle">Task: <strong>${task.title}</strong> needs review before it can move to Done</p>
            </div>
            <div class="cr-snippet-box">
                <pre class="cr-snippet"><code>${escapeHtml(challenge.snippet)}</code></pre>
            </div>
            <p class="cr-question">What type of issue is this?</p>
            <div class="cr-options">
                ${challenge.options.map(opt => `
                    <button class="cr-option-btn" data-category="${opt}" onclick="submitCodeReview('${opt}', '${challenge.category}', '${task.id}')">${opt}</button>
                `).join('')}
            </div>
            <p class="cr-hint"><em>Hint: ${challenge.issue}</em></p>
        </div>
    `;

    // Show the overlay
    overlay.classList.remove('hidden');

    // Store restore function
    GameState._restoreKanbanCard = () => {
        card.innerHTML = originalContent;
    };
}

function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function submitCodeReview(selected, correct, taskId) {
    const board = GameState.wipBoard;
    const overlay = document.getElementById('kanban-overlay');

    if (selected === correct) {
        // Success — move task to done
        const taskIndex = board.inProgress.findIndex(t => t.id === taskId);
        if (taskIndex > -1) {
            const task = board.inProgress.splice(taskIndex, 1)[0];
            board.done.push(task);
        }
        showToast('✅ Code review passed! Task moved to Done.', 'success');
        showLearningMoment('Good code reviewers catch issues before they reach production. Teams with mandatory reviews have 60% fewer production bugs.');
    } else {
        // Fail — add tech debt, task stays in progress
        updateState({ technicalDebt: GameState.technicalDebt + 4 });
        showToast(`❌ Incorrect — it was a ${correct} issue. +4 tech debt added.`, 'error');
        showLearningMoment(`This was a ${correct} issue. Missing these in review means they reach users. In real teams, review checklists help catch these patterns consistently.`);
        updateSprintMetrics();
    }

    GameState.codeReviewActive = false;
    overlay.classList.add('hidden');

    // Restore kanban overlay content
    if (GameState._restoreKanbanCard) {
        GameState._restoreKanbanCard();
        GameState._restoreKanbanCard = null;
    }

    renderWipKanban();
}

// ============================================
// BLOCKER INTERVENTIONS
// Random blockers appear on in-progress tasks
// ============================================

const BLOCKER_TYPES = [
    { title: 'Environment Down', desc: 'Dev environment crashed — tests can\'t run', icon: '🔴', resolveLabel: 'Restart Services', penalty: 3 },
    { title: 'Merge Conflict', desc: 'Two branches have conflicting changes', icon: '⚠️', resolveLabel: 'Resolve Conflict', penalty: 2 },
    { title: 'Dependency Failure', desc: 'NPM package has a breaking update', icon: '📦', resolveLabel: 'Pin Version', penalty: 4 },
    { title: 'Waiting for Access', desc: 'Developer needs database credentials', icon: '🔑', resolveLabel: 'Grant Access', penalty: 2 },
    { title: 'Unclear Requirements', desc: 'Acceptance criteria are ambiguous', icon: '❓', resolveLabel: 'Clarify with PO', penalty: 3 },
    { title: 'Flaky Tests', desc: 'CI is red but tests pass locally', icon: '🧪', resolveLabel: 'Fix Test Config', penalty: 3 }
];

function triggerBlockerIntervention(task) {
    if (GameState.blockerActive || GameState.codeReviewActive) return;
    if (sprintTimeRemaining <= 10) return;

    GameState.blockerActive = true;
    const blocker = BLOCKER_TYPES[Math.floor(Math.random() * BLOCKER_TYPES.length)];

    // Show blocker notification
    let blockerEl = document.getElementById('blocker-notification');
    if (!blockerEl) {
        blockerEl = document.createElement('div');
        blockerEl.id = 'blocker-notification';
        blockerEl.className = 'blocker-notification';
        document.body.appendChild(blockerEl);
    }

    blockerEl.innerHTML = `
        <div class="blocker-card">
            <div class="blocker-icon">${blocker.icon}</div>
            <div class="blocker-info">
                <h3 class="blocker-title">${blocker.title}</h3>
                <p class="blocker-desc">${blocker.desc}</p>
                <p class="blocker-task">Blocking: <strong>${task.title}</strong></p>
            </div>
            <button class="blocker-resolve-btn" onclick="resolveBlocker(${blocker.penalty})">${blocker.resolveLabel}</button>
            <span class="blocker-warning">⏱️ Ignoring adds +${blocker.penalty + 3} debt</span>
        </div>
    `;
    blockerEl.classList.remove('hidden');

    // Auto-penalty if not resolved in 15 seconds
    GameState._blockerTimeout = setTimeout(() => {
        if (GameState.blockerActive) {
            const totalPenalty = blocker.penalty + 3;
            updateState({ technicalDebt: GameState.technicalDebt + totalPenalty });
            showToast(`⏱️ Blocker ignored! +${totalPenalty} tech debt accumulated.`, 'error');
            showLearningMoment('Unresolved blockers compound over time. In Scrum, the Scrum Master\'s primary job is removing impediments quickly — every hour blocked costs the whole team.');
            updateSprintMetrics();
            resolveBlocker(0, true);
        }
    }, 15000);
}

function resolveBlocker(penalty, timedOut = false) {
    GameState.blockerActive = false;
    clearTimeout(GameState._blockerTimeout);

    const blockerEl = document.getElementById('blocker-notification');
    if (blockerEl) blockerEl.classList.add('hidden');

    if (!timedOut) {
        // Small cost for resolving
        if (penalty > 0) {
            updateState({ technicalDebt: GameState.technicalDebt + Math.ceil(penalty / 2) });
        }
        showToast('🔧 Blocker resolved! Sprint continues.', 'success');
        showLearningMoment('Quick blocker resolution keeps the team flowing. Good PMs remove impediments proactively — before the team even reports them.');
        updateSprintMetrics();
    }
}

// --- Checklist Memory Challenge (AC Validation Mini-Game) ---
const FAKE_ACCEPTANCE_CRITERIA = [
    'Load time under 200ms on 3G networks',
    'Support for dark mode toggle',
    'Audit log records all admin actions',
    'Passwords expire after 90 days',
    'Export data in CSV and JSON formats',
    'Auto-save every 30 seconds',
    'Multi-language support for 5 locales',
    'Push notifications on mobile devices',
    'Pagination for lists over 50 items',
    'File upload limit of 25MB',
    'Two-factor authentication via SMS',
    'Role-based access for 4 tiers',
    'Real-time sync across devices',
    'Offline mode with local caching',
    'Rate limiting at 100 requests per minute',
    'Automated daily backups',
    'SSO integration with OAuth2',
    'Accessibility WCAG 2.1 AA compliance',
    'End-to-end encryption for messages',
    'Responsive layout for tablets'
];

function triggerChecklistChallenge(completedStories, onComplete) {
    if (completedStories.length === 0) { onComplete(); return; }

    // Pick a random completed story that has acceptance criteria
    const storiesWithAC = completedStories.filter(s => s.acceptanceCriteria && s.acceptanceCriteria.length > 0);
    if (storiesWithAC.length === 0) { onComplete(); return; }
    const story = storiesWithAC[Math.floor(Math.random() * storiesWithAC.length)];
    const realCriteria = story.acceptanceCriteria;

    // Show criteria briefly, then hide and ask player to identify them
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    // Phase 1: Show criteria for memorization (5 seconds)
    modal.innerHTML = `
        <div class="ac-challenge">
            <div class="ac-header">
                <h2 class="ac-title">📋 Sprint Review: Acceptance Criteria Check</h2>
                <p class="ac-subtitle">Story: <strong>${story.title}</strong></p>
                <p class="ac-instructions">Memorize these acceptance criteria — you'll need to identify them!</p>
            </div>
            <div class="ac-criteria-display">
                ${realCriteria.map(c => `<div class="ac-criteria-item">✓ ${c}</div>`).join('')}
            </div>
            <div class="ac-timer-bar">
                <div class="ac-timer-fill" id="ac-timer-fill"></div>
            </div>
            <p class="ac-countdown" id="ac-countdown">Memorize! Disappearing in 5s...</p>
        </div>
    `;
    overlay.classList.remove('hidden');

    // Animate timer
    const timerFill = document.getElementById('ac-timer-fill');
    timerFill.style.transition = 'width 5s linear';
    setTimeout(() => { timerFill.style.width = '0%'; }, 50);

    // Countdown text
    let countdown = 5;
    const cdInterval = setInterval(() => {
        countdown--;
        const cdEl = document.getElementById('ac-countdown');
        if (cdEl) cdEl.textContent = `Memorize! Disappearing in ${countdown}s...`;
        if (countdown <= 0) clearInterval(cdInterval);
    }, 1000);

    // Phase 2: After 5 seconds, show selection phase
    setTimeout(() => {
        clearInterval(cdInterval);
        showChecklistSelection(story, realCriteria, overlay, modal, onComplete);
    }, 5000);
}

function showChecklistSelection(story, realCriteria, overlay, modal, onComplete) {
    // Mix real criteria with fakes
    const numFakes = Math.min(realCriteria.length + 1, 4);
    const shuffledFakes = [...FAKE_ACCEPTANCE_CRITERIA].sort(() => Math.random() - 0.5);
    const fakes = shuffledFakes.slice(0, numFakes);
    const allOptions = [...realCriteria, ...fakes].sort(() => Math.random() - 0.5);

    modal.innerHTML = `
        <div class="ac-challenge">
            <div class="ac-header">
                <h2 class="ac-title">📋 Which criteria belong to "${story.title}"?</h2>
                <p class="ac-instructions">Select all that were shown. Wrong picks = tech debt. Misses = satisfaction loss.</p>
            </div>
            <div class="ac-options">
                ${allOptions.map((opt, i) => `
                    <button class="ac-option-btn" data-index="${i}" data-criteria="${encodeURIComponent(opt)}" onclick="this.classList.toggle('ac-selected')">${opt}</button>
                `).join('')}
            </div>
            <button class="btn-primary ac-submit-btn" onclick="submitChecklistChallenge()">Submit Answers</button>
        </div>
    `;

    // Store challenge data for submission
    GameState._checklistChallenge = { realCriteria, story, onComplete };
}

function submitChecklistChallenge() {
    const { realCriteria, story, onComplete } = GameState._checklistChallenge;
    const selectedBtns = document.querySelectorAll('.ac-option-btn.ac-selected');
    const selected = Array.from(selectedBtns).map(btn => decodeURIComponent(btn.dataset.criteria));

    const correctPicks = selected.filter(s => realCriteria.includes(s));
    const wrongPicks = selected.filter(s => !realCriteria.includes(s));
    const missed = realCriteria.filter(c => !selected.includes(c));

    const score = correctPicks.length;
    const total = realCriteria.length;
    const perfect = wrongPicks.length === 0 && missed.length === 0;

    // Apply consequences
    const debtPenalty = wrongPicks.length * 3;
    const satisfactionPenalty = missed.length * 4;

    if (debtPenalty > 0) {
        updateState({ technicalDebt: GameState.technicalDebt + debtPenalty });
        trackDebtSource(story.title, debtPenalty, 'False AC verification');
    }
    if (satisfactionPenalty > 0) {
        updateState({ stakeholderSatisfaction: GameState.stakeholderSatisfaction - satisfactionPenalty });
    }
    if (perfect) {
        updateState({ xp: GameState.xp + 15 });
    }

    // Show results
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    modal.innerHTML = `
        <div class="ac-challenge">
            <div class="ac-header">
                <h2 class="ac-title">${perfect ? '🌟 Perfect!' : score >= total / 2 ? '👍 Good effort!' : '⚠️ Needs improvement'}</h2>
                <p class="ac-subtitle">${story.title} — ${score}/${total} criteria correctly identified</p>
            </div>
            <div class="ac-results">
                ${correctPicks.length > 0 ? `<div class="ac-result-group ac-correct"><h4>✅ Correctly Identified (${correctPicks.length})</h4>${correctPicks.map(c => `<div class="ac-result-item">${c}</div>`).join('')}</div>` : ''}
                ${wrongPicks.length > 0 ? `<div class="ac-result-group ac-wrong"><h4>❌ Wrong Picks (+${debtPenalty} debt)</h4>${wrongPicks.map(c => `<div class="ac-result-item">${c}</div>`).join('')}</div>` : ''}
                ${missed.length > 0 ? `<div class="ac-result-group ac-missed"><h4>🔍 Missed (−${satisfactionPenalty} satisfaction)</h4>${missed.map(c => `<div class="ac-result-item">${c}</div>`).join('')}</div>` : ''}
                ${perfect ? `<div class="ac-result-group ac-bonus"><h4>🎉 +15 XP bonus for perfect recall!</h4></div>` : ''}
            </div>
            <button class="btn-primary ac-submit-btn" onclick="closeChecklistChallenge()">Continue to Retrospective</button>
        </div>
    `;

    showLearningMoment(perfect
        ? 'In real Sprint Reviews, the team demos working software against acceptance criteria. Knowing your DoD ensures nothing slips through!'
        : 'Acceptance criteria define "done" for stakeholders. Missing or misidentifying them leads to rework (debt) and disappointed clients (satisfaction loss).'
    );
}

function closeChecklistChallenge() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
    restoreModalStructure();
    const { onComplete } = GameState._checklistChallenge;
    GameState._checklistChallenge = null;
    onComplete();
}

function endSprintActive() {
    // Stop all timers
    clearInterval(sprintTimer);
    clearInterval(bubbleCountdownInterval);
    clearTimeout(bubbleTimeoutTimer);
    sprintTimer = null;

    // Clear mini-game states
    GameState.codeReviewActive = false;
    GameState.blockerActive = false;
    clearTimeout(GameState._blockerTimeout);
    const blockerEl = document.getElementById('blocker-notification');
    if (blockerEl) blockerEl.classList.add('hidden');
    const kanbanOverlay = document.getElementById('kanban-overlay');
    if (kanbanOverlay) kanbanOverlay.classList.add('hidden');

    // Clear any remaining bubbles
    clearAllBubbles();

    // Hide sprint active screen
    document.getElementById('sprint-active-screen').classList.add('hidden');

    // Trigger Checklist Memory Challenge, then retrospective
    const completedThisSprint = GameState.sprintCompletedItems || [];
    triggerChecklistChallenge(completedThisSprint, () => {
        showRetrospective(() => {
            advanceSprint();
        });
    });
}

/**
 * Builds a sprint comparison dashboard showing velocity trends, debt, and satisfaction.
 */
function buildSprintComparisonDashboard() {
    const history = GameState.sprintHistory;
    if (history.length < 2) return '';

    const maxPts = Math.max(...history.map(s => Math.max(s.pointsCommitted || s.pointsCompleted, s.pointsCompleted)));

    const velocityRows = history.map(s => {
        const committedPct = Math.round(((s.pointsCommitted || s.pointsCompleted) / maxPts) * 100);
        const deliveredPct = Math.round((s.pointsCompleted / maxPts) * 100);
        const ratio = s.pointsCommitted ? Math.round((s.pointsCompleted / s.pointsCommitted) * 100) : 100;
        return `
            <div class="scd-row">
                <span class="scd-label">S${s.sprint}</span>
                <div class="scd-bar-stack">
                    <div class="scd-bar scd-bar-committed" style="width: ${committedPct}%"></div>
                    <div class="scd-bar scd-bar-delivered" style="width: ${deliveredPct}%"></div>
                </div>
                <span class="scd-value">${s.pointsCompleted}/${s.pointsCommitted || s.pointsCompleted} pts (${ratio}%)</span>
            </div>
        `;
    }).join('');

    // Trend indicators
    const latest = history[history.length - 1];
    const prev = history[history.length - 2];
    const velTrend = latest.pointsCompleted - prev.pointsCompleted;
    const debtTrend = latest.endDebt - prev.endDebt;
    const satTrend = latest.endSatisfaction - prev.endSatisfaction;

    const trendIcon = (val) => val > 0 ? '↑' : val < 0 ? '↓' : '→';
    const trendClass = (val, inverted = false) => {
        if (val === 0) return 'scd-neutral';
        return (inverted ? val < 0 : val > 0) ? 'scd-positive' : 'scd-negative';
    };

    return `
        <h4 class="scd-title">📈 Sprint Velocity Trend</h4>
        <div class="scd-chart">${velocityRows}</div>
        <div class="scd-legend">
            <span class="scd-legend-item"><span class="scd-dot scd-dot-committed"></span>Committed</span>
            <span class="scd-legend-item"><span class="scd-dot scd-dot-delivered"></span>Delivered</span>
        </div>
        <div class="scd-trends">
            <div class="scd-trend-item ${trendClass(velTrend)}">
                <span class="scd-trend-icon">${trendIcon(velTrend)}</span>
                <span>Velocity ${velTrend >= 0 ? '+' : ''}${velTrend} pts</span>
            </div>
            <div class="scd-trend-item ${trendClass(debtTrend, true)}">
                <span class="scd-trend-icon">${trendIcon(debtTrend)}</span>
                <span>Debt ${debtTrend >= 0 ? '+' : ''}${debtTrend}%</span>
            </div>
            <div class="scd-trend-item ${trendClass(satTrend)}">
                <span class="scd-trend-icon">${trendIcon(satTrend)}</span>
                <span>Satisfaction ${satTrend >= 0 ? '+' : ''}${satTrend}%</span>
            </div>
        </div>
    `;
}

/**
 * Team Skill Growth: updates team member skill levels based on sprint performance.
 * Called at end of each sprint (in showRetrospective).
 */
const SKILL_TITLES = ['Novice', 'Apprentice', 'Competent', 'Proficient', 'Expert'];
const SKILL_XP_THRESHOLDS = [0, 10, 25, 50, 80];

function updateTeamSkills() {
    const assignments = GameState.taskAssignments;
    const skills = GameState.teamSkills;
    const allSubtasks = GameState.committedStories.flatMap(s => s.subtasks || []);

    // Track who worked and pairing bonus
    const memberWork = {};
    const pairedWithSenior = new Set();

    allSubtasks.forEach(st => {
        const assigned = assignments[st.id];
        if (!assigned) return;
        if (!memberWork[assigned]) memberWork[assigned] = 0;
        memberWork[assigned] += st.points || 1;

        // Check if junior-dev is working on same story as senior-dev (pairing)
        if (assigned === 'junior-dev') {
            const storySubtasks = allSubtasks.filter(s2 => {
                const parentStory = GameState.committedStories.find(story => (story.subtasks || []).some(sub => sub.id === s2.id));
                const thisParent = GameState.committedStories.find(story => (story.subtasks || []).some(sub => sub.id === st.id));
                return parentStory && thisParent && parentStory.id === thisParent.id;
            });
            if (storySubtasks.some(s2 => assignments[s2.id] === 'senior-dev')) {
                pairedWithSenior.add(st.id);
            }
        }
    });

    // Award skill XP
    const growthMessages = [];

    Object.entries(memberWork).forEach(([memberId, pts]) => {
        if (!skills[memberId]) return;
        let xpGain = Math.ceil(pts * 1.5); // base XP from work done

        // Pairing bonus for junior dev
        if (memberId === 'junior-dev' && pairedWithSenior.size > 0) {
            xpGain += pairedWithSenior.size * 3; // Bonus for each paired task
        }

        // Mentoring bonus: senior-dev gets XP when paired with junior
        if (memberId === 'senior-dev' && pairedWithSenior.size > 0) {
            xpGain += pairedWithSenior.size * 2;
        }

        // Best-fit bonus
        allSubtasks.forEach(st => {
            if (assignments[st.id] === memberId && st.bestFit === memberId) {
                xpGain += 2;
            }
        });

        skills[memberId].xp += xpGain;

        // Check for level up
        const currentLevel = skills[memberId].level;
        const nextThreshold = SKILL_XP_THRESHOLDS[currentLevel + 1];
        if (nextThreshold && skills[memberId].xp >= nextThreshold && currentLevel < 4) {
            skills[memberId].level += 1;
            skills[memberId].title = SKILL_TITLES[skills[memberId].level];
            const member = TEAM_MEMBERS.find(m => m.id === memberId);
            growthMessages.push(`${member ? member.name : memberId} levelled up to "${skills[memberId].title}"!`);
        }
    });

    // Apply skill-based velocity bonus: each level above 2 gives +1 capacity next sprint
    const teamBonus = Object.values(skills).reduce((sum, s) => sum + Math.max(0, s.level - 2), 0);
    if (teamBonus > 0) {
        GameState._teamSkillBonus = teamBonus;
    }

    return growthMessages;
}

function getTeamSkillsSummaryHTML() {
    const skills = GameState.teamSkills;
    return Object.entries(skills).map(([memberId, skill]) => {
        const member = TEAM_MEMBERS.find(m => m.id === memberId);
        const name = member ? member.name.split(' ')[0] : memberId;
        const portrait = CHARACTER_PORTRAITS[memberId] || '';
        const pct = Math.min(100, Math.round((skill.xp / (SKILL_XP_THRESHOLDS[skill.level + 1] || 100)) * 100));
        const dots = '●'.repeat(skill.level) + '○'.repeat(4 - skill.level);
        const morale = GameState.teamMorale[memberId] || 0;
        return `<div class="skill-member">
            <img src="${portrait}" class="skill-member-portrait" alt="${name}" />
            <div class="skill-member-info">
                <span class="skill-name">${name}</span>
                <span class="skill-dots">${dots}</span>
                <span class="skill-title">${skill.title}</span>
                <div class="skill-morale-bar"><div class="skill-morale-fill" style="width: ${morale}%"></div></div>
                <span class="skill-morale-label">Morale: ${morale}%</span>
            </div>
        </div>`;
    }).join('');
}

/**
 * Builds a mini burndown chart showing velocity and debt impact across sprints.
 */
function buildBurndownChart() {
    const history = GameState.sprintHistory;
    if (history.length === 0) return '';

    // Calculate ideal vs actual velocity
    const baseCapacity = SPRINT_DURATIONS[GameState.sprintWeeks].capacity;
    
    const rows = history.map(s => {
        const idealPts = baseCapacity;
        const actualPts = s.pointsCompleted;
        const debtCost = s.debtInterestPaid || 0;
        const actualPct = Math.min(100, Math.round((actualPts / idealPts) * 100));
        const debtPct = Math.min(100, Math.round((debtCost / idealPts) * 100));
        const idealPct = 100;

        return `
            <div class="burndown-sprint-row">
                <span class="burndown-sprint-label">S${s.sprint}</span>
                <div class="burndown-bar-container">
                    <div class="burndown-ideal-line" style="left: ${idealPct}%"></div>
                    <div class="burndown-actual-bar" style="width: ${actualPct}%"></div>
                    ${debtCost > 0 ? `<div class="burndown-debt-bar" style="width: ${debtPct}%; left: ${actualPct}%"></div>` : ''}
                </div>
                <span class="burndown-pts">${actualPts}/${idealPts} pts${debtCost > 0 ? ` (−${debtCost} debt)` : ''}</span>
            </div>
        `;
    }).join('');

    return `
        <div class="retro-burndown">
            <h3 class="retro-burndown-title">📊 Velocity vs. Debt Impact</h3>
            <div class="burndown-legend">
                <span class="burndown-legend-item"><span class="burndown-dot burndown-dot-actual"></span>Delivered</span>
                <span class="burndown-legend-item"><span class="burndown-dot burndown-dot-debt"></span>Lost to debt</span>
                <span class="burndown-legend-item"><span class="burndown-dot burndown-dot-ideal"></span>Ideal capacity</span>
            </div>
            <div class="burndown-chart">
                ${rows}
            </div>
        </div>
    `;
}

/**
 * Displays a Sprint Retrospective summary modal with interactive process improvement.
 */
function showRetrospective(onComplete) {
    const sprintNum = GameState.currentSprint;
    const tasksCompleted = (GameState.sprintCompletedItems || GameState.boardItems).length;
    const totalCommitted = GameState.boardItems.length;
    const pointsCompleted = (GameState.sprintCompletedItems || GameState.boardItems).reduce((sum, item) => sum + (item.storyPoints || 0), 0);
    const carryOverCount = (GameState.carryOverItems || []).length;
    const budgetSpent = GameState.sprintStartBudget - GameState.budget;
    const xpEarned = GameState.xp - GameState.sprintStartXP;
    const healthDelta = GameState.projectHealth - GameState.sprintStartHealth;
    const satisfactionDelta = GameState.stakeholderSatisfaction - GameState.sprintStartSatisfaction;
    const debtDelta = GameState.technicalDebt - GameState.sprintStartDebt;

    // Save to sprint history
    GameState.sprintHistory.push({
        sprint: sprintNum,
        tasksCompleted,
        totalCommitted,
        pointsCommitted: GameState.boardItems.reduce((sum, item) => sum + (item.storyPoints || 0), 0),
        pointsCompleted,
        budgetSpent,
        xpEarned,
        healthDelta,
        satisfactionDelta,
        debtDelta,
        endHealth: GameState.projectHealth,
        endBudget: GameState.budget,
        endSatisfaction: GameState.stakeholderSatisfaction,
        endDebt: GameState.technicalDebt,
        debtInterestPaid: GameState.debtInterestPaid || 0,
        failedDependencies: (GameState._lastFailedDeps || []).length
    });

    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    // Compute average morale
    const avgMorale = Math.round(Object.values(GameState.teamMorale).reduce((a, b) => a + b, 0) / 4);

    // === TEAM SKILL GROWTH ===
    const skillGrowthMessages = updateTeamSkills();
    if (skillGrowthMessages.length > 0) {
        skillGrowthMessages.forEach(msg => showToast(`🎓 ${msg}`, 'success'));
    }

    // === Determine what went wrong and generate improvement options ===
    const issues = [];
    if (debtDelta > 5) issues.push('debt-grew');
    if (healthDelta < -10) issues.push('health-dropped');
    if (satisfactionDelta < -10) issues.push('satisfaction-dropped');
    if (avgMorale < 60) issues.push('low-morale');
    if (tasksCompleted <= 2) issues.push('low-output');

    // Build process improvement choices based on what happened
    const improvementOptions = [
        { id: 'qa-focus', label: '🔍 QA Focus Sprint', desc: 'Reduce tech debt by 8 next sprint', condition: true, effect: { technicalDebt: -8 } },
        { id: 'capacity-boost', label: '⚡ Streamline Workflow', desc: '+5 capacity points next sprint', condition: issues.includes('low-output') || true, effect: { sprintCapacity: 5 } },
        { id: 'morale-boost', label: '❤️ Team Wellness Day', desc: '+10 all morale next sprint', condition: issues.includes('low-morale') || avgMorale < 75, effect: { morale: 10 } },
        { id: 'health-recovery', label: '🛡️ Risk Mitigation Plan', desc: '+10 project health next sprint', condition: issues.includes('health-dropped') || true, effect: { projectHealth: 10 } },
        { id: 'debt-paydown', label: '🧹 Refactoring Day', desc: '−12 tech debt next sprint', condition: issues.includes('debt-grew') || GameState.technicalDebt > 20, effect: { technicalDebt: -12 } },
    ];

    // Filter to relevant options (max 3)
    let availableImprovements = improvementOptions.filter(o => o.condition).slice(0, 3);
    if (availableImprovements.length < 2) availableImprovements = improvementOptions.slice(0, 3);

    const retroHTML = `
        <div class="retrospective">
            <div class="retro-header">
                <span class="retro-icon"><span class="event-icon icon-chart"></span></span>
                <h2 class="retro-title">Sprint ${sprintNum} Retrospective</h2>
            </div>
            <div class="retro-stats">
                <div class="retro-stat">
                    <span class="retro-stat-label">Delivered</span>
                    <span class="retro-stat-value">${tasksCompleted} / ${totalCommitted}</span>
                </div>
                ${carryOverCount > 0 ? `
                <div class="retro-stat">
                    <span class="retro-stat-label">Carried Over</span>
                    <span class="retro-stat-value negative">${carryOverCount} stories</span>
                </div>` : ''}
                <div class="retro-stat">
                    <span class="retro-stat-label">Points Delivered</span>
                    <span class="retro-stat-value">${pointsCompleted} pts</span>
                </div>
                <div class="retro-stat">
                    <span class="retro-stat-label">Budget Spent</span>
                    <span class="retro-stat-value">${formatCurrency(budgetSpent)}</span>
                </div>
                <div class="retro-stat">
                    <span class="retro-stat-label">XP Earned</span>
                    <span class="retro-stat-value ${xpEarned > 0 ? 'positive' : ''}">${xpEarned > 0 ? '+' : ''}${xpEarned}</span>
                </div>
                <div class="retro-stat">
                    <span class="retro-stat-label">Health Change</span>
                    <span class="retro-stat-value ${healthDelta >= 0 ? 'positive' : 'negative'}">${healthDelta >= 0 ? '+' : ''}${healthDelta}%</span>
                </div>
                <div class="retro-stat">
                    <span class="retro-stat-label">Satisfaction</span>
                    <span class="retro-stat-value ${satisfactionDelta >= 0 ? 'positive' : 'negative'}">${satisfactionDelta >= 0 ? '+' : ''}${satisfactionDelta}%</span>
                </div>
                <div class="retro-stat">
                    <span class="retro-stat-label">Tech Debt</span>
                    <span class="retro-stat-value ${debtDelta <= 0 ? 'positive' : 'negative'}">${debtDelta >= 0 ? '+' : ''}${debtDelta}%</span>
                </div>
                <div class="retro-stat">
                    <span class="retro-stat-label">Team Morale</span>
                    <span class="retro-stat-value ${avgMorale >= 70 ? 'positive' : avgMorale >= 40 ? '' : 'negative'}">${avgMorale}%</span>
                </div>
                ${GameState.debtInterestPaid > 0 ? `
                <div class="retro-stat">
                    <span class="retro-stat-label">Debt Interest Paid</span>
                    <span class="retro-stat-value negative">${GameState.debtInterestPaid} pts lost</span>
                </div>` : ''}
            </div>
            ${buildBurndownChart()}
            <div class="retro-horizontal-layout">
                <div class="retro-left-panel">
                    ${GameState.currentSprint < GameState.totalSprints ? `
                    <div class="retro-improvement">
                        <h3 class="retro-improvement-title">🔄 Process Improvement</h3>
                        <p class="retro-improvement-desc">Choose one improvement to apply next sprint:</p>
                        <div class="retro-improvement-options">
                            ${availableImprovements.map(opt => `
                                <button class="retro-buff-btn" data-buff-id="${opt.id}" data-buff-effect='${JSON.stringify(opt.effect)}' data-buff-label="${opt.label}">
                                    <span class="retro-buff-name">${opt.label}</span>
                                    <span class="retro-buff-desc">${opt.desc}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    ${buildLessonsLearnedHTML(generateLessonsLearned())}
                </div>
                <div class="retro-right-panel">
                    <div class="retro-team-skills">
                        <h4 class="retro-skills-title">🎓 Team Growth</h4>
                        <div class="retro-skills-grid">
                            ${getTeamSkillsSummaryHTML()}
                        </div>
                        ${skillGrowthMessages.length > 0 ? `<div class="retro-skills-levelups">${skillGrowthMessages.map(m => `<div class="skill-levelup">🌟 ${m}</div>`).join('')}</div>` : ''}
                    </div>
                </div>
            </div>
            <button class="btn-play-again" id="btn-retro-continue" ${GameState.currentSprint < GameState.totalSprints ? 'disabled' : ''}>
                ${GameState.currentSprint >= GameState.totalSprints ? 'View Final Report' : 'Continue to Sprint ' + (sprintNum + 1)}
            </button>
        </div>
    `;

    modal.innerHTML = retroHTML;
    overlay.classList.remove('hidden');

    // Handle buff selection
    if (GameState.currentSprint < GameState.totalSprints) {
        modal.querySelectorAll('.retro-buff-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove selection from others
                modal.querySelectorAll('.retro-buff-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');

                const effect = JSON.parse(btn.dataset.buffEffect);
                const label = btn.dataset.buffLabel;
                const id = btn.dataset.buffId;

                // Store the buff for next sprint
                GameState.activeBuffs = [{ id, label, effect, duration: 1 }];

                // Apply morale buff immediately if selected
                if (effect.morale) {
                    Object.keys(GameState.teamMorale).forEach(key => {
                        GameState.teamMorale[key] = clamp(GameState.teamMorale[key] + effect.morale, 0, 100);
                    });
                    // Remove morale from the stored effect so it's not double-applied
                    delete GameState.activeBuffs[0].effect.morale;
                }

                // Enable continue button
                document.getElementById('btn-retro-continue').disabled = false;
            });
        });
    }

    document.getElementById('btn-retro-continue').addEventListener('click', () => {
        // Save selected lessons learned
        const checkboxes = document.querySelectorAll('.lesson-checkbox:checked');
        const lessons = generateLessonsLearned();
        checkboxes.forEach(cb => {
            const idx = parseInt(cb.dataset.index);
            if (lessons[idx]) {
                GameState.lessonsLearned.push({
                    sprint: GameState.currentSprint,
                    lesson: lessons[idx].text,
                    category: lessons[idx].category
                });
            }
        });

        overlay.classList.add('hidden');
        restoreModalStructure();
        onComplete();
    }, { once: true });
}

/**
 * Advances the game to the next sprint, or triggers the win condition.
 */
function advanceSprint() {
    if (GameState.currentSprint >= GameState.totalSprints) {
        triggerWin();
        return;
    }

    // Check if product backlog is empty — if so, early win
    if (GameState.productBacklog.length === 0 && GameState.carryOverItems.length === 0) {
        triggerWin();
        return;
    }

    GameState.currentSprint += 1;
    GameState.sprintDays = SPRINT_DURATIONS[GameState.sprintWeeks].days;

    // Return any unworked sprint backlog items to the product backlog
    if (GameState.backlogItems.length > 0) {
        const returnedStories = GameState.backlogItems.map(item => {
            const original = USER_STORIES.find(s => s.id === item.id);
            return original ? { ...original, priority: 'Should' } : null;
        }).filter(Boolean);
        GameState.productBacklog.push(...returnedStories);
        GameState.backlogItems = [];
    }

    // === CARRY-OVER: Return incomplete items to product backlog ===
    if (GameState.carryOverItems.length > 0) {
        const carryStories = GameState.carryOverItems.map(item => {
            const original = USER_STORIES.find(s => s.id === item.id);
            return original ? { ...original, priority: 'Must' } : null;
        }).filter(Boolean);
        GameState.productBacklog.unshift(...carryStories); // Add to front (high priority)
        showToast(`${GameState.carryOverItems.length} incomplete story(ies) carried over to Sprint ${GameState.currentSprint}`, 'warning');
        GameState.carryOverItems = [];
    }

    // Hide planning view, show refinement for next sprint
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('play-area').style.display = 'none';

    showRefinementScreen();

    console.log(`[SprintQuest] Advanced to Sprint ${GameState.currentSprint}`);
}

// ============================================
// LOSS CONDITION – GAME OVER
// ============================================

function triggerGameOver(reason) {
    GameState.gameOver = true;

    // Record sprint in history if not already recorded
    if (!GameState.sprintHistory.find(s => s.sprint === GameState.currentSprint)) {
        GameState.sprintHistory.push({
            sprint: GameState.currentSprint,
            tasksCompleted: GameState.boardItems.length,
            budgetSpent: GameState.sprintStartBudget - GameState.budget,
            xpEarned: GameState.xp - GameState.sprintStartXP,
            healthDelta: GameState.projectHealth - GameState.sprintStartHealth,
            satisfactionDelta: GameState.stakeholderSatisfaction - GameState.sprintStartSatisfaction,
            endHealth: GameState.projectHealth,
            endBudget: GameState.budget,
            endSatisfaction: GameState.stakeholderSatisfaction
        });
    }

    const reasons = {
        budget: {
            title: 'Project Failed — Budget Depleted',
            description: 'Your project has run out of funding. The board has pulled the plug. All remaining work is cancelled and the team is reassigned. Better budget management could have saved this project.'
        },
        health: {
            title: 'Project Failed — Critical Collapse',
            description: 'Project health has reached zero. Accumulated technical debt, poor decisions, and unresolved risks have made the codebase unmaintainable. The project is being scrapped.'
        },
        debt: {
            title: 'Project Failed — Crushed by Technical Debt',
            description: 'Technical debt has reached critical mass. The codebase is so tangled with shortcuts, workarounds, and undocumented hacks that no one can make changes without breaking something else. A full rewrite is needed.'
        }
    };

    const info = reasons[reason];

    setTimeout(() => {
        openModal({
            title: info.title,
            icon: '<span class="event-icon icon-skull"></span>',
            description: info.description,
            choices: [
                {
                    label: 'View Final Report',
                    impact: `Failed at Sprint ${GameState.currentSprint} of ${GameState.totalSprints}`,
                    effect: {}
                }
            ],
            onComplete: () => {
                showEndReport(false);
            }
        });
    }, 100);
}

// ============================================
// WIN CONDITION – PROJECT COMPLETE
// ============================================

function triggerWin() {
    GameState.gameOver = true;

    // Launch confetti celebration!
    launchConfetti();

    setTimeout(() => {
        showEndReport(true);
    }, 300);
}

/**
 * Creates a confetti burst animation on win.
 */
function launchConfetti() {
    const container = document.createElement('div');
    container.className = 'confetti-container';
    document.body.appendChild(container);

    const colors = ['#7c5cfc', '#ff6b9d', '#20c997', '#ffd166', '#ff922b', '#4ea8de', '#a78bfa'];
    const shapes = ['square', 'circle'];

    for (let i = 0; i < 60; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti';
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 8 + 6;
        const isCircle = shapes[Math.floor(Math.random() * shapes.length)] === 'circle';

        piece.style.cssText = `
            left: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${isCircle ? '50%' : '2px'};
            animation-duration: ${Math.random() * 2 + 2}s;
            animation-delay: ${Math.random() * 0.8}s;
        `;
        container.appendChild(piece);
    }

    // Clean up after animation
    setTimeout(() => container.remove(), 5000);
}

// ============================================
// END-OF-GAME REPORT
// Comprehensive performance analysis.
// ============================================

function calculateGrade() {
    const h = GameState.projectHealth;
    const s = GameState.stakeholderSatisfaction;
    const initialBudget = DIFFICULTY_PRESETS[GameState.difficulty].budget;
    const budgetRatio = GameState.budget / initialBudget;
    const avgMorale = Object.values(GameState.teamMorale).reduce((a, b) => a + b, 0) / 4;
    const totalStories = USER_STORIES.length || 1;
    const completionRatio = GameState.completedStories.length / totalStories;

    let bonusPoints = 0;
    if (completionRatio >= 0.8) bonusPoints += 4;
    else if (completionRatio >= 0.6) bonusPoints += 2;

    if (GameState.technicalDebt <= 20) bonusPoints += 3;
    if (budgetRatio >= 0.25) bonusPoints += 2;
    if (GameState.meetingsAttended >= 2) bonusPoints += 1;

    const score = (h * 0.35)
        + (s * 0.25)
        + (budgetRatio * 100 * 0.15)
        + (avgMorale * 0.15)
        + ((100 - GameState.technicalDebt) * 0.1)
        + bonusPoints;
    const maxPoints = 100;
    const gradePoints = Math.max(0, Math.min(maxPoints, Math.round(score)));

    if (score >= 80) return { grade: 'A+', title: 'Agile Champion', gradePoints, maxPoints, bonusPoints };
    if (score >= 65) return { grade: 'A', title: 'Delivery Expert', gradePoints, maxPoints, bonusPoints };
    if (score >= 50) return { grade: 'B', title: 'Competent Manager', gradePoints, maxPoints, bonusPoints };
    if (score >= 35) return { grade: 'C', title: 'Needs Improvement', gradePoints, maxPoints, bonusPoints };
    return { grade: 'D', title: 'Project Survivor', gradePoints, maxPoints, bonusPoints };
}

function analyseDecisions() {
    if (GameState.decisionLog.length === 0) return { best: null, worst: null };

    const scored = GameState.decisionLog.map(entry => {
        let score = 0;
        for (const [key, delta] of Object.entries(entry.effect)) {
            if (key === 'xp') score += delta * 0.5;
            else if (key === 'budget') score += delta / 1000;
            else if (key === 'technicalDebt') score -= delta;
            else score += delta;
        }
        return { ...entry, score };
    });

    scored.sort((a, b) => a.score - b.score);

    return {
        worst: scored[0],
        best: scored[scored.length - 1]
    };
}

function showEndReport(won) {
    const { grade, title, gradePoints, maxPoints, bonusPoints } = calculateGrade();
    const { best, worst } = analyseDecisions();
    const earnedAchievements = checkAchievements();
    const initialBudget = DIFFICULTY_PRESETS[GameState.difficulty].budget;
    const totalStoryPoints = USER_STORIES.reduce((sum, s) => sum + (s.storyPoints || 0), 0);
    const deliveredStoryPoints = GameState.completedStories.reduce((sum, s) => sum + (s.storyPoints || 0), 0);
    const lessonsToShow = GameState.lessonsLearned.length > 0
        ? GameState.lessonsLearned
        : generateLessonsLearned().map(lesson => ({
            sprint: GameState.currentSprint,
            category: lesson.category,
            lesson: lesson.text
        }));

    // Save high score
    saveHighScore(grade, title);

    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');
    modal.classList.add('report-modal');

    // Build achievements HTML
    const achievementsHTML = ACHIEVEMENTS.map(a => {
        const earned = earnedAchievements.includes(a.id);
        const iconClass = earned ? `ach-icon ach-${a.icon}` : 'ach-icon ach-locked';
        return `<div class="achievement ${earned ? 'achievement-earned' : 'achievement-locked'}">
            <span class="achievement-icon"><span class="${iconClass}"></span></span>
            <div class="achievement-info">
                <strong>${a.title}</strong>
                <span>${a.desc}</span>
            </div>
        </div>`;
    }).join('');

    // Build sprint history HTML
    const historyHTML = GameState.sprintHistory.map(s => `
        <div class="history-sprint">
            <div class="history-sprint-header">Sprint ${s.sprint}</div>
            <div class="history-sprint-stats">
                <span>Tasks: ${s.tasksCompleted}</span>
                <span>Budget: -${formatCurrency(s.budgetSpent)}</span>
                <span>XP: +${s.xpEarned}</span>
                <span class="${s.healthDelta >= 0 ? 'positive' : 'negative'}">Health: ${s.healthDelta >= 0 ? '+' : ''}${s.healthDelta}%</span>
            </div>
        </div>
    `).join('');

    // Build burndown chart HTML
    const burndownHTML = GameState.sprintHistory.map(s => {
        const healthPct = s.endHealth;
        const budgetPct = Math.round((s.endBudget / initialBudget) * 100);
        const satPct = s.endSatisfaction;
        return `
        <div class="burndown-row">
            <span class="burndown-label">S${s.sprint}</span>
            <div class="burndown-bars">
                <div class="burndown-bar burndown-health" style="width: ${healthPct}%;" title="Health: ${healthPct}%"></div>
                <div class="burndown-bar burndown-budget" style="width: ${budgetPct}%;" title="Budget: ${budgetPct}%"></div>
                <div class="burndown-bar burndown-satisfaction" style="width: ${satPct}%;" title="Satisfaction: ${satPct}%"></div>
            </div>
        </div>`;
    }).join('');

    const reportHTML = `
        <div class="report">
            <div class="report-header ${won ? 'report-win' : 'report-loss'}">
                <span class="report-icon"><span class="result-icon ${won ? 'result-win' : 'result-loss'}"></span></span>
                <h2 class="report-title">${won ? 'Project Complete!' : 'Project Failed'}</h2>
                <p class="report-subtitle">${title}</p>
                <p class="report-difficulty">Difficulty: ${DIFFICULTY_PRESETS[GameState.difficulty].label}</p>
            </div>

            <div class="report-grade">
                <span class="grade-letter">${grade}</span>
                <p class="grade-points">${gradePoints} out of ${maxPoints} grading points</p>
            </div>

            <div class="report-stats">
                <div class="report-stat">
                    <span class="report-stat-label">Final XP</span>
                    <span class="report-stat-value">${GameState.xp.toLocaleString()}</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Points Score</span>
                    <span class="report-stat-value">${gradePoints} out of ${maxPoints}</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Bonus Points</span>
                    <span class="report-stat-value">+${bonusPoints}</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Story Points</span>
                    <span class="report-stat-value">${deliveredStoryPoints} out of ${totalStoryPoints}</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Remaining Budget</span>
                    <span class="report-stat-value">${formatCurrency(GameState.budget)}</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Project Health</span>
                    <span class="report-stat-value">${GameState.projectHealth}%</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Technical Debt</span>
                    <span class="report-stat-value">${GameState.technicalDebt}%</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Team Morale</span>
                    <span class="report-stat-value">${Math.round(Object.values(GameState.teamMorale).reduce((a, b) => a + b, 0) / 4)}%</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Satisfaction</span>
                    <span class="report-stat-value">${GameState.stakeholderSatisfaction}%</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Sprints Completed</span>
                    <span class="report-stat-value">${won ? GameState.totalSprints : GameState.currentSprint - 1} / ${GameState.totalSprints}</span>
                </div>
                <div class="report-stat">
                    <span class="report-stat-label">Meetings Attended</span>
                    <span class="report-stat-value">${GameState.meetingsAttended}</span>
                </div>
            </div>

            ${GameState.sprintHistory.length > 0 ? `
            <div class="report-section">
                <h3>Sprint Timeline</h3>
                <div class="sprint-history">${historyHTML}</div>
            </div>` : ''}

            ${GameState.sprintHistory.length > 0 ? `
            <div class="report-section">
                <h3>Project Burndown</h3>
                <div class="burndown-legend">
                    <span class="legend-item"><span class="legend-dot legend-health"></span>Health</span>
                    <span class="legend-item"><span class="legend-dot legend-budget"></span>Budget</span>
                    <span class="legend-item"><span class="legend-dot legend-satisfaction"></span>Satisfaction</span>
                </div>
                <div class="burndown-chart">${burndownHTML}</div>
            </div>` : ''}

            ${GameState.decisionLog.length > 0 ? `
            <div class="report-decisions">
                <h3>Decision Analysis</h3>
                ${best ? `
                <div class="decision-item decision-best">
                    <span class="decision-badge">Best Decision</span>
                    <strong>Sprint ${best.sprint} — ${best.event}</strong>
                    <p>"${best.choice}"</p>
                </div>` : ''}
                ${worst ? `
                <div class="decision-item decision-worst">
                    <span class="decision-badge">Worst Decision</span>
                    <strong>Sprint ${worst.sprint} — ${worst.event}</strong>
                    <p>"${worst.choice}"</p>
                </div>` : ''}
            </div>` : ''}

            <div class="report-section">
                <h3>Achievements (${earnedAchievements.length}/${ACHIEVEMENTS.length})</h3>
                <div class="achievements-grid">${achievementsHTML}</div>
            </div>

            ${GameState.changeLog.length > 0 ? `
            <div class="report-section">
                <h3>📋 Change Log</h3>
                <div class="report-change-log">
                    ${GameState.changeLog.map(c => `
                        <div class="report-change-item report-change-${c.decision}">
                            <span class="report-change-badge">${c.decision === 'approved' ? '✓' : c.decision === 'deferred' ? '⏳' : '✗'} ${c.decision}</span>
                            <strong>${c.title}</strong>
                            <span class="report-change-sprint">Sprint ${c.sprint}</span>
                        </div>
                    `).join('')}
                </div>
            </div>` : ''}

            ${lessonsToShow.length > 0 ? `
            <div class="report-section">
                <h3>📝 Lessons Learned Log</h3>
                <div class="report-lessons-log">
                    ${lessonsToShow.map(l => `
                        <div class="report-lesson-item">
                            <span class="report-lesson-sprint">S${l.sprint}</span>
                            <span class="report-lesson-category">${l.category}</span>
                            <span class="report-lesson-text">${l.lesson}</span>
                        </div>
                    `).join('')}
                </div>
            </div>` : ''}

            ${GameState.projectCharter ? `
            <div class="report-section">
                <h3>📜 Charter Compliance</h3>
                <div class="report-charter-check">
                    ${GameState.projectCharter.successCriteria.map(c => {
                        let met = false;
                        if (c === 'on-time') met = true; // completed all sprints
                        if (c === 'under-budget') met = GameState.budget >= DIFFICULTY_PRESETS[GameState.difficulty].budget * 0.2;
                        if (c === 'quality') met = GameState.technicalDebt < 30;
                        if (c === 'satisfaction') met = GameState.stakeholderSatisfaction >= 80;
                        if (c === 'velocity') met = GameState.sprintHistory.every(s => (s.pointsCompleted / (s.pointsCommitted || 1)) >= 0.8);
                        return `<div class="charter-criterion ${met ? 'charter-met' : 'charter-missed'}"><span>${met ? '✅' : '❌'}</span> ${c.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</div>`;
                    }).join('')}
                </div>
            </div>` : ''}

            <button class="btn-play-again" onclick="location.reload()">Play Again</button>
        </div>
    `;

    modal.innerHTML = reportHTML;
    overlay.classList.remove('hidden');

    setStatus(won ? 'Congratulations — project delivered!' : 'Game Over — better luck next time.');
}

// ============================================
// HIGH SCORES (LocalStorage)
// ============================================

function saveHighScore(grade, title) {
    try {
        const scores = JSON.parse(localStorage.getItem('sprintquest-scores') || '[]');
        scores.push({
            grade,
            title,
            xp: GameState.xp,
            difficulty: DIFFICULTY_PRESETS[GameState.difficulty].label,
            date: new Date().toLocaleDateString()
        });
        // Sort by grade quality
        const gradeOrder = { 'A+': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 1 };
        scores.sort((a, b) => (gradeOrder[b.grade] || 0) - (gradeOrder[a.grade] || 0));
        localStorage.setItem('sprintquest-scores', JSON.stringify(scores.slice(0, 10)));
    } catch (e) {
        console.warn('[SprintQuest] Could not save high score:', e);
    }
}

function loadHighScores() {
    try {
        return JSON.parse(localStorage.getItem('sprintquest-scores') || '[]');
    } catch (e) {
        return [];
    }
}

// ============================================
// STAKEHOLDER MEETING
// ============================================

function openStakeholderMeeting() {
    if (GameState.gameOver) return;

    const dialogue = STAKEHOLDER_DIALOGUES[Math.floor(Math.random() * STAKEHOLDER_DIALOGUES.length)];
    GameState.meetingsAttended++;

    openModal({
        title: dialogue.title,
        icon: dialogue.icon,
        image: dialogue.image || '',
        description: dialogue.description,
        choices: dialogue.choices,
        onComplete: (choice) => {
            GameState.decisionLog.push({
                sprint: GameState.currentSprint,
                event: dialogue.title,
                choice: choice.label,
                impact: choice.impact,
                effect: choice.effect
            });

            showToast(`Meeting concluded — "${dialogue.title}".`, 'info');
            setStatus(`Meeting concluded — "${dialogue.title}".`);
        }
    });
}

// ============================================
// PROJECT DASHBOARD
// Jira-like overview with charts and progress bars
// ============================================

function openProjectDashboard() {
    const overlay = document.getElementById('project-dashboard-overlay');
    overlay.classList.remove('hidden');
    renderProjectDashboard();
}

function closeProjectDashboard() {
    const overlay = document.getElementById('project-dashboard-overlay');
    overlay.classList.add('hidden');
}

function renderProjectDashboard() {
    const totalStories = USER_STORIES.length;
    const totalPoints = USER_STORIES.reduce((sum, s) => sum + s.storyPoints, 0);
    const completedCount = GameState.completedStories.length;
    const completedPoints = GameState.completedStories.reduce((sum, s) => sum + (s.storyPoints || 0), 0);
    const progressPct = totalStories > 0 ? Math.round((completedCount / totalStories) * 100) : 0;
    const initialBudget = DIFFICULTY_PRESETS[GameState.difficulty].budget;
    const budgetUsedPct = Math.round(((initialBudget - GameState.budget) / initialBudget) * 100);
    const budgetRemainingPct = Math.max(0, 100 - budgetUsedPct);

    // Overall Progress Circle
    const circle = document.getElementById('pd-circle-fill');
    const circumference = 2 * Math.PI * 52; // r=52
    const offset = circumference - (progressPct / 100) * circumference;
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = offset;
    document.getElementById('pd-progress-pct').textContent = `${progressPct}%`;

    // Progress details
    document.getElementById('pd-stories-done').textContent = `${completedCount} / ${totalStories}`;
    document.getElementById('pd-points-done').textContent = `${completedPoints} / ${totalPoints}`;
    document.getElementById('pd-sprint-info').textContent = `${GameState.currentSprint} / ${GameState.totalSprints}`;
    document.getElementById('pd-budget-used').textContent = `${budgetUsedPct}%`;

    // Kanban Board
    renderKanbanBoard();

    // Metrics Bars
    document.getElementById('pd-health-val').textContent = `${GameState.projectHealth}%`;
    document.getElementById('pd-bar-health').style.width = `${GameState.projectHealth}%`;

    document.getElementById('pd-satisfaction-val').textContent = `${GameState.stakeholderSatisfaction}%`;
    document.getElementById('pd-bar-satisfaction').style.width = `${GameState.stakeholderSatisfaction}%`;

    document.getElementById('pd-debt-val').textContent = `${GameState.technicalDebt}%`;
    document.getElementById('pd-bar-debt').style.width = `${GameState.technicalDebt}%`;

    document.getElementById('pd-budget-val').textContent = formatCurrency(GameState.budget);
    document.getElementById('pd-bar-budget').style.width = `${budgetRemainingPct}%`;

    const avgMorale = Math.round(Object.values(GameState.teamMorale).reduce((a, b) => a + b, 0) / 4);
    document.getElementById('pd-morale-val').textContent = `${avgMorale}%`;
    document.getElementById('pd-bar-morale').style.width = `${avgMorale}%`;

    // Sprint Velocity Chart
    renderVelocityChart();

    // Category Breakdown
    renderCategoryBreakdown();

    // Team Morale
    renderTeamMorale();
}

function renderKanbanBoard() {
    const backlogCol = document.getElementById('pd-kanban-backlog');
    const progressCol = document.getElementById('pd-kanban-progress');
    const doneCol = document.getElementById('pd-kanban-done');

    // Backlog = stories still in product backlog
    const backlogStories = GameState.productBacklog;
    // In Progress = stories in current sprint (backlog + board items)
    const inProgressStories = [...GameState.backlogItems, ...GameState.boardItems];
    // Done = completed stories
    const doneStories = GameState.completedStories;

    document.getElementById('pd-backlog-count').textContent = backlogStories.length;
    document.getElementById('pd-progress-count').textContent = inProgressStories.length;
    document.getElementById('pd-done-count').textContent = doneStories.length;

    backlogCol.innerHTML = backlogStories.length === 0
        ? '<div class="pd-kanban-empty">No items</div>'
        : backlogStories.map(s => `
            <div class="pd-kanban-card">
                <span class="pd-card-title">${s.title}</span>
                <div class="pd-card-meta">
                    <span class="pd-card-tag pd-tag-${s.category.toLowerCase()}">${s.category}</span>
                    <span class="pd-card-points">${s.storyPoints} pts</span>
                </div>
            </div>
        `).join('');

    progressCol.innerHTML = inProgressStories.length === 0
        ? '<div class="pd-kanban-empty">No items</div>'
        : inProgressStories.map(s => `
            <div class="pd-kanban-card pd-card-active">
                <span class="pd-card-title">${s.title}</span>
                <div class="pd-card-meta">
                    <span class="pd-card-tag pd-tag-${(s.category || '').toLowerCase()}">${s.category || ''}</span>
                    <span class="pd-card-points">${s.storyPoints || ''} pts</span>
                </div>
            </div>
        `).join('');

    doneCol.innerHTML = doneStories.length === 0
        ? '<div class="pd-kanban-empty">No items</div>'
        : doneStories.map(s => `
            <div class="pd-kanban-card pd-card-done">
                <span class="pd-card-title">${s.title}</span>
                <div class="pd-card-meta">
                    <span class="pd-card-tag pd-tag-${(s.category || '').toLowerCase()}">${s.category || ''}</span>
                    <span class="pd-card-points">${s.storyPoints || ''} pts</span>
                </div>
            </div>
        `).join('');
}

function renderVelocityChart() {
    const container = document.getElementById('pd-velocity-chart');

    if (GameState.sprintHistory.length === 0) {
        container.innerHTML = '<div class="pd-chart-empty">Complete a sprint to see velocity data</div>';
        return;
    }

    const maxPoints = Math.max(...GameState.sprintHistory.map(s => s.pointsCompleted || s.tasksCompleted * 5), 1);

    container.innerHTML = `
        <div class="pd-velocity-chart-inner">
            <div class="pd-velocity-bars">
                ${GameState.sprintHistory.map(s => {
                    const pts = s.pointsCompleted || s.tasksCompleted * 5;
                    const heightPct = (pts / maxPoints) * 100;
                    const debt = s.endDebt || 0;
                    const debtClass = debt > 40 ? 'pd-bar-high-debt' : debt > 20 ? 'pd-bar-mid-debt' : '';
                    return `
                        <div class="pd-velocity-bar-wrapper">
                            <div class="pd-velocity-bar ${debtClass}" style="height: ${heightPct}%">
                                <span class="pd-velocity-value">${pts}</span>
                            </div>
                            <span class="pd-velocity-label">S${s.sprint}</span>
                        </div>
                    `;
                }).join('')}
                ${Array.from({ length: GameState.totalSprints - GameState.sprintHistory.length }, (_, i) => `
                    <div class="pd-velocity-bar-wrapper">
                        <div class="pd-velocity-bar pd-bar-future" style="height: 0%">
                            <span class="pd-velocity-value">-</span>
                        </div>
                        <span class="pd-velocity-label">S${GameState.sprintHistory.length + i + 1}</span>
                    </div>
                `).join('')}
            </div>
            <div class="pd-velocity-debt-row">
                ${GameState.sprintHistory.map(s => {
                    const debt = s.endDebt || 0;
                    const color = debt > 40 ? 'var(--color-danger)' : debt > 20 ? 'var(--color-warning)' : 'var(--color-teal)';
                    return `<span class="pd-debt-indicator" style="color: ${color}">🔧${debt}%</span>`;
                }).join('')}
                ${Array.from({ length: GameState.totalSprints - GameState.sprintHistory.length }, () =>
                    '<span class="pd-debt-indicator" style="color: var(--color-text-muted)">—</span>'
                ).join('')}
            </div>
        </div>
        <div class="pd-velocity-legend">
            <span class="pd-legend-item"><span class="pd-legend-dot pd-dot-velocity"></span> Story Points</span>
            <span class="pd-legend-item"><span class="pd-legend-dot pd-dot-debt"></span> Tech Debt</span>
            ${GameState.sprintHistory.length >= 2 && GameState.sprintHistory[GameState.sprintHistory.length - 1].pointsCompleted < GameState.sprintHistory[0].pointsCompleted
                ? '<span class="pd-velocity-warning">⚠️ Velocity declining — tech debt is slowing you down!</span>'
                : ''}
        </div>
    `;
}

function renderCategoryBreakdown() {
    const container = document.getElementById('pd-category-grid');
    const categories = {};

    USER_STORIES.forEach(s => {
        if (!categories[s.category]) {
            categories[s.category] = { total: 0, done: 0 };
        }
        categories[s.category].total++;
    });

    GameState.completedStories.forEach(s => {
        const cat = s.category || 'Other';
        if (categories[cat]) {
            categories[cat].done++;
        }
    });

    const categoryColors = {
        'Security': '#ff6b9d',
        'Backend': '#7c5cfc',
        'Frontend': '#20c997',
        'Quality': '#ff922b',
        'DevOps': '#4ea8de',
        'Delivery': '#ffd166'
    };

    container.innerHTML = Object.entries(categories).map(([cat, data]) => {
        const pct = data.total > 0 ? Math.round((data.done / data.total) * 100) : 0;
        const color = categoryColors[cat] || '#7c5cfc';
        return `
            <div class="pd-category-card">
                <div class="pd-category-header">
                    <span class="pd-category-name" style="color: ${color}">${cat}</span>
                    <span class="pd-category-pct">${pct}%</span>
                </div>
                <div class="pd-bar-track">
                    <div class="pd-bar-fill" style="width: ${pct}%; background: ${color}"></div>
                </div>
                <span class="pd-category-count">${data.done} / ${data.total} stories</span>
            </div>
        `;
    }).join('');
}

function renderTeamMorale() {
    const container = document.getElementById('pd-team-grid');
    const members = TEAM_MEMBERS.filter(m => m.id !== 'pm');

    container.innerHTML = members.map(member => {
        const morale = GameState.teamMorale[member.id] || 100;
        const moraleColor = morale >= 70 ? '#20c997' : morale >= 40 ? '#ff922b' : '#ff5252';
        return `
            <div class="pd-team-card">
                <div class="pd-team-avatar ${member.charClass}"><i></i></div>
                <div class="pd-team-info">
                    <span class="pd-team-name">${member.name}</span>
                    <span class="pd-team-role">${member.role}</span>
                </div>
                <div class="pd-team-morale-bar">
                    <div class="pd-bar-track">
                        <div class="pd-bar-fill" style="width: ${morale}%; background: ${moraleColor}"></div>
                    </div>
                    <span class="pd-team-morale-val">${morale}%</span>
                </div>
            </div>
        `;
    }).join('');
}

// Start the game when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);

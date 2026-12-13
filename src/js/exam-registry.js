// Exam Registry - Central registry of all available practice exams
// This file maintains the list of available exams for the multi-exam platform

const examRegistry = {
    'capa-v1.0': {
        id: 'capa-v1.0',
        name: 'CAPA - Certified Argo Project Associate',
        description: 'Practice exam for the Certified Argo Project Associate certification covering Argo CD, Argo Workflows, Argo Events, and Argo Rollouts.',
        file: 'exams/capa-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 100,
        practiceQuestionsNote: '100 practice questions in this platform',
        passingScore: 75,
        topics: ['Argo CD', 'Argo Workflows', 'Argo Events', 'Argo Rollouts', 'GitOps Fundamentals', 'Kubernetes Integration'],
        difficulty: 'Intermediate to Advanced',
        lastUpdated: '2025-11-02'
    },
    'cgoa-v1.0': {
        id: 'cgoa-v1.0',
        name: 'CGOA - Certified GitOps Associate',
        description: 'Practice exam for the Certified GitOps Associate certification covering GitOps principles, practices, tools, and implementation strategies.',
        file: 'exams/cgoa-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 50,
        practiceQuestionsNote: '50 practice questions in this platform',
        passingScore: 75,
        topics: ['GitOps Fundamentals', 'Git & Version Control', 'CI/CD Integration', 'GitOps Tools', 'Security & Compliance', 'Monitoring & Observability'],
        difficulty: 'Intermediate',
        lastUpdated: '2025-11-02'
    },
    'ddf-v1.0': {
        id: 'ddf-v1.0',
        name: 'DDF - Datadog Fundamentals',
        description: 'Comprehensive practice exam for Datadog Fundamentals covering core computing concepts, Agent setup, integrations, data collection, troubleshooting, visualization, and monitor fundamentals.',
        file: 'exams/ddf-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 75,
        practiceQuestionsNote: '75 practice questions in this platform',
        passingScore: 70,
        topics: ['Essential Concepts', 'Agent Installation & Configuration', 'Networking & Data Collection', 'Troubleshooting Datadog', 'Data Visualization & Utilization', 'Monitors, Alerts & API Access'],
        difficulty: 'Beginner to Intermediate',
        lastUpdated: '2026-02-26'
    },
    'cba-v1.0': {
        id: 'cba-v1.0',
        name: 'CBA - Certified Backstage Associate',
        description: 'Practice exam for the Certified Backstage Associate certification covering Backstage Development Workflow, Infrastructure, Software Catalog, and Customizing Backstage.',
        file: 'exams/cba-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 60,
        practiceQuestionsNote: '60 practice questions in this platform',
        passingScore: 75,
        topics: ['Backstage Development Workflow', 'Backstage Infrastructure', 'Backstage Catalog', 'Customizing Backstage'],
        difficulty: 'Intermediate',
        lastUpdated: '2026-05-30'
    },
    'cca-v1.0': {
        id: 'cca-v1.0',
        name: 'CCA - Cilium Certified Associate',
        description: 'Practice exam for the Cilium Certified Associate certification covering installation and configuration, architecture, network policy, service mesh, network observability, Cluster Mesh, eBPF, and BGP and external networking.',
        file: 'exams/cca-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 100,
        practiceQuestionsNote: '100 practice questions in this platform',
        passingScore: 75,
        topics: ['Installation and Configuration', 'Architecture', 'Network Policy', 'Service Mesh', 'Network Observability', 'Cluster Mesh', 'eBPF', 'BGP and External Networking'],
        difficulty: 'Intermediate',
        lastUpdated: '2026-12-13'
    },
    'otca-v1.0': {
        id: 'otca-v1.0',
        name: 'OTCA - OpenTelemetry Certified Associate',
        description: 'Practice exam for the OpenTelemetry Certified Associate certification covering fundamentals of observability, the OpenTelemetry API and SDK, the OpenTelemetry Collector, and maintaining and debugging observability pipelines.',
        file: 'exams/otca-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 100,
        practiceQuestionsNote: '100 practice questions in this platform',
        passingScore: 75,
        topics: ['Fundamentals of Observability', 'The OpenTelemetry API and SDK', 'The OpenTelemetry Collector', 'Maintaining and Debugging Observability Pipelines'],
        difficulty: 'Beginner to Intermediate',
        lastUpdated: '2026-07-24'
    },
    'pca-v1.0': {
        id: 'pca-v1.0',
        name: 'PCA - Prometheus Certified Associate',
        description: 'Practice exam for the Prometheus Certified Associate certification covering observability concepts, Prometheus fundamentals, PromQL, instrumentation and exporters, and alerting and dashboarding.',
        file: 'exams/pca-exam-v1.0.js',
        version: '1.0',
        totalQuestions: 100,
        practiceQuestionsNote: '100 practice questions in this platform',
        passingScore: 75,
        topics: ['Observability Concepts', 'Prometheus Fundamentals', 'PromQL', 'Instrumentation and Exporters', 'Alerting & Dashboarding'],
        difficulty: 'Beginner to Intermediate',
        lastUpdated: '2026-06-13'
    }
};

// Helper functions for exam registry management
function getAvailableExams() {
    return Object.values(examRegistry);
}

function getExamById(examId) {
    return examRegistry[examId] || null;
}

function getExamsByDifficulty(difficulty) {
    return Object.values(examRegistry).filter(exam => 
        exam.difficulty.toLowerCase().includes(difficulty.toLowerCase())
    );
}

function getExamsByTopic(topic) {
    return Object.values(examRegistry).filter(exam => 
        exam.topics.some(examTopic => 
            examTopic.toLowerCase().includes(topic.toLowerCase())
        )
    );
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        examRegistry, 
        getAvailableExams, 
        getExamById, 
        getExamsByDifficulty, 
        getExamsByTopic 
    };
}

// Make registry globally accessible for dynamic loading
window.examRegistry = examRegistry;
window.getAvailableExams = getAvailableExams;
window.getExamById = getExamById;
window.getExamsByDifficulty = getExamsByDifficulty;
window.getExamsByTopic = getExamsByTopic;
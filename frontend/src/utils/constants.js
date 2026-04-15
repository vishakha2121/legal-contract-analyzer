export const RISK_LEVELS = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high'
};

export const getRiskColor = (level) => {
    switch (level) {
        case RISK_LEVELS.LOW: return '#22c55e';
        case RISK_LEVELS.MEDIUM: return '#eab308';
        case RISK_LEVELS.HIGH: return '#ef4444';
        default: return '#6b7280';
    }
};

export const getRiskBadge = (level) => {
    switch (level) {
        case RISK_LEVELS.LOW:
            return { label: 'Low Risk', bg: 'bg-green-100', text: 'text-green-800' };
        case RISK_LEVELS.MEDIUM:
            return { label: 'Medium Risk', bg: 'bg-yellow-100', text: 'text-yellow-800' };
        case RISK_LEVELS.HIGH:
            return { label: 'High Risk', bg: 'bg-red-100', text: 'text-red-800' };
        default:
            return { label: 'Unknown', bg: 'bg-gray-100', text: 'text-gray-800' };
    }
};

export const CLAUSE_TYPES = [
    'Indemnification', 'Termination', 'Limitation of Liability', 'Confidentiality',
    'Governing Law', 'Force Majeure', 'Payment Terms', 'Intellectual Property',
    'Warranty', 'Non-compete'
];
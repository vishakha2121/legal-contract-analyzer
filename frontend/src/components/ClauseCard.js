import React, { useState } from 'react';
import SuggestionModal from './SuggestionModal';
import { getRiskColor, getRiskBadge } from '../utils/constants';
import { FiAlertCircle, FiThumbsUp, FiInfo } from 'react-icons/fi';

const ClauseCard = ({ clause, fileId, clauseIndex }) => {
    const [showModal, setShowModal] = useState(false);
    const riskLevel = clause.risk_level || 'low';
    const riskColor = getRiskColor(riskLevel);
    const riskBadge = getRiskBadge(riskLevel);
    const RiskIcon = riskLevel === 'high' ? FiAlertCircle : (riskLevel === 'medium' ? FiInfo : FiThumbsUp);

    return (
        <div className="glass card-hover p-5 rounded-xl transition-all">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-white">{clause.clause_name}</h3>
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${riskBadge.bg} ${riskBadge.text}`}>
                    <RiskIcon size={14} />
                    <span>{riskBadge.label}</span>
                </div>
            </div>
            <p className="text-white/80 text-sm mb-4 leading-relaxed whitespace-pre-wrap max-h-32 overflow-y-auto">
                {clause.clause_text}
            </p>
            {clause.risk_reason && (
                <div className="bg-black/20 rounded-lg p-2 mb-3 text-xs text-white/70 flex items-start gap-2">
                    <FiAlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                    <span>{clause.risk_reason}</span>
                </div>
            )}
            <button
                onClick={() => setShowModal(true)}
                className="mt-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all"
            >
                ✨ Suggest Improvement
            </button>
            <SuggestionModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                fileId={fileId}
                clauseIndex={clauseIndex}
                clauseName={clause.clause_name}
                clauseText={clause.clause_text}
            />
        </div>
    );
};

export default ClauseCard;
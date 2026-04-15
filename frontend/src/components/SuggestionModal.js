import React, { useState, useEffect } from 'react';
import axios from '../services/api';
import { toast } from 'react-toastify';
import { FiX, FiCopy, FiCheck } from 'react-icons/fi';
import LoadingSpinner from './LoadingSpinner';

const SuggestionModal = ({ isOpen, onClose, fileId, clauseIndex, clauseName, clauseText }) => {
    const [improvedText, setImprovedText] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (isOpen && !improvedText) {
            fetchSuggestion();
        }
    }, [isOpen]);

    const fetchSuggestion = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`/suggest/${fileId}/${clauseIndex}`);
            setImprovedText(response.data.improved_text);
        } catch (error) {
            toast.error('Failed to get suggestion');
            onClose();
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(improvedText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeInUp">
            <div className="glass rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl">
                <div className="flex justify-between items-center p-5 border-b border-white/20">
                    <h3 className="text-xl font-bold text-white">✨ Improved Suggestion</h3>
                    <button onClick={onClose} className="text-white/70 hover:text-white">
                        <FiX size={24} />
                    </button>
                </div>
                <div className="p-5">
                    <p className="text-white/70 text-sm mb-2">Original clause:</p>
                    <div className="bg-black/30 rounded-xl p-3 text-white/80 text-sm mb-5 max-h-40 overflow-y-auto">
                        {clauseText}
                    </div>

                    <p className="text-white/70 text-sm mb-2">AI‑generated improvement:</p>
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-4 text-white text-sm leading-relaxed border border-white/20">
                            {improvedText}
                        </div>
                    )}

                    {improvedText && !loading && (
                        <button
                            onClick={handleCopy}
                            className="mt-4 flex items-center gap-2 text-white/80 hover:text-white transition"
                        >
                            {copied ? <FiCheck /> : <FiCopy />}
                            {copied ? 'Copied!' : 'Copy to clipboard'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SuggestionModal;
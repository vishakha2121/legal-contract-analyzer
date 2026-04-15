import React, { useEffect, useState } from 'react';
import axios from '../services/api';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatters';
import { FiClock } from 'react-icons/fi';

const HistorySidebar = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await axios.get('/history');
            setHistory(response.data);
        } catch (error) {
            console.error('Failed to load history');
        }
    };

    return (
        <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FiClock /> Recent Analyses
            </h3>
            {history.length === 0 ? (
                <p className="text-white/50 text-sm">No history yet. Upload your first contract!</p>
            ) : (
                <ul className="space-y-2 max-h-80 overflow-y-auto">
                    {history.map(item => (
                        <li key={item.id}>
                            <Link
                                to={`/analysis/${item.id}`}
                                className="block bg-white/10 hover:bg-white/20 rounded-lg p-3 transition"
                            >
                                <p className="text-white font-medium truncate">{item.filename}</p>
                                <p className="text-white/50 text-xs mt-1">{formatDate(item.uploaded_at)}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default HistorySidebar;
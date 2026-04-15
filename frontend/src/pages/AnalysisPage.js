import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../services/api';
import ClauseList from '../components/ClauseList';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { FiBarChart2 } from 'react-icons/fi';

const AnalysisPage = () => {
    const { fileId } = useParams();
    const [clauses, setClauses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fileInfo, setFileInfo] = useState(null);

    useEffect(() => {
        fetchAnalysis();
    }, [fileId]);

    const fetchAnalysis = async () => {
        try {
            const response = await axios.get(`/analyze/${fileId}`);
            setClauses(response.data.clauses);
            setFileInfo({ id: response.data.file_id, total: response.data.total_clauses });
        } catch (error) {
            toast.error('Failed to analyze contract');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="animate-fadeInUp">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white">Contract Analysis</h2>
                <p className="text-white/70 mt-2 flex items-center justify-center gap-2">
                    <FiBarChart2 /> Total clauses extracted: {fileInfo?.total}
                </p>
            </div>
            <ClauseList clauses={clauses} fileId={fileId} />
        </div>
    );
};

export default AnalysisPage;
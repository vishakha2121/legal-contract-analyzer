import React, { useState } from 'react';
import UploadArea from '../components/UploadArea';
import axios from '../services/api';
import CompareView from '../components/CompareView';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { FiGitMerge } from 'react-icons/fi';

const ComparePage = () => {
    const [fileId1, setFileId1] = useState(null);
    const [fileId2, setFileId2] = useState(null);
    const [comparison, setComparison] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCompare = async () => {
        if (!fileId1 || !fileId2) {
            toast.warning('Please upload both contracts first');
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post('/compare', {
                file_id_1: fileId1,
                file_id_2: fileId2
            });
            setComparison(response.data);
            toast.success('Comparison complete!');
        } catch (error) {
            toast.error('Comparison failed');
        } finally {
            setLoading(false);
        }
    };

    const onUploadComplete = (fileId, slot) => {
        if (slot === 1) setFileId1(fileId);
        else setFileId2(fileId);
        toast.success(`Contract ${slot} uploaded`);
    };

    return (
        <div className="animate-fadeInUp">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white">Compare Contracts</h2>
                <p className="text-white/70 mt-2">Upload two contracts to see differences side by side</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="glass p-5">
                    <h3 className="text-white font-semibold text-lg mb-3">📄 Contract A</h3>
                    <UploadArea onUploadComplete={(id) => onUploadComplete(id, 1)} />
                    {fileId1 && <p className="text-green-300 mt-2 text-sm">✓ Uploaded (ID: {fileId1})</p>}
                </div>
                <div className="glass p-5">
                    <h3 className="text-white font-semibold text-lg mb-3">📄 Contract B</h3>
                    <UploadArea onUploadComplete={(id) => onUploadComplete(id, 2)} />
                    {fileId2 && <p className="text-green-300 mt-2 text-sm">✓ Uploaded (ID: {fileId2})</p>}
                </div>
            </div>

            <div className="flex justify-center">
                <button
                    onClick={handleCompare}
                    disabled={!fileId1 || !fileId2 || loading}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl font-bold text-lg flex items-center gap-2 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <FiGitMerge /> {loading ? <LoadingSpinner /> : 'Compare Now'}
                </button>
            </div>

            {comparison && (
                <div className="mt-10 glass p-6 rounded-xl">
                    <h3 className="text-2xl font-bold text-white mb-4">Comparison Results</h3>
                    <CompareView comparison={comparison} />
                </div>
            )}
        </div>
    );
};

export default ComparePage;
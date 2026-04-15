import React from 'react';
import UploadArea from '../components/UploadArea';
import HistorySidebar from '../components/HistorySidebar';
import { FiBarChart2, FiShield, FiZap } from 'react-icons/fi';

const Dashboard = () => {
    return (
        <div className="animate-fadeInUp">
            {/* Hero Section */}
            <div className="text-center mb-12">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                    AI-Powered <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">Legal Analysis</span>
                </h1>
                <p className="text-white/80 text-lg max-w-2xl mx-auto">
                    Upload any contract, and let AI extract clauses, detect risks, and suggest improvements in seconds.
                </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="glass p-6 text-center card-hover">
                    <FiBarChart2 className="text-4xl text-yellow-300 mx-auto mb-3" />
                    <h3 className="text-white font-semibold text-lg">Clause Extraction</h3>
                    <p className="text-white/70 text-sm">Automatically identifies legal clauses</p>
                </div>
                <div className="glass p-6 text-center card-hover">
                    <FiShield className="text-4xl text-green-300 mx-auto mb-3" />
                    <h3 className="text-white font-semibold text-lg">Risk Detection</h3>
                    <p className="text-white/70 text-sm">Highlights risky clauses with reasons</p>
                </div>
                <div className="glass p-6 text-center card-hover">
                    <FiZap className="text-4xl text-blue-300 mx-auto mb-3" />
                    <h3 className="text-white font-semibold text-lg">AI Suggestions</h3>
                    <p className="text-white/70 text-sm">Get improved legal wording instantly</p>
                </div>
            </div>

            {/* Upload + History Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="glass p-6">
                        <h2 className="text-2xl font-bold text-white mb-4">Upload Contract</h2>
                        <UploadArea />
                    </div>
                </div>
                <div className="glass p-6">
                    <HistorySidebar />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
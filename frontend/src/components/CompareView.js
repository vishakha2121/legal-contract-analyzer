import React from 'react';
import { FiXCircle, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';

const CompareView = ({ comparison }) => {
    if (!comparison) return <p className="text-white/70">No comparison data</p>;

    const { only_in_a, only_in_b, different } = comparison;

    return (
        <div className="space-y-6">
            {only_in_a.length > 0 && (
                <div>
                    <h4 className="text-red-300 font-bold flex items-center gap-2"><FiXCircle /> Only in Contract A</h4>
                    {only_in_a.map((item, idx) => (
                        <div key={idx} className="bg-red-500/20 rounded-lg p-3 mt-2 border border-red-500/30">
                            <p className="font-semibold text-white">{item.name}</p>
                            <p className="text-white/70 text-sm mt-1">{item.text}</p>
                        </div>
                    ))}
                </div>
            )}
            {only_in_b.length > 0 && (
                <div>
                    <h4 className="text-green-300 font-bold flex items-center gap-2"><FiCheckCircle /> Only in Contract B</h4>
                    {only_in_b.map((item, idx) => (
                        <div key={idx} className="bg-green-500/20 rounded-lg p-3 mt-2 border border-green-500/30">
                            <p className="font-semibold text-white">{item.name}</p>
                            <p className="text-white/70 text-sm mt-1">{item.text}</p>
                        </div>
                    ))}
                </div>
            )}
            {different.map((item, idx) => (
                <div key={idx} className="bg-yellow-500/20 rounded-lg p-3 border border-yellow-500/30">
                    <h4 className="text-yellow-300 font-bold flex items-center gap-2"><FiAlertTriangle /> {item.name}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                        <div className="bg-black/30 p-2 rounded">
                            <p className="text-xs text-white/50">Contract A</p>
                            <p className="text-white text-sm">{item.text_a}</p>
                        </div>
                        <div className="bg-black/30 p-2 rounded">
                            <p className="text-xs text-white/50">Contract B</p>
                            <p className="text-white text-sm">{item.text_b}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CompareView;
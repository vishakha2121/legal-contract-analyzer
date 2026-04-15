import React from 'react';
import ClauseCard from './ClauseCard';

const ClauseList = ({ clauses, fileId }) => {
    if (!clauses || clauses.length === 0) {
        return <p className="text-gray-500 text-center">No clauses extracted yet.</p>;
    }

    return (
        <div className="space-y-4">
            {clauses.map((clause, idx) => (
                <ClauseCard key={idx} clause={clause} fileId={fileId} clauseIndex={idx} />
            ))}
        </div>
    );
};

export default ClauseList;
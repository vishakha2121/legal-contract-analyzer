import React from 'react';
import { ThreeDots } from 'react-loader-spinner';

const LoadingSpinner = () => {
    return (
        <div className="flex justify-center items-center p-4">
            <ThreeDots color="#3b82f6" height={40} width={40} />
        </div>
    );
};

export default LoadingSpinner;
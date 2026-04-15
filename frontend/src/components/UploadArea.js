import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud, FiFileText } from 'react-icons/fi';
import axios from '../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const UploadArea = () => {
    const navigate = useNavigate();

    const onDrop = useCallback(async (acceptedFiles) => {
        const file = acceptedFiles[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        toast.info('Uploading...', { autoClose: false, toastId: 'uploading' });
        try {
            const response = await axios.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.dismiss('uploading');
            toast.success('File uploaded successfully!');
            navigate(`/analysis/${response.data.file_id}`);
        } catch (error) {
            toast.dismiss('uploading');
            toast.error(error.response?.data?.detail || 'Upload failed');
        }
    }, [navigate]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
        maxFiles: 1
    });

    return (
        <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${
                isDragActive
                    ? 'border-yellow-300 bg-white/30 scale-105'
                    : 'border-white/40 bg-white/10 hover:bg-white/20'
            }`}
        >
            <input {...getInputProps()} />
            {isDragActive ? (
                <>
                    <FiUploadCloud className="mx-auto text-5xl text-yellow-300 mb-4 animate-bounce" />
                    <p className="text-white text-lg">Drop the file here...</p>
                </>
            ) : (
                <>
                    <FiFileText className="mx-auto text-5xl text-white/70 mb-4" />
                    <p className="text-white/80 text-lg">Drag & drop a contract (PDF/DOCX)</p>
                    <p className="text-white/50 text-sm mt-2">or click to browse</p>
                </>
            )}
        </div>
    );
};

export default UploadArea;
import React from 'react';
import { toast } from 'react-toastify';

const ErrorToast = (message) => {
    toast.error(message);
    return null;
};

export default ErrorToast;
import React, { useState } from 'react';
import VisitorForm from './VisitorForm';

interface AddVisitorModalProps {
    onClose: () => void;
    onSave: (data: any) => void;
}

const AddVisitorModal: React.FC<AddVisitorModalProps> = ({ onClose, onSave }) => {
    const [formData, setFormData] = useState({
        mobileNumber: '',
        name: '',
        purpose: '',
        host: '',
        noOfVisitors: '',
        aadharNumber: '',
        email: '',
        visitorImage: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        onSave(formData);
        onClose();
    };


    const handleClose = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }

    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 pl-[272px]" onClick={handleClose}>
            <div className="bg-white rounded-lg shadow-lg w-[648px] h-[536px]">
                <VisitorForm
                    formData={formData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onCancel={onClose}
                />
            </div>
        </div>
    );
};

export default AddVisitorModal;

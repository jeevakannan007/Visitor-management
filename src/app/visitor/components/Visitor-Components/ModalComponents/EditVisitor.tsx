import React, { useState } from 'react';
import VisitorForm from '../VisitorForm';

interface EditVisitorModalProps {
  visitorFormData: any;
  onClose: () => void;
  onUpdate: (data: any) => void;
}

const EditVisitorModal: React.FC<EditVisitorModalProps> = ({ visitorFormData, onClose, onUpdate }) => {
  const [formData, setFormData] = useState(visitorFormData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onUpdate(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg w-[600px]">
        <VisitorForm
          visitorFormData={visitorFormData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={onClose}
          isEditing={true}
        />
      </div>
    </div>
  );
};

export default EditVisitorModal;

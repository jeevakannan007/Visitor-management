import React, { useState } from 'react';
import CreateRoleForm from './CreateRoleForm';
import styles from './scroll.module.css';

interface RoleData {
  id?: number;
  name: string;
  
  accessType: string[];
  description: string;
  features: Record<string, boolean>;
  noOfUsers?: number;
  status?: String;
}

interface AddRoleProps {
  onSave: (role: RoleData) => void;
  onClose: () => void;
  roleToEdit?: RoleData | null;
}


const AddRole = ({ onSave, onClose, roleToEdit }: AddRoleProps) => {
  const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
  

  const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      setIsClickedOutOfModal(true);
      setTimeout(() => {
        setIsClickedOutOfModal(false);
        onClose();
      }, 300);
    }
  };
  
  
  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 sm:pl-[272px]"
      onClick={handleOutModal}
    >
      <div
        className={`bg-white shadow-lg transition-all duration-300 transform overflow-y-auto ${
          isClickedOutOfModal ? 'scale-105' : 'scale-100'
        } ${styles.slideInAnimation}

        w-full h-full max-w-full max-h-full mx-4 
        sm:mx-0 sm:fixed sm:top-1/2 sm:right-0 sm:-translate-y-1/2 
        sm:w-[640px] sm:h-[864px] `}
      >
        <CreateRoleForm
        onClose={onClose}
          onSave={onSave}
          initialData={roleToEdit || undefined}
        />
      </div>
    </div>
  );
};

export default AddRole;
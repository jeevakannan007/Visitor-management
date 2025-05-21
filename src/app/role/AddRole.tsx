import React, { useState } from 'react';
import CreateRoleForm from './CreateRoleForm';
import styles from './scroll.module.css';

 // adjust path based on your folder structure


interface RoleData {
  id?: number;
  name: string;
  
 
  description: string;
  features: Record<string, boolean>;
  noOfUsers?: number;
  status?: String;
}

interface AddRoleProps {
  onSave: (role: RoleData) => void;
  onClose: () => void;
  roleToEdit?: RoleData | null;
  isClosing?: boolean;
}


const AddRole = ({ onSave,onClose,roleToEdit}: AddRoleProps) => {
  const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
  const [isClosing, setIsClosing] = useState(false)

  const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      setIsClickedOutOfModal(true);
      setTimeout(() => {
        setIsClickedOutOfModal(false);
        
      }, 300);
    }
  };
  const handleCancel = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300); 
  };

  
  
  
  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 sm:pl-[272px]"
      onClick={handleOutModal}
    >
      <div
       className={`
  bg-white shadow-lg transition-all duration-300 transform overflow-y-auto
  fixed top-0 right-0 h-full  
  w-full max-w-[250px]     
   ${isClosing ? styles.slidePanelExit : styles.slidePanelEnter}
  ${isClickedOutOfModal ? "scale-105" : "scale-100"}
  
  sm:mx-0 sm:max-w-[480px]    
  md:max-w-[550px]            
  lg:max-w-[600px]            
  xl:max-w-[700px]

`}

      >
        <CreateRoleForm
        onClose={handleCancel}
          onSave={onSave}
          initialData={roleToEdit || undefined}
        />
      </div>
    </div>
  );
};

export default AddRole;
import React, { useState } from 'react';
import EmployeeForm from './EmployeeForm';

type Role = {
    role_id: number;
    role: string;
  };
  
  type Designation = {
    designation_id: number;
    designation: string;
  };

  interface EmployeeData {
    employee_id: number,
    org_employee_id: string,
    employee_first_name: string,
    employee_last_name: string,
    email_address: string,
    employee_designation: string,
    employee_designation_id: number,
    role: string,
    role_id: number,
    username: string,
    employee_profile_image: string
}
interface EditEmployeeModalProps {
  employeeData: EmployeeData;
  onClose: () => void;
  onUpdate: (data: any) => void;
}

const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({ employeeData, onClose, onUpdate }) => {
  const role: Role = {
      role_id: employeeData.role_id,
      role: employeeData.role,
    };
    const designation: Designation = {
      designation_id: employeeData.employee_designation_id,
      designation: employeeData.employee_designation,
    }
  
    const [submitAfterDesignationSave, setSubmitAfterDesignationSave] = useState(false);
    const [isCreateBtnLoading, setIsCreateBtnLoading] = useState<boolean>(false);
    const [employeeFormData, setEmployeeFormData] = useState<{
      employee_first_name: string,
      employee_last_name: string,
      employee_email_id: string,
      designation: Designation,
      role: Role,
      employee_profile_image: File | null
    }>({
      employee_first_name: employeeData.employee_first_name,
      employee_last_name: employeeData.employee_last_name,
      employee_email_id: employeeData.email_address,
      designation: designation,
      role: role,
      employee_profile_image: null
    });

   const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value, type } = e.target;
  
      if (type === "file") {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) {
          setEmployeeFormData(prev => ({
            ...prev,
            [name]: file,
          }));
        }
        return;
      }
  
      if (name === "role") {
        const parsedRole = JSON.parse(value);
        setEmployeeFormData(prev => ({
          ...prev,
          role: parsedRole,
        }));
      }
      else if (name === "designation") {
        const parsedDesignation = JSON.parse(value);
        const finalPurpose: Designation = {
          designation_id: parsedDesignation.designation_id,
          designation: parsedDesignation.designation,
        };
  
        setEmployeeFormData(prev => ({
          ...prev,
          designation: finalPurpose,
        }));
      } else {
        setEmployeeFormData(prev => ({
          ...prev,
          [name]: typeof value === 'string' ? value.trimStart() : value,
        }));
      }
    };

    const handleCustomDesignationSaved = (newDesignation: Designation) => {
        setEmployeeFormData((prev) => ({
          ...prev,
          designation: newDesignation,
        }));
        setSubmitAfterDesignationSave(true);
      };

  const handleSubmit = () => {
    setIsCreateBtnLoading(true);
    onUpdate(employeeFormData);
    onClose();
    setIsCreateBtnLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg w-[600px]">
      <EmployeeForm
          employeeFormData={employeeFormData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={onClose}
          onCustomDesignationSaved={handleCustomDesignationSaved}
          isCreateBtnLoading={isCreateBtnLoading}
        />
      </div>
    </div>
  );
};

export default EditEmployeeModal;

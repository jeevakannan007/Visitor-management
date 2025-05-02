import React, { useEffect, useState } from 'react';
import EmployeeForm from './EmployeeForm';
import toast from 'react-hot-toast';
import strings from '../../stringFiles/dashboard/employee.json'
import validateForm from '@/src/app/utils/validations/employee-details-validation';
import {  addEmployee } from '@/src/app/utils/apiServices';

type Role = {
  role_id: number;
  role: string;
};

type Designation = {
  designation_id: number;
  designation: string;
};

interface AddEmployeeModalProps {
    onClose: () => void;
    onSave: (data: any) => void;
}

const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({ onClose, onSave }) => {
    const role:Role = {
        role_id: 0,
        role: '',
    };
    const designation:Designation = {
        designation_id: 0,
        designation: '',
    }

    const [employeeFormData, setEmployeeFormData] = useState<{
      employee_first_name: string,
      employee_last_name: string,
      employee_email_id: string,
      designation: Designation,
      role: Role,
      employee_profile_image: File | null
      }>({
        employee_first_name: '',
    employee_last_name: '',
    employee_email_id: '',
    designation: designation,
    role: role,
    employee_profile_image: null
      });
      

    const [errors, setErrors] = useState({
      employee_first_name: '',
      employee_last_name: '',
      employee_email_id: '',
      designation: '',
      role: '',
    });

    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
    const [submitAfterDesignationSave, setSubmitAfterDesignationSave] = useState(false);

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        console.log("NAME:::", name, " VALUE:::", value)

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
            const finalPurpose:Designation = {
                designation_id: parsedDesignation.designation_id,
                designation: parsedDesignation.designation,
            };
            
            setEmployeeFormData(prev => ({
              ...prev,
              designation: finalPurpose,
            }));
          }else {
          setEmployeeFormData(prev => ({
            ...prev,
            [name]: typeof value === 'string' ? value.trimStart() : value,
          }));
        }        
      }; 

      useEffect(() => {console.log(employeeFormData)}, [employeeFormData])
      
      useEffect(() => {
          if (submitAfterDesignationSave) {
              handleSubmit();
              setSubmitAfterDesignationSave(false);
            }
        }, [submitAfterDesignationSave]);
        
        
        const handleCustomDesignationSaved = (newDesignation: Designation) => {
            setEmployeeFormData((prev) => ({
                ...prev,
                designation: newDesignation,
            }));
            setSubmitAfterDesignationSave(true);
        };

    const handleSubmit = async () => {
        toast.dismiss();
        // console.log("EMPLOYEE DATA::", employeeFormData)

        if (!employeeFormData.employee_first_name && !employeeFormData.employee_email_id && !employeeFormData.designation.designation_id && !employeeFormData.role.role_id ) {
            toast.error(strings.allFields);
            return;
        }

        let toastErrors = [];

        if (!employeeFormData.employee_first_name) toastErrors.push(strings.employee_first_name_label);
        else if (!employeeFormData.employee_email_id) toastErrors.push(strings.employee_email_id_label);
        else if (!employeeFormData.designation.designation_id) toastErrors.push(strings.designation_label);
        else if (!employeeFormData.role.role_id) toastErrors.push(strings.role_label);

        if (toastErrors.length > 0) {            
            toast.error(`Please fill the ${toastErrors.join(` `)}`);
            return;
        }

        const validation = validateForm(employeeFormData);
        const { employee_first_name, employee_last_name, employee_email_id, designation, role } = validation.errors;

        setErrors({
            employee_first_name: employee_first_name || ``,
            employee_last_name: employee_last_name || ``,
            employee_email_id: employee_email_id || ``,
            designation: designation || ``,
            role: role || ``,
        });

        if (employee_first_name) { toast.error(employee_first_name); return; }
        if (employee_last_name) { toast.error(employee_last_name); return; }
        if (employee_email_id) { toast.error(employee_email_id); return; }
        if (designation) { toast.error(designation); return; }
        if (role) { toast.error(role); return; }
       

        if (validation.isValid) {
            const addEmployeeData = new FormData();
            addEmployeeData.append("employee_first_name", employeeFormData.employee_first_name);
            addEmployeeData.append("employee_last_name", employeeFormData.employee_last_name);
            addEmployeeData.append("employee_email_id", employeeFormData.employee_email_id);
            addEmployeeData.append("employee_designation_id", employeeFormData.designation.designation_id.toString());
            addEmployeeData.append("employee_role_id", employeeFormData.role.role_id.toString());
            if(employeeFormData.employee_profile_image)
              addEmployeeData.append("employee_first_name", employeeFormData.employee_profile_image);

          const response = await addEmployee(addEmployeeData);
            if (response.status_code === 200) {
                onSave(employeeFormData);
                onClose();
            }
            else {
                toast.dismiss;
                toast.error(response.message);
            }
        }

    };


    const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            setIsClickedOutOfModal(true);

            setTimeout(() => {
                setIsClickedOutOfModal(false);
            }, 300);
        }

    };

    return (
        <div className={`fixed inset-0 bg-black/50 flex justify-center items-center z-20 pl-[272px]`}
            onClick={handleOutModal}>
            <div className={`bg-white rounded-lg shadow-lg w-[648px] h-[450px] transition-all duration-300
                        ${isClickedOutOfModal ? `scale-105` : `scale-100`}`}>
                <EmployeeForm
                    employeeFormData={employeeFormData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onCancel={onClose}
                    onCustomDesignationSaved={handleCustomDesignationSaved}
                />
            </div>
        </div>
    );
};

export default AddEmployeeModal;

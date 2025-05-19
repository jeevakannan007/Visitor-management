import React, { useEffect, useState } from 'react';
import EmployeeForm from './EmployeeForm';
import CommonModalComponent from '../../CommonModalComponent';
import toast from 'react-hot-toast';
import strings from '../../stringFiles/dashboard/employee.json'
import validateForm from '../../utils/validations/employee-details-validation';
import { hasPermission } from '../../RBAC-utilities/permission';
import { editEmployee } from '../../utils/apiServices';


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
    employee_profile_image: File | null | string
  }>({
    employee_first_name: employeeData.employee_first_name,
    employee_last_name: employeeData.employee_last_name,
    employee_email_id: employeeData.email_address,
    designation: designation,
    role: role,
    employee_profile_image: employeeData.employee_profile_image
  });

  const [errors, setErrors] = useState({
    employee_first_name: '',
    employee_last_name: '',
    employee_email_id: '',
    designation: '',
    role: '',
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

  useEffect(() => {
    if (submitAfterDesignationSave) {
      handleSubmit();
      setSubmitAfterDesignationSave(false);
    }
  }, [submitAfterDesignationSave]);


  const handleSubmit = async () => {
    toast.dismiss(); if (!employeeFormData.employee_first_name && !employeeFormData.employee_email_id && !employeeFormData.designation.designation_id && !employeeFormData.role.role_id) {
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


    setIsCreateBtnLoading(true);
    if (validation.isValid && hasPermission(strings.employee_update)) {
      const editEmployeeData = new FormData();
      editEmployeeData.append("employee_id", employeeData.employee_id.toString());
      editEmployeeData.append("employee_first_name", employeeFormData.employee_first_name);
      editEmployeeData.append("employee_last_name", employeeFormData.employee_last_name);
      editEmployeeData.append("employee_email_id", employeeFormData.employee_email_id);
      editEmployeeData.append("employee_designation_id", employeeFormData.designation.designation_id.toString());
      editEmployeeData.append("employee_role_id", employeeFormData.role.role_id.toString());
      if (employeeFormData.employee_profile_image && (employeeData.employee_profile_image !== employeeFormData.employee_profile_image)) {
        editEmployeeData.append("employee_profile_image", employeeFormData.employee_profile_image);
        if (!employeeData.employee_profile_image && employeeFormData.employee_profile_image) {
          editEmployeeData.append("employee_image_action", "create");
        } else {
          editEmployeeData.append("employee_image_action", "update");
        }
      }
      else if (employeeFormData.employee_profile_image === null && employeeData.employee_profile_image) {
        editEmployeeData.append("employee_image_action", "delete");

      }      
    
      const response = await editEmployee(editEmployeeData);
      if (response.status_code === 200) {
        toast.dismiss;
        toast.success(response.body.message);
        onUpdate(employeeFormData);
        onClose();
      }
      else {
        toast.dismiss;
        toast.error(response.message);
      }
      setIsCreateBtnLoading(false);
    }


  };

  return (
    <CommonModalComponent>
      {(isClickedOutOfModal) => (
        <div className={`bg-white rounded-lg shadow-lg w-[648px] h-[450px] transition-all duration-300
                        ${isClickedOutOfModal ? `scale-105` : `scale-100`}`}>
          <EmployeeForm
            employeeFormData={employeeFormData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={onClose}
            onCustomDesignationSaved={handleCustomDesignationSaved}
            isCreateBtnLoading={isCreateBtnLoading}
            isEditing={true}
          />
        </div>
      )}
    </CommonModalComponent>
  );
};

export default EditEmployeeModal;

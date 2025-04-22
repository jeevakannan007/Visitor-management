import React, { useEffect, useState } from 'react';
import VisitorForm from '../VisitorForm';
import toast from 'react-hot-toast';
import strings from '../../../../stringFiles/dashboard/visitor.json'
import validateForm from '@/src/app/utils/validations/visitor-details-validation';
import {  addVisitor } from '@/src/app/utils/apiServices';

type Host = {
    employee_id: number;
    full_name: string;
  };

type Purpose = {
    purpose_id: number;
    purpose: string;
  };

interface AddVisitorModalProps {
    onClose: () => void;
    onSave: (data: any) => void;
    set_visitor_image: (data: File | null) => void ;
}

const AddVisitorModal: React.FC<AddVisitorModalProps> = ({ onClose, onSave, set_visitor_image }) => {
    const host:Host = {
        employee_id: 0,
        full_name: '',
    };
    const purpose:Purpose = {
        purpose_id: 0,
        purpose: '',
    }

    const [visitorFormData, setVisitorFormData] = useState<{
        visitor_id: number;
        mobileNumber: string;
        name: string;
        purpose: Purpose; 
        host: Host;   
        noOfVisitors: string;
        aadharNumber: string;
        email: string;
        visitorImage: File | null;
      }>({
        visitor_id: -1,
        mobileNumber: '',
        name: '',
        purpose: purpose,
        host: host,
        noOfVisitors: '',
        aadharNumber: '',
        email: '',
        visitorImage: null, 
      });
      

    const [errors, setErrors] = useState({
        mobileNumber: '',
        name: '',
        purpose: '',
        host: '',
        noOfVisitors: '',
        aadharNumber: '',
        email: '',
    });

    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
    const [submitAfterPurposeSave, setSubmitAfterPurposeSave] = useState(false);

    const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        if (type === "file") {
          const file = (e.target as HTMLInputElement).files?.[0];
          if (file) {
            setVisitorFormData(prev => ({
              ...prev,
              [name]: file,
            }));
            set_visitor_image(file);
          }
          return;
        }
        
       if (name === "host") {
          const parsedHost = JSON.parse(value);
          setVisitorFormData(prev => ({
            ...prev,
            host: parsedHost,
          }));
        } 
        else if (name === "purpose") {
            const parsedPurpose = JSON.parse(value);
            const finalPurpose:Purpose = {
                purpose_id: parsedPurpose.purpose_id,
                purpose: parsedPurpose.purpose,
            };
            
            setVisitorFormData(prev => ({
              ...prev,
              purpose: finalPurpose,
            }));
          }else {
          setVisitorFormData(prev => ({
            ...prev,
            [name]: typeof value === 'string' ? value.trimStart() : value,
          }));
        }        
      }; 
      
      useEffect(() => {
          if (submitAfterPurposeSave) {
              handleSubmit();
              setSubmitAfterPurposeSave(false);
            }
        }, [submitAfterPurposeSave]);
        
        
        const handleCustomPurposeSaved = (newPurpose: Purpose) => {
            setVisitorFormData((prev) => ({
                ...prev,
                purpose: newPurpose,
            }));
            setSubmitAfterPurposeSave(true);
        };

    const handleSubmit = async () => {
        toast.dismiss();
        

        if (!visitorFormData.mobileNumber && !visitorFormData.name && !visitorFormData.purpose.purpose_id && !visitorFormData.host.employee_id && !visitorFormData.noOfVisitors) {
            toast.error(strings.allFields);
            return;
        }

        let toastErrors = [];

        if (!visitorFormData.mobileNumber) toastErrors.push(strings.mobile_number_label);
        else if (!visitorFormData.name) toastErrors.push(strings.name_label);
        else if (!visitorFormData.purpose.purpose_id) toastErrors.push(strings.purpose_label);
        else if (!visitorFormData.host.employee_id) toastErrors.push(strings.host_label);
        else if (!visitorFormData.noOfVisitors) toastErrors.push(strings.num_of_visitors_label);

        if (toastErrors.length > 0) {            
            toast.error(`Please fill the ${toastErrors.join(` `)}`);
            return;
        }

        const validation = validateForm(visitorFormData);
        const { mobileNumber, name, purpose, host, noOfVisitors, aadharNumber, email } = validation.errors;

        setErrors({
            mobileNumber: mobileNumber || ``,
            name: name || ``,
            purpose: purpose || ``,
            host: host || ``,
            noOfVisitors: noOfVisitors || ``,
            aadharNumber: aadharNumber || ``,
            email: email || ``,
           
        });

        if (mobileNumber) { toast.error(mobileNumber); return; }
        if (name) { toast.error(name); return; }
        if (purpose) { toast.error(purpose); return; }
        if (host) { toast.error(host); return; }
        if (noOfVisitors) { toast.error(noOfVisitors); return; }
        if (aadharNumber) { toast.error(aadharNumber); return; }
        if (email) { toast.error(email); return; }

        if (validation.isValid) {
            // const addVisitorFormData = new FormData();
            // addVisitorFormData.append('visitor_name', visitorFormData.name);
            // addVisitorFormData.append('visitor_phone_no', visitorFormData.mobileNumber);
            // addVisitorFormData.append('visitor_purpose_id', visitorFormData.purpose.purpose_id.toString());
            // addVisitorFormData.append('visitor_host_id', visitorFormData.host.employee_id.toString());
            // addVisitorFormData.append('visitor_num_of_visitors', visitorFormData.noOfVisitors);
            // addVisitorFormData.append('visitor_email', visitorFormData.email);
            // addVisitorFormData.append('visitor_aadhar_no', visitorFormData.aadharNumber);
            // if (visitorFormData.visitorImage) {
            //     addVisitorFormData.append('visitor_live_image', visitorFormData.visitorImage);
            // }
            set_visitor_image(visitorFormData.visitorImage);


            const VisitorData = {
              visitor_name : visitorFormData.name,
              visitor_phone_no : visitorFormData.mobileNumber,
              visitor_purpose_id :visitorFormData.purpose.purpose_id,
              visitor_host_id : visitorFormData.host.employee_id,
              visitor_num_of_visitors : visitorFormData.noOfVisitors,
              visitor_email : visitorFormData.email,
              visitor_aadhar_no : visitorFormData.aadharNumber,
              otp_hash_code: 'web'
          };

          const response = await addVisitor(VisitorData);
            if (response.status_code === 200) {
                onSave(visitorFormData);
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
            <div className={`bg-white rounded-lg shadow-lg w-[648px] h-[536px] transition-all duration-300
                        ${isClickedOutOfModal ? `scale-105` : `scale-100`}`}>
                <VisitorForm
                    visitorFormData={visitorFormData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onCancel={onClose}
                    onCustomPurposeSaved={handleCustomPurposeSaved}
                />
            </div>
        </div>
    );
};

export default AddVisitorModal;

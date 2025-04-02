import React, { useState } from 'react';
import VisitorForm from '../VisitorForm';
import toast from "react-hot-toast";
import strings from '../../../../stringFiles/dashboard/visitor.json'
import validateForm from '@/src/app/utils/validations/visitor-details-validation';

interface AddVisitorModalProps {
    onClose: () => void;
    onSave: (data: any) => void;
}

const AddVisitorModal: React.FC<AddVisitorModalProps> = ({ onClose, onSave }) => {

    const [visitorFormData, setVisitorFormData] = useState({
        mobileNumber: '',
        name: '',
        purpose: '',
        host: '',
        noOfVisitors: '',
        aadharNumber: '',
        email: '',
        visitorImage: ''
    });

    const [errors, setErrors] = useState({
        mobileNumber: '',
        name: '',
        purpose: '',
        host: '',
        noOfVisitors: '',
        aadharNumber: '',
        email: '',
        visitorImage: ''
      });

    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setVisitorFormData({ ...visitorFormData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        toast.dismiss();

    if(visitorFormData.purpose.startsWith("Other: ")) {
        visitorFormData.purpose = visitorFormData.purpose.replace("Other: ", "");
    }

    if (!visitorFormData.mobileNumber && !visitorFormData.name && !visitorFormData.purpose && !visitorFormData.host && !visitorFormData.noOfVisitors) {
      toast.error(strings.allFields);
      return;
    }

    let toastErrors = [];

    if (!visitorFormData.mobileNumber) toastErrors.push(strings.mobile_number_label);
    else if (!visitorFormData.name) toastErrors.push(strings.name_label);
    else if (!visitorFormData.purpose) toastErrors.push(strings.purpose_label);
    else if (!visitorFormData.host) toastErrors.push(strings.host_label);
    else if (!visitorFormData.noOfVisitors) toastErrors.push(strings.num_of_visitors_label);

    if (toastErrors.length > 0) {
      toast.error(`${toastErrors.join(" ")} ${strings.requiredFieldsMessage}`);
      return;
    }

    const validation = validateForm(visitorFormData);
    const { mobileNumber, name, purpose, host, noOfVisitors, aadharNumber, email, visitorImage } = validation.errors;

    setErrors({
      mobileNumber: mobileNumber || "",
      name: name || "",
      purpose: purpose || "",
      host: host || "",
      noOfVisitors: noOfVisitors || "",
      aadharNumber: aadharNumber || "",
      email: email || "",
      visitorImage: visitorImage || ""
    });

    if (mobileNumber) {toast.error(mobileNumber); return;}
    if (name) {toast.error(name); return;}
    if (purpose) {toast.error(purpose); return;}
    if (host) {toast.error(host); return;}
    if (noOfVisitors) {toast.error(noOfVisitors); return;}
    if (aadharNumber) {toast.error(aadharNumber); return;}
    if (email) {toast.error(email); return;}
    if (visitorImage) {toast.error(visitorImage); return;}

    if (validation.isValid) {
        onSave(visitorFormData);
        onClose();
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
                        ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                <VisitorForm
                    visitorFormData={visitorFormData}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onCancel={onClose}
                />
            </div>
        </div>
    );
};

export default AddVisitorModal;

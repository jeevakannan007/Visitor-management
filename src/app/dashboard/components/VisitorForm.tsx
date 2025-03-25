import React, { useState } from 'react';
import strings from "../../stringFiles/dashboard/visitorForm.json"

interface VisitorFormProps {
    formData: {
        mobileNumber: string;
        name: string;
        purpose: string;
        host: string;
        noOfVisitors: string;
        aadharNumber: string;
        email: string;
        visitorImage: string;
    };
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSubmit: () => void;
    onCancel: () => void;
    isEditing?: boolean;
}

const VisitorForm: React.FC<VisitorFormProps> = ({
    formData,
    onChange,
    onSubmit,
    onCancel,
    isEditing = false
}) => {
    return (
        <div className="px-6 pt-8 pb-3">
            <h2 className="text-[22px] font-semibold mb-2">
                {isEditing ? strings.edit_visitor_details : strings.add_visitor_details}
            </h2>
            <p className="text-gray-500 font-semibold mb-4">{strings.visitor_form_subTitle}</p>


            <div className="grid grid-cols-2 gap-4 text-[14px] font-normal ">
                <div>
                    <label className='block mb-[5px] '>{strings.mobile_number_label}<span className="required-Color">*</span></label>
                    <input
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={onChange}
                        placeholder={strings.mobile_field_place_holder}
                        className="border p-2 rounded w-[95%]"
                    />
                </div>

                <div>
                    <label className='block mb-[5px]'>{strings.name_label}<span className="required-Color">*</span></label>
                    <input
                        name="name"
                        value={formData.name}
                        onChange={onChange}
                        placeholder={strings.name_field_place_holder}
                        className="border p-2 rounded w-[95%]"
                    />
                </div>

                <div>
                    <label className='block mb-[5px]'>{strings.purpose_label}<span className="required-Color">*</span></label>
                    <select
                        name="purpose"
                        value={formData.purpose}
                        onChange={onChange}
                        className={`border p-2 rounded w-[95%] appearance-none ${formData.purpose === "" ? "text-gray-400": "text-gray-400"}`}
                    >
                        <option  value="" disabled selected hidden>
                            {strings.purpose_field_place_holder}
                        </option>
                        <option  value="Inspection">Inspection</option>
                        <option value="Meeting">Meeting</option>
                    </select>
                </div>

                <div>
                    <label className='block mb-[5px]'>{strings.host_label}<span className="required-Color">*</span></label>
                    <select
                        name="host"
                        value={formData.host}
                        onChange={onChange}
                        className="border p-2 rounded w-[95%] appearance-none text-gray-700"
                    >
                        <option className="text-gray-200" value="" disabled selected hidden>
                            {strings.host_field_place_holder}
                        </option>
                        <option value="Inspection">Inspection</option>
                        <option value="Meeting">Meeting</option>
                    </select>
                </div>

                <div>
                    <label className='block mb-[5px]'>{strings.num_of_visitors_label}<span className="required-Color">*</span></label>
                    <input
                        name="noOfVisitors"
                        value={formData.noOfVisitors}
                        onChange={onChange}
                        placeholder={strings.num_of_visitor_field_place_holder}
                        className="border p-2 rounded w-[95%]"
                    />
                </div>

                <div>
                    <label className='block mb-[5px]'>{strings.aadhar_number_label}</label>
                    <input
                        name="aadharNumber"
                        value={formData.aadharNumber}
                        onChange={onChange}
                        placeholder={strings.aadhar_number_field_place_holder}
                        className="border p-2 rounded w-[95%]"
                    />
                </div>
                <div>
                    <label className='block mb-[5px]'>{strings.email_id_label}</label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={onChange}
                        placeholder={strings.email_id_field_place_holder}
                        className="border p-2 rounded w-[95%]"
                    />
                </div>

                <div>
                    <label className='block mb-[5px]'>{strings.visitor_image_label}</label>
                    <input
                        type="file"
                        accept="image/*"
                        name="visitorImage"
                        id="visitorImage"  
                        value={formData.visitorImage}
                        onChange={onChange}
                        placeholder={strings.visitor_image_field_place_holder}
                        className="hidden"
                    />
                    <label
                        htmlFor="visitorImage"
                        className="border p-2 rounded w-[95%] block cursor-pointer text-gray-400 hover:bg-gray-100"
                    >
                        {formData.visitorImage ? formData.visitorImage : strings.visitor_image_field_place_holder}
                    </label>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end mt-6">
                <button onClick={onCancel} className="px-4 py-2 mr-2 border rounded">
                    Cancel
                </button>
                <button onClick={onSubmit} className="px-4 py-2 bg-blue-500 text-white rounded">
                    {isEditing ? 'Save' : 'Add'}
                </button>
            </div>
        </div>
    );
};

export default VisitorForm;

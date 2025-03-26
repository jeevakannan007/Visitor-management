import React, { useState, useEffect, useRef } from 'react';
import strings from "../../../stringFiles/dashboard/visitor.json"

interface VisitorFormProps {
    visitorFormData: {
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
    visitorFormData,
    onChange,
    onSubmit,
    onCancel,
    isEditing = false
}) => {

    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isOther, setIsOther] = useState<boolean>(false);
    const [hostOptions, setHostOptions] = useState<string[]>(["Meeting", "Other"]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    //  Fetch hosts from API
    //   useEffect(() => {
    //     const fetchHosts = async () => {
    //       setIsLoading(true);
    //       try {
    //         const response = await axios.get("https://your-api.com/hosts"); // Replace with your API
    //         const hosts = response.data.map((item: any) => item.name); // Assuming API returns host names
    //         const uniqueHosts = [...new Set([...hosts, "Other"])];
    //        setHostOptions(uniqueHosts);
    //       } catch (error) {
    //         console.error("Error fetching hosts:", error);
    //       } finally {
    //         setIsLoading(false);
    //       }
    //     };

    //     fetchHosts();
    //   }, []);

    const handleHostChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const { value } = e.target;

        if (value === "Other") {
            setIsOther(true);
            inputRef.current?.focus();
        } else {
            setIsOther(false);
        }

        onChange(e);
    };


    return (
        <div className="pt-8">
            <h2 className="text-[22px] font-semibold mb-2 px-6">
                {isEditing ? strings.edit_visitor_details : strings.add_visitor_details}
            </h2>
            <p className="text-gray-500 font-semibold mb-7 px-6">{strings.visitor_form_subTitle}</p>


            <div className="grid grid-cols-2 gap-y-5 gap-x-5 px-6 text-[14px] font-normal ">
                <div>
                    <label className='block mb-[4px] '>{strings.mobile_number_label}<span className="required-Color">*</span></label>
                    <input
                        name="mobileNumber"
                        value={visitorFormData.mobileNumber}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.mobile_field_place_holder}
                        className="border p-2 rounded w-[100%] h-[40px] primary-border"
                    />
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.name_label}<span className="required-Color">*</span></label>
                    <input
                        name="name"
                        value={visitorFormData.name}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.name_field_place_holder}
                        className="border p-2 rounded w-[100%] h-[40px] primary-border"
                    />
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.purpose_label}<span className="required-Color">*</span></label>
                    {isOther ? (
                        <div className="relative">
                            <input
                                ref={inputRef}
                                type="text"
                                name="host"
                                value={visitorFormData.host.startsWith("Other: ") ? visitorFormData.host : `Other: `}
                                onChange={(e) => {
                                    const inputValue = e.target.value;
                                    if (!inputValue.startsWith("Other: ")) {
                                        onChange({
                                            ...e,
                                            target: { ...e.target, value: `Other: ${inputValue}`.replace("Other: Other: ", "Other: ") }
                                        });
                                    } else {
                                        onChange(e);
                                    }
                                }}
                                className="border p-2 rounded w-full h-[40px] primary-border"
                            />
                        </div>
                    ) : (
                        <select
                            name="host"
                            value={visitorFormData.host}
                            onChange={handleHostChange}
                            className={`border p-2 rounded w-full h-[40px] primary-border appearance-none ${visitorFormData.host === "" ? "text-gray-400" : "text-gray-900"
                                }`}
                        >
                            <option className="text-gray-400" value="" disabled hidden>
                                {strings.host_field_place_holder}
                            </option>
                            {hostOptions.map((host, index) => (
                                <option key={index} value={host} className="text-gray-900">
                                    {host}
                                </option>
                            ))}
                        </select>
                    )}
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.host_label}<span className="required-Color">*</span></label>
                    {isOther ? (
                        <input
                            type="text"
                            name="host"
                            value={visitorFormData.host}
                            onChange={onChange}
                            placeholder="Enter host name"
                            className="border p-2 rounded w-full h-[40px] primary-border"
                        />
                    ) : (
                        <select
                            name="host"
                            value={visitorFormData.host}
                            onChange={handleHostChange}
                            className={`border p-2 rounded w-full h-[40px] primary-border appearance-none ${visitorFormData.host === "" ? "text-gray-400" : "text-gray-900"
                                }`}
                        >
                            <option className="text-gray-400" value="" disabled hidden>
                                Select host
                            </option>
                            {hostOptions.map((host, index) => (
                                <option key={index} value={host} className="text-gray-900">
                                    {host}
                                </option>
                            ))}
                        </select>
                    )}
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.num_of_visitors_label}<span className="required-Color">*</span></label>
                    <input
                        name="noOfVisitors"
                        value={visitorFormData.noOfVisitors}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.num_of_visitor_field_place_holder}
                        className="border p-2 rounded w-[100%] h-[40px] primary-border"
                    />
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.aadhar_number_label}</label>
                    <input
                        name="aadharNumber"
                        value={visitorFormData.aadharNumber}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.aadhar_number_field_place_holder}
                        className="border p-2 rounded w-[100%] h-[40px] primary-border"
                    />
                </div>
                <div>
                    <label className='block mb-[4px]'>{strings.email_id_label}</label>
                    <input
                        name="email"
                        value={visitorFormData.email}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.email_id_field_place_holder}
                        className="border p-2 rounded w-[100%] h-[40px] primary-border"
                    />
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.visitor_image_label}</label>
                    <input
                        type="file"
                        accept="image/*"
                        name="visitorImage"
                        id="visitorImage"
                        value={visitorFormData.visitorImage}
                        onChange={onChange}
                        placeholder={strings.visitor_image_field_place_holder}
                        className="hidden"
                    />
                    <label
                        htmlFor="visitorImage"
                        className="border p-2 rounded w-[100%] h-[40px] block cursor-pointer text-gray-400 primary-border flex items-center overflow-hidden"
                    >
                        <i className="flex items-center justify-center min-w-[22px] min-h-[22px] shadow-sm mr-2 rounded-md"><img src="/uploadImageIcon.svg" alt="icon" className="w-[12px] h-[11px] m-[5px] " /></i>
                        <span className="truncate w-full">{visitorFormData.visitorImage ? visitorFormData.visitorImage : strings.visitor_image_field_place_holder}</span>
                    </label>
                </div>
            </div>


            <div className="flex justify-end mt-7 pt-3 border-t border-gray-300 w-full">
                <button onClick={onCancel} className="p-auto mr-3 border border-[#A6B4BA] w-[80px] h-[36px] rounded-[8px]">
                    {strings.cancel_button}
                </button>
                <button onClick={onSubmit} className="p-auto mr-6 bg-blue-500 text-white rounded-[8px] primary-btn w-[80px] h-[36px]">
                    {strings.save_button}
                </button>
            </div>
        </div>
    );
};

export default VisitorForm;

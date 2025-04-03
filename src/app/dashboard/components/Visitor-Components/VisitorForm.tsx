import React, { useState, useEffect, useRef } from 'react';
import strings from "../../../stringFiles/dashboard/visitor.json";
import toast from "react-hot-toast";
import stringsError from "../../../stringFiles/string-utils/validation.json";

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

    const purposeInputRef = useRef<HTMLInputElement | null>(null);
    const [isPurposeOther, setIsPurposeOther] = useState<boolean>(false);
    const [hostOptions, setHostOptions] = useState<string[]>(["Meeting", "Conference", "Interview", "Discussion"]);
    const [filteredHostOption, setFilteredHostOption] = useState<string[]>([]);
    const [purposeOptions, setPurposeOptions] = useState<string[]>(["Inspection"]);
    const [searchValue, setSearchValue] = useState<string>("");
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const [isHostDropDownOpen, setIsHostDropDownOpen] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    //  Fetch hosts from API
    //   useEffect(() => {
    //     fetchHosts();
    //   }, []);

    useEffect(() => {
        if (isPurposeOther && purposeInputRef.current) {
            purposeInputRef.current.focus();
        }
    }, [isPurposeOther]);

    useEffect(() => {
        setFilteredHostOption(hostOptions);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            setIsHostDropDownOpen(false);  // Close dropdown when clicking outside
        };

        if (isHostDropDownOpen) {
            window.addEventListener("click", handleClickOutside);
        }

        return () => {
            window.removeEventListener("click", handleClickOutside);
        };
    }, [isHostDropDownOpen]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);

        const filtered = value
            ? hostOptions.filter((host) =>
                host.toLowerCase().includes(value.toLowerCase())
            )
            : hostOptions;

        setFilteredHostOption(filtered);
    };

    const handleNumbersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        toast.dismiss();
        if (!/^\d*$/.test(value)) { toast.error(stringsError.numbers_fields_error_message); return; }
        onChange(e);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        toast.dismiss;
        if (value && !/(\.jpg|\.jpeg|\.png|\.gif|\.bmp|\.webp|\.svg)$/i.test(value)) { toast.error(stringsError.visitor_image_error_message); return; }
        onChange(e);
    };

    const handleSelect = (host: string) => {
        const event = {
            target: {
                name: "host",             
                value: host              
            }
        } as React.ChangeEvent<HTMLInputElement>; 

        onChange(event); 
        setIsHostDropDownOpen(false);
    };

    const handleOutOfHostSelect = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
            if (e.target === e.currentTarget) {
                setIsHostDropDownOpen(false);    
            }
    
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
                        onChange={handleNumbersChange}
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
                    {isPurposeOther ? (
                        <div className="relative">
                            <input
                                ref={purposeInputRef}
                                type="text"
                                name="purpose"
                                value={visitorFormData.purpose.startsWith("Other: ") ? visitorFormData.purpose : `Other: `}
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
                            <i
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-auto transition-all duration-400 cursor-pointer"
                                onClick={() => setIsPurposeOther(false)}
                            >
                                <img
                                    src="/dropDownArrowIcon.svg"
                                    alt="icon"
                                    className="w-[15px] h-[15px]"
                                />
                            </i>
                        </div>
                    ) : (
                        <div className="relative">
                            <select
                                name="purpose"
                                value={visitorFormData.purpose}
                                onChange={(e) => {
                                    if (e.target.value === "Other") {
                                        setIsPurposeOther(true);
                                    } else {
                                        onChange(e);
                                    }
                                }}
                                onClick={() => setIsDropDownOpen((prev) => !prev)}
                                className={`border p-2 rounded w-full h-[40px] primary-border appearance-none ${visitorFormData.purpose === "" ? "text-gray-400" : "text-gray-900"}`}
                            >
                                <option className="text-gray-400" value="" disabled hidden>
                                    {strings.purpose_field_place_holder}
                                </option>
                                {purposeOptions.map((purpose, index) => (
                                    <option key={index} value={purpose} className="text-gray-900">
                                        {purpose}
                                    </option>
                                ))}
                                <option value="Other" className="text-gray-900">Other</option>
                            </select>
                            <i className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none transition-all duration-700">
                                <img
                                    src={isDropDownOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
                                    alt="icon"
                                    className="w-[15px] h-[15px]"
                                />
                            </i>
                        </div>
                    )}
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.num_of_visitors_label}<span className="required-Color">*</span></label>
                    <div className="relative w-full" onClick={handleOutOfHostSelect}>
                        <div
                            onClick={(e) => {
                                e.stopPropagation(); 
                                setIsHostDropDownOpen((prev) => !prev)
                            }}
                            className={`border rounded w-full h-[40px] px-4 flex items-center justify-between cursor-pointer 
                                ${visitorFormData.host ? "text-gray-900" : "text-gray-400"} primary-border`}
                        >
                            {visitorFormData.host || "Select host"}
                            <img
                                src={isHostDropDownOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
                                alt="icon"
                                className="w-[15px] h-[15px]"
                            />
                        </div>

                        {isHostDropDownOpen && (
                            <div className="absolute z-10 w-full bg-white shadow-lg border rounded-md"
                            onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-center px-1 pt-2 pb-1 h-[42px]">
                                <i className="flex items-center justify-center min-w-[24px] min-h-[24px] "><img src="/searchIcon.svg" alt="icon" className="w-[18px] h-[18px]" /></i>
                                <input
                                        type="text"
                                        value={searchValue}
                                        onChange={handleSearchChange}
                                        placeholder="Search by host"
                                        className="w-full h-[40px] px-1 outline-none text-gray-700 border-none focus:outline-none focus:ring-0 search-input"
                                    />
                                </div>
                                <div className="max-h-[100px] overflow-y-auto">
                                    {filteredHostOption.length > 0 ? (
                                        filteredHostOption.map((host, index) => (
                                            <div
                                                key={index}
                                                onClick={() => handleSelect(host)}
                                                className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                                            >
                                                {host}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-4 py-2 text-gray-500">No hosts found</div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.num_of_visitors_label}<span className="required-Color">*</span></label>
                    <input
                        name="noOfVisitors"
                        value={visitorFormData.noOfVisitors}
                        autoComplete="off"
                        onChange={handleNumbersChange}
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
                        onChange={handleNumbersChange}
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
                        onChange={handleImageChange}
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
                <button onClick={onCancel} className="p-auto mr-3 border border-[#A6B4BA] w-[80px] h-[36px] rounded-[8px] cursor-pointer">
                    {strings.cancel_button}
                </button>
                <button onClick={onSubmit} className="p-auto mr-6 bg-blue-500 text-white rounded-[8px] primary-btn w-[80px] h-[36px] cursor-pointer">
                    {strings.save_button}
                </button>
            </div>
        </div>
    );
};

export default VisitorForm;

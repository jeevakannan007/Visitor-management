import React, { useState, useEffect, useRef } from 'react';
import strings from "../../../stringFiles/dashboard/visitor.json";
import toast from "react-hot-toast";
import stringsError from "../../../stringFiles/string-utils/validation.json";
import { addPurposes, fetchHosts, fetchPurposes, fetchVisitorDetails } from '@/src/app/utils/apiServices';
import debounce from 'lodash.debounce';
import { useCallback } from 'react';
import styles from "../../visitor.module.css";

type Host = {
    employee_id: number;
    full_name: string;
};

type Purpose = {
    purpose_id: number;
    purpose: string;
};

interface VisitorFormProps {
    visitorFormData: {
        visitor_id: number;
        mobileNumber: string;
        name: string;
        purpose: Purpose;
        host: Host;
        noOfVisitors: string;
        aadharNumber: string;
        email: string;
        visitorImage:  File | null;
    };
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSubmit: (data: any) => void;
    onCancel: () => void;
    onCustomPurposeSaved?: (newPurpose: Purpose) => void;
    isEditing?: boolean;
}

const VisitorForm: React.FC<VisitorFormProps> = ({
    visitorFormData,
    onChange,
    onSubmit,
    onCancel,
    onCustomPurposeSaved,
    isEditing = false,
}) => {

    const purposeInputRef = useRef<HTMLInputElement | null>(null);
    const hostInputRef = useRef<HTMLInputElement | null>(null);
    const phoneNumberRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);


    const [isPurposeOther, setIsPurposeOther] = useState<boolean>(false);
    const [hostOptions, setHostOptions] = useState<Host[]>([]);
    const [filteredHostOption, setFilteredHostOption] = useState<Host[]>([]);
    const [purposeOptions, setPurposeOptions] = useState<Purpose[]>([]);
    const [searchValue, setSearchValue] = useState<string>("");
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const [isHostDropDownOpen, setIsHostDropDownOpen] = useState(false);
    const [isHostLoading, setIsHostLoading] = useState<boolean>(true);
    const [isPurposeLoading, setIsPurposeLoading] = useState<boolean>(false);
    const [customPurpose, setCustomPurpose] = useState(strings.other_value);
    const [isSubmittingPurpose, setIsSubmittingPurpose] = useState(false);
    const [errorsInFetchAPIs, setErrorsInFetchAPIs] = useState<string[]>([]);
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [lastFetchedNumber, setLastFetchedNumber] = useState<string | null>(null);


    useEffect(() => {
        loadHosts();
    }, []);

    useEffect(() => {
        loadPurposes();
    }, []);

    useEffect(() => {
        phoneNumberRef.current?.focus();
    }, []);

    const loadHosts = async () => {
        try {
            setIsHostLoading(true);
            const hosts = await fetchHosts();
            setHostOptions(hosts);
        } catch (error) {
            setErrorsInFetchAPIs(prev => [...prev, strings.host_api_error]);
        } finally {
            setIsHostLoading(false);
        }
    };

    const loadPurposes = async () => {
        try {
            setIsPurposeLoading(true);
            const purposes = await fetchPurposes();

            setPurposeOptions([...purposes]);
        } catch (error) {
            setErrorsInFetchAPIs(prev => [...prev, strings.purpose_api_error]);
        } finally {
            setIsPurposeLoading(false);
        }
    };

    if (errorsInFetchAPIs.length > 0) {
        toast.dismiss();
        toast.error(strings.error_fetch_message + errorsInFetchAPIs.join(", "));
    }

    useEffect(() => {
        if (isPurposeOther && purposeInputRef.current) {
            purposeInputRef.current.focus();
        }
    }, [isPurposeOther]);

    useEffect(() => {
        if (isHostDropDownOpen && hostInputRef.current) {
            hostInputRef.current.focus();
        }
    }, [isHostDropDownOpen]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            setIsHostDropDownOpen(false);
        };

        if (isHostDropDownOpen) {
            window.addEventListener("click", handleClickOutside);
        }
        return () => {
            window.removeEventListener("click", handleClickOutside);
        };
    }, [isHostDropDownOpen]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropDownOpen(false);
            }
        };

        if (isDropDownOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isDropDownOpen]);


    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        
        if(value.trim() === "") {
            setFilteredHostOption([]);
        }
        else {
            const filtered =  hostOptions.filter((host) =>
            host.full_name.toLowerCase().includes(value.toLowerCase()));

            setFilteredHostOption(filtered);
        }       
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
      
        if (!file) return;
      
        const validImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/svg+xml'];
      
        if (!validImageTypes.includes(file.type)) {
          toast.dismiss(); 
          toast.error(stringsError.visitor_image_error_message);
          return;
        }
            onChange(e);
      };
      

    const handleNumbersChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (!/^\d*$/.test(value)) return;

        if (name === strings.mobile_number_field_name && lastFetchedNumber && value !== lastFetchedNumber) {
            onChange(createSyntheticEvent(strings.visitor_name_field_name, ""));
            onChange(createSyntheticEvent(strings.visitor_email_field_name, ""));
            onChange(createSyntheticEvent(strings.visitor_aadhar_field_name, ""));
            onChange(createSyntheticEvent(strings.visitor_id_field_name, ""));
        }

        onChange(e);

        if (name === strings.mobile_number_field_name) {
            debouncedFetch(value);
        }
    };

    const debouncedFetch = useCallback(
        debounce(async (mobileNumber: string) => {
            setIsDataLoading(true);
            toast.dismiss();
            toast.loading(strings.phone_num_api_loading_toast_message, {
                duration: 2000,
                style: {
                    background: "#3B82F6",
                    color: "white",
                    fontSize: "14px",
                    padding: "6px",
                },
            });

            const response = await fetchVisitorDetails(mobileNumber);

            if (response.status_code === 200) {
                toast.dismiss();
                toast.success(strings.add_visitor_success_message);
                const visitorData = response.body;
                onChange(createSyntheticEvent(strings.visitor_name_field_name, visitorData.visitor_name));
                onChange(createSyntheticEvent(strings.visitor_email_field_name, visitorData.email));
                onChange(createSyntheticEvent(strings.visitor_aadhar_field_name, visitorData.aadhar_no));
                onChange(createSyntheticEvent(strings.visitor_id_field_name, visitorData.visitor_id));

                setLastFetchedNumber(mobileNumber);
            }
            setIsDataLoading(false);
           requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    const input = phoneNumberRef.current;
                    if (input) {
                        input.focus();
                        input.setSelectionRange(input.value.length, input.value.length);
                    }
                });
            });
        }, 1300),
        []
    );

   
    const createSyntheticEvent = (name: string, value: string) =>
        ({ target: { name, value } } as React.ChangeEvent<HTMLInputElement>);

    const handleSave = async (data: any) => {
        if (isPurposeOther) {
            await submitCustomPurpose();
        } else {
            onSubmit(data);
        }
    };


    const submitCustomPurpose = async () => {
        const trimmedPurpose = customPurpose.trim().replace(strings.other_value, "").trim();
        if (!trimmedPurpose) return null;

        try {
            setIsSubmittingPurpose(true);
            setIsPurposeLoading(true);

            const response = await addPurposes({ purpose: trimmedPurpose });
            if (response.status_code === 200) {

                const newPurpose: Purpose = response.body.data;
                onCustomPurposeSaved?.(newPurpose);
                onChange(createSyntheticEvent(strings.visitor_purpose_field_name, JSON.stringify(newPurpose)));
                toast.dismiss();
                toast.success(strings.create_purpose_api_success_message);
                setPurposeOptions((prev) => [...prev, newPurpose]);
                setCustomPurpose(strings.other_value);

            } else {
                toast.dismiss();
                toast.error(response.message);
            }
        } catch (error) {
            toast.dismiss();
            toast.error(strings.create_purpose_api_failed_message);
            return null;
        } finally {
            setIsSubmittingPurpose(false);
            setIsPurposeLoading(false);
        }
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
            <p className={`text-gray-500 font-semibold mb-7 px-6 ${styles['responsive-add-visitor-subtitle']}`}>{strings.visitor_form_subTitle}</p>
            <div className="grid grid-cols-2 gap-y-5 gap-x-5 px-6 text-[14px] font-normal ">
                <div>
                    <label className='block mb-[4px] '>{strings.mobile_number_label}<span className="required-Color">*</span></label>
                    {isDataLoading ? (
                        <div className="px-4 py-2 text-gray-500 border border-gray-400 rounded-[4px] h-[40px] flex items-center justify-between gap-2">
                            {visitorFormData.mobileNumber}
                            <svg className="animate-spin h-4 w-4 text-gray-500" viewBox="0 0 24 24">
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                />
                                <path
                                    className="opacity-85"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                />
                            </svg>

                        </div>
                    ) :
                        (
                            <input
                                name={strings.mobile_number_field_name}
                                ref={phoneNumberRef}
                                value={visitorFormData.mobileNumber}
                                autoComplete="off"
                                onChange={handleNumbersChange}
                                placeholder={strings.mobile_field_place_holder}
                                className="border p-2 rounded w-[100%] h-[40px] primary-border"
                            />)}
                </div>
                <div>
                    <label
                        className={`block mb-[4px] transition-opacity duration-300 ${isDataLoading ? "opacity-30 shimmer-effect" : "opacity-100"
                            }`}
                    >
                        {strings.name_label}
                        <span className="required-Color">*</span>
                    </label>

                    <div className={`rounded w-full h-[40px] ${isDataLoading ? "input-shimmer" : ""}`}>
                        <input
                            name={strings.visitor_name_field_name}
                            value={visitorFormData.name}
                            autoComplete="off"
                            onChange={onChange}
                            readOnly={isDataLoading}
                            placeholder={strings.name_field_place_holder}
                            className="border p-2 rounded w-full h-full primary-border bg-transparent relative z-10 transition-opacity duration-300"
                            style={{ opacity: isDataLoading ? 0.3 : 1 }}
                        />
                    </div>
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.purpose_label}<span className="required-Color">*</span></label>
                    {isPurposeLoading ? (
                        <div className="px-4 py-2 text-gray-500 border border-gray-400 rounded-[4px]  h-[40px] flex items-center justify-between gap-2">
                            {strings.loading_purpose}
                            <svg className="animate-spin h-4 w-4 text-gray-500" viewBox="0 0 24 24">
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                />
                            </svg>

                        </div>
                    ) : (
                        isPurposeOther ? (
                            <div className="relative">
                                <input
                                    ref={purposeInputRef}
                                    type="text"
                                    name={strings.visitor_purpose_field_name}
                                    autoComplete="off"
                                    value={customPurpose.startsWith(strings.other_value)
                                        ? customPurpose
                                        : `${strings.other_value} ${customPurpose.trimStart()}`}
                                    onChange={(e) => {
                                        let inputValue = e.target.value;

                                        if (!inputValue.startsWith(strings.other_value)) {
                                            inputValue = `${strings.other_value} ${inputValue.replace(/^Other:\s*/, "")}`;
                                        }

                                        const userInput = inputValue.replace(/^Other:\s*/, "").trimStart();

                                        setCustomPurpose(`${strings.other_value} ${userInput}`);
                                    }}
                                    className="border p-2 rounded w-full h-[40px] primary-border"
                                    disabled={isSubmittingPurpose}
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
                            <div className="relative" ref={dropdownRef}>
                                <div
                                    className={`border p-2 rounded w-full h-[40px] primary-border flex justify-between items-center cursor-pointer ${visitorFormData.purpose.purpose === "" ? "text-gray-400" : "text-gray-900"
                                        }`}
                                    onClick={() => setIsDropDownOpen((prev) => !prev)}
                                >
                                    <span className="truncate">
                                        {visitorFormData.purpose.purpose || strings.purpose_field_place_holder}
                                    </span>
                                    <img
                                        src={isDropDownOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
                                        alt="icon"
                                        className="w-[15px] h-[15px]"
                                    />
                                </div>

                                {isDropDownOpen && (
                                    <ul className="absolute z-20 w-full border border-gray-300 rounded bg-white max-h-[150px] overflow-y-auto shadow-md">
                                        {purposeOptions.map((purpose) => (
                                            <li
                                                key={purpose.purpose_id}
                                                onClick={() => {
                                                    setIsDropDownOpen(false);
                                                    const selectedPurpose = purposeOptions.find(
                                                        (p) => p.purpose === purpose.purpose
                                                    );
                                                    if (selectedPurpose) {
                                                        onChange(createSyntheticEvent(strings.visitor_purpose_field_name, JSON.stringify(selectedPurpose)));
                                                    }
                                                }}
                                                className="p-2 text-gray-900 hover:bg-[#DBE8FE] hover:text-[#2570EB] cursor-pointer truncate"
                                                title={purpose.purpose}
                                            >
                                                {purpose.purpose.length > 50 ? purpose.purpose.slice(0, 50) + "…" : purpose.purpose}
                                            </li>
                                        ))}
                                        <li
                                            onClick={() => {
                                                setIsPurposeOther(true);
                                                setIsDropDownOpen(false);
                                            }}
                                            className="p-2 text-gray-900 hover:bg-gray-100 cursor-pointer"
                                        >
                                            {strings.other_value}
                                        </li>
                                    </ul>
                                )}
                            </div>

                        )
                    )}
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.host_label}<span className="required-Color">*</span></label>
                    {isHostLoading ? (
                        <div className="px-4 py-2 text-gray-500 border border-gray-400 rounded-[4px] flex items-center justify-between gap-2">
                            {strings.loading_host}
                            <svg className="animate-spin h-4 w-4 text-gray-500" viewBox="0 0 24 24">
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    fill="none"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                />
                            </svg>

                        </div>
                    ) : (
                        <div className="relative w-full" onClick={handleOutOfHostSelect}>
                            <div
                                className={`rounded w-full h-[40px]  flex items-center justify-between cursor-text 
                                        ${visitorFormData.host ? "text-gray-900" : "text-gray-400"} border primary-border focus-within:border-transparent`}
                            >
                                <input
                                    type="text"
                                    placeholder={strings.host_field_place_holder}
                                    className="w-full h-full  bg-transparent outline-none border-none focus:outline-none focus:ring-0 text-gray-700 search-input-host"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsHostDropDownOpen(true);
                                    }}
                                    value={searchValue}
                                    onChange={(e) => {
                                        handleSearchChange(e)
                                        setIsHostDropDownOpen(true);
                                    }}
                                />
                            </div>

                            {isHostDropDownOpen && (
                                <div
                                    className="absolute z-20 w-full bg-white shadow-lg border rounded-md max-h-[150px] overflow-y-auto "
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {filteredHostOption.length > 0 ? (
                                        filteredHostOption.map((host) => (
                                            <div
                                                key={host.employee_id}
                                                onClick={() => {
                                                    onChange(createSyntheticEvent(strings.visitor_host_field_name, JSON.stringify(host)));
                                                    setSearchValue(host.full_name);
                                                    setIsHostDropDownOpen(false);
                                                }}
                                                className="px-3 py-1 hover:bg-[#DBE8FE] hover:text-[#2570EB] cursor-pointer"
                                            >
                                                {host.full_name}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-4 py-2 text-gray-500">{strings.no_host_found}</div>
                                    )}
                                </div>
                            )}
                        </div>

                    )}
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
                    <label
                        className={`block mb-[4px] transition-opacity duration-300 ${isDataLoading ? "opacity-30 shimmer-effect" : "opacity-100"
                            }`}
                    >{strings.aadhar_number_label}</label>
                    <div className={`rounded w-full h-[40px] ${isDataLoading ? "input-shimmer" : ""}`}>
                        <input
                            name={strings.visitor_aadhar_field_name}
                            value={visitorFormData.aadharNumber}
                            autoComplete="off"
                            onChange={onChange}
                            readOnly={isDataLoading}
                            placeholder={strings.aadhar_number_field_place_holder}
                            className="border p-2 rounded w-full h-full primary-border bg-transparent relative z-10 transition-opacity duration-300"
                            style={{ opacity: isDataLoading ? 0.3 : 1 }}
                        />
                    </div>
                </div>
                <div>
                    <label
                        className={`block mb-[4px] transition-opacity duration-300 ${isDataLoading ? "opacity-30 shimmer-effect" : "opacity-100"
                            }`}
                    >{strings.email_id_label}</label>
                    <div className={`rounded w-full h-[40px] ${isDataLoading ? "input-shimmer" : ""}`}>
                        <input
                            name={strings.visitor_email_field_name}
                            value={visitorFormData.email}
                            autoComplete="off"
                            onChange={onChange}
                            readOnly={isDataLoading}
                            placeholder={strings.email_id_field_place_holder}
                            className="border p-2 rounded w-full h-full primary-border bg-transparent relative z-10 transition-opacity duration-300"
                            style={{ opacity: isDataLoading ? 0.3 : 1 }}
                        />
                    </div>
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.visitor_image_label}</label>
                    <input
                        type="file"
                        accept="image/*"
                        name="visitorImage"
                        id="visitorImage"
                        onChange={handleImageChange}
                        placeholder={strings.visitor_image_field_place_holder}
                        className="hidden"
                    />
                    <label
                        htmlFor="visitorImage"
                        className="border p-2 rounded w-[100%] h-[40px] block cursor-pointer text-gray-400 primary-border flex items-center overflow-hidden"
                    >
                        <i className="flex items-center justify-center min-w-[22px] min-h-[22px] shadow-sm mr-2 rounded-md"><img src="/uploadImageIcon.svg" alt="icon" className="w-[12px] h-[11px] m-[5px] " /></i>
                        <span className="truncate w-full">{visitorFormData.visitorImage ? visitorFormData.visitorImage.name : strings.visitor_image_field_place_holder}</span>
                    </label>
                </div>
            </div>


            <div className="flex justify-end mt-7 pt-3 border-t border-gray-300 w-full">
                <button onClick={onCancel} className="p-auto mr-3 border border-[#A6B4BA] w-[80px] h-[36px] rounded-[8px] cursor-pointer">
                    {strings.cancel_button}
                </button>
                <button
                    onClick={(data) => handleSave(data)}
                    className={`mr-6 bg-blue-500 text-white rounded-[8px] primary-btn w-[80px] h-[36px] cursor-pointer flex items-center justify-center ${isPurposeLoading ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                    disabled={isPurposeLoading}
                >
                    {isPurposeLoading ? (
                        <svg
                            className="animate-spin h-4 w-4 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            ></circle>
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            ></path>
                        </svg>
                    ) : (
                        strings.save_button
                    )}
                </button>

            </div>
        </div>
    );
};

export default VisitorForm;

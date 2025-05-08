import React, { useState, useEffect, useRef, useCallback } from 'react';
import strings from "../../stringFiles/dashboard/employee.json";
import toast from "react-hot-toast";
import { fetchRoles, fetchDesignations, addDesignation } from '@/src/app/utils/apiServices';
import styles from "../employee.module.css";

type Role = {
    role_id: number;
    role: string;
};

type Designation = {
    designation_id: number;
    designation: string;
};

interface EmployeeFormData {
    employee_first_name: string,
    employee_last_name: string,
    employee_email_id: string,
    designation: Designation;
    role: Role;
    employee_profile_image: File | null | string;
}

interface EmployeeFormProps {
    employeeFormData: EmployeeFormData;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSubmit: (data: any) => void;
    onCancel: () => void;
    onCustomDesignationSaved?: (newDesignation: Designation) => void;
    isCreateBtnLoading: boolean;
    isEditing?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({
    employeeFormData,
    onChange,
    onSubmit,
    onCancel,
    onCustomDesignationSaved,
    isCreateBtnLoading,
    isEditing = false,
}) => {

    const designationInputRef = useRef<HTMLInputElement | null>(null);
    const designationDropDownRef = useRef<HTMLDivElement>(null);
    const roleDropdownRef = useRef<HTMLDivElement>(null);
    const roleInputRef = useRef<HTMLInputElement | null>(null);

    const [isDesignationOther, setIsDesignationOther] = useState<boolean>(false);
    const [roleOptions, setRoleOptions] = useState<Role[]>([]);
    const [filteredRoleOption, setFilteredRoleOption] = useState<Role[]>([]);
    const [designationOptions, setDesignationOptions] = useState<Designation[]>([]);
    const [searchRoleValue, setSearchRoleValue] = useState<string>("");
    const [isDesignationDropDownOpen, setIsDesignationDropDownOpen] = useState(false);
    const [isRoleDropDownOpen, setIsRoleDropDownOpen] = useState(false);
    const [isRoleLoading, setIsRoleLoading] = useState<boolean>(true);
    const [isDesignationLoading, setIsDesignationLoading] = useState<boolean>(false);
    const [customDesignation, setCustomDesignation] = useState(strings.other_value);
    const [errorsInFetchAPIs, setErrorsInFetchAPIs] = useState<string[]>([]);
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        createURLProfileImageObject();
    }, [employeeFormData.employee_profile_image]);

    const createURLProfileImageObject = () => {
        if (employeeFormData.employee_profile_image instanceof File) {
            const objectUrl = URL.createObjectURL(employeeFormData.employee_profile_image);
            setImageUrl(objectUrl);

            return () => {
                URL.revokeObjectURL(objectUrl);
            };
        } else if (typeof employeeFormData.employee_profile_image === "string") {
            setImageUrl(employeeFormData.employee_profile_image);
        } else {
            setImageUrl(null);
        }

    }

    useEffect(() => {
        if (isEditing) setSearchRoleValue(employeeFormData.role.role)
    }, [])

    useEffect(() => {
        loadRoles();
    }, []);

    useEffect(() => {
        loadDesignations();
    }, []);

    const loadRoles = async () => {
        try {
            setIsRoleLoading(true);
            const roles = await fetchRoles();
            setRoleOptions(roles);
            setFilteredRoleOption(roles);
        } catch (error) {
            setErrorsInFetchAPIs(prev => [...prev, strings.role_api_error]);
        } finally {
            setIsRoleLoading(false);
        }
    };

    const loadDesignations = async () => {
        try {
            setIsDesignationLoading(true);
            const designations = await fetchDesignations();

            setDesignationOptions([...designations]);
        } catch (error) {
            setErrorsInFetchAPIs(prev => [...prev, strings.designation_api_error]);
        } finally {
            setIsDesignationLoading(false);
        }
    };

    if (errorsInFetchAPIs.length > 0) {
        toast.dismiss();
        if (errorsInFetchAPIs.length === 1) toast.error(strings.error_fetch_message + errorsInFetchAPIs.join(""));
        toast.error(strings.error_fetch_message + errorsInFetchAPIs.join(", "));
    }

    useEffect(() => {
        if (isDesignationOther && designationInputRef.current) {
            designationInputRef.current.focus();
        }
    }, [isDesignationOther]);

    useEffect(() => {
        if (isRoleDropDownOpen === true && roleInputRef.current) {
            roleInputRef.current.focus();
        }
    }, [isRoleDropDownOpen]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (roleDropdownRef.current && !roleDropdownRef.current.contains(e.target as Node)) {
                setIsRoleDropDownOpen(false);
            }
        };

        if (isRoleDropDownOpen) {
            window.addEventListener("click", handleClickOutside);
        }

        return () => {
            window.removeEventListener("click", handleClickOutside);
        };
    }, [isRoleDropDownOpen]);


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (designationDropDownRef.current && !designationDropDownRef.current.contains(event.target as Node)) {
                setIsDesignationDropDownOpen(false);
            }
        };

        if (isDesignationDropDownOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isDesignationDropDownOpen]);


    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchRoleValue(value);

        if (value.trim() === "") {
            setFilteredRoleOption(roleOptions);
        }
        else {
            const filtered = roleOptions.filter((role) =>
                role.role.toLowerCase().includes(value.toLowerCase()));

            setFilteredRoleOption(filtered);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const validImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/svg+xml'];

        if (!validImageTypes.includes(file.type)) {
            toast.dismiss();
            toast.error(strings.employee_profile_image_error_message);
            return;
        }
        onChange(e);
    };

    const createSyntheticEvent = (name: string, value: string | null) =>
        ({ target: { name, value } } as React.ChangeEvent<HTMLInputElement>);

    const handleSave = async (data: any) => {
        if (isDesignationOther) {
            await submitCustomDesignation();
        } else {
            onSubmit(data);
        }
    };


    const submitCustomDesignation = async () => {
        const trimmedDesignation = customDesignation.trim().replace(strings.other_value, "").trim();
        if (!trimmedDesignation) return null;

        try {
            setIsDesignationLoading(true);

            const response = await addDesignation({ designation: trimmedDesignation });
            if (response.status_code === 200) {
                const newDesignation: Designation = response.body.data;
                onCustomDesignationSaved?.(newDesignation);
                onChange(createSyntheticEvent(strings.designation_field_name, JSON.stringify(newDesignation)));
                toast.dismiss();
                toast.success(strings.create_designation_api_success_message);
                setDesignationOptions((prev) => [...prev, newDesignation]);
                setCustomDesignation(strings.other_value);

            } else {
                toast.dismiss();
                toast.error(response.message);
            }
        } catch (error) {
            toast.dismiss();
            toast.error(strings.create_designation_api_failed_message);
            return null;
        } finally {
            setIsDesignationLoading(false);
        }
    };

    const handleClearProfilePhoto = () => {
        onChange(createSyntheticEvent("employee_profile_image", null));
    }

    return (
        <div className="pt-8">
            <h2 className="text-[22px] font-semibold mb-2 px-6">
                {isEditing ? strings.edit_employee_details : strings.add_employee_details}
            </h2>
            <p className={`text-gray-500 font-semibold px-6 ${styles['responsive-add-employee']}`}>{isEditing ? strings.employee_form_edit_subTitle : strings.employee_form_subTitle}</p>

            <div className="grid grid-cols-2 gap-y-5 gap-x-5 px-6 text-[14px] font-normal ">
                <div>
                    <label className='block mb-[4px]'>{strings.employee_first_name_label}<span className={styles['required-Color']}>*</span></label>
                    <input
                        name={strings.employee_first_name_field_name}
                        value={employeeFormData.employee_first_name}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.first_name_field_place_holder}
                        className={`border p-2 rounded w-[100%] h-[40px] ${styles['primary-border']}`}
                    />
                </div>

                <div>
                    <label className={`block mb-[4px]`}>{strings.employee_last_name_label}</label>
                    <input
                        name={strings.employee_last_name_field_name}
                        value={employeeFormData.employee_last_name}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.last_name_field_place_holder}
                        className={`border p-2 rounded w-[100%] h-[40px] ${styles['primary-border']}`}
                    />
                </div>

                <div>
                    <label className={`block mb-[4px]`}>{strings.employee_email_id_label}<span className={styles['required-Color']}>*</span></label>
                    <input
                        name={strings.employee_email_id_field_name}
                        value={employeeFormData.employee_email_id}
                        autoComplete="off"
                        onChange={onChange}
                        placeholder={strings.email_id_field_place_holder}
                        className={`border p-2 rounded w-[100%] h-[40px] ${styles['primary-border']}`}
                    />
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.designation_label}<span className={styles['required-Color']}>*</span></label>
                    {isDesignationLoading ? (
                        <div className="px-4 py-2 text-gray-500 border border-gray-400 rounded-[4px]  h-[40px] flex items-center justify-between gap-2">
                            {strings.loading_designation}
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
                        isDesignationOther ? (
                            <div className="relative">
                                <input
                                    ref={designationInputRef}
                                    type="text"
                                    name={strings.designation_field_name}
                                    autoComplete="off"
                                    value={customDesignation.startsWith(strings.other_value)
                                        ? customDesignation
                                        : `${strings.other_value} ${customDesignation.trimStart()}`}
                                    onChange={(e) => {
                                        let inputValue = e.target.value;

                                        if (!inputValue.startsWith(strings.other_value)) {
                                            inputValue = `${strings.other_value} ${inputValue.replace(/^Other:\s*/, "")}`;
                                        }

                                        const userInput = inputValue.replace(/^Other:\s*/, "").trimStart();

                                        setCustomDesignation(`${strings.other_value} ${userInput}`);
                                    }}
                                    className={`border p-2 rounded w-[100%] h-[40px] ${styles['primary-border']}`}
                                />
                                <i
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-auto transition-all duration-400 cursor-pointer"
                                    onClick={() => setIsDesignationOther(false)}
                                >
                                    <img
                                        src="/dropDownArrowIcon.svg"
                                        alt="icon"
                                        className="w-[15px] h-[15px]"
                                    />
                                </i>
                            </div>
                        ) : (
                            <div className="relative" ref={designationDropDownRef}>
                                <div
                                    className={`border p-2 rounded w-full h-[40px] ${styles['primary-border']} flex justify-between items-center cursor-pointer ${employeeFormData.designation.designation === "" ? "text-gray-400" : "text-gray-900"
                                        }`}
                                    onClick={() => setIsDesignationDropDownOpen((prev) => !prev)}
                                >
                                    <span className="truncate">
                                        {employeeFormData.designation.designation || strings.designation_field_place_holder}
                                    </span>
                                    <img
                                        src={isDesignationDropDownOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
                                        alt="icon"
                                        className="w-[15px] h-[15px]"
                                    />
                                </div>

                                {isDesignationDropDownOpen && (
                                    <ul className="absolute z-20 w-full border border-gray-300 rounded bg-white max-h-[110px] overflow-y-auto shadow-md">
                                        {designationOptions.map((designation) => (
                                            <li
                                                key={designation.designation_id}
                                                onClick={() => {
                                                    setIsDesignationDropDownOpen(false);
                                                    const selectedDesignation = designationOptions.find(
                                                        (d) => d.designation === designation.designation
                                                    );
                                                    if (selectedDesignation) {
                                                        onChange(createSyntheticEvent(strings.designation_field_name, JSON.stringify(selectedDesignation)));
                                                    }
                                                }}
                                                className="p-2 text-gray-900 hover:bg-[#DBE8FE] hover:text-[#2570EB] cursor-pointer truncate"
                                                title={designation.designation}
                                            >
                                                {designation.designation.length > 50 ? designation.designation.slice(0, 50) + "…" : designation.designation}
                                            </li>
                                        ))}
                                        <li
                                            onClick={() => {
                                                setIsDesignationOther(true);
                                                setIsDesignationDropDownOpen(false);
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
                    <label className='block mb-[4px]'>{strings.role_label}<span className={styles['required-Color']}>*</span></label>
                    {isRoleLoading ? (
                        <div className="px-4 py-2 text-gray-500 border border-gray-400 rounded-[4px] flex items-center justify-between gap-2">
                            {strings.loading_role}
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
                        <div className="relative w-full" ref={roleDropdownRef} >
                            <div
                                className={`rounded w-full h-[40px]  flex items-center justify-between cursor-text 
                                        ${employeeFormData.role.role ? "text-gray-900" : "text-gray-400"} border ${styles['primary-border']} focus-within:border-transparent`}
                            >
                                <input
                                    type="text"
                                    ref={roleInputRef}
                                    placeholder={strings.role_field_place_holder}
                                    className={`w-full h-full  bg-transparent outline-none border-none focus:outline-none focus:ring-0 text-gray-700 ${styles['search-input-role']}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsRoleDropDownOpen(true);
                                    }}
                                    value={searchRoleValue}
                                    onChange={(e) => {
                                        handleSearchChange(e)
                                        setIsRoleDropDownOpen(true);
                                    }}
                                />
                                <img
                                    src={isRoleDropDownOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
                                    alt="arrow"
                                    className="w-[15px] h-[15px] mr-2 cursor-pointer"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsRoleDropDownOpen(prev => !prev);
                                    }}
                                />
                            </div>

                            {isRoleDropDownOpen && (
                                <div
                                    className="absolute z-20 w-full bg-white shadow-lg border rounded-md max-h-[80px] overflow-y-auto"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {filteredRoleOption.length > 0 ? (
                                        filteredRoleOption.map((role) => (
                                            <div
                                                key={role.role_id}
                                                onClick={() => {
                                                    onChange(createSyntheticEvent(strings.role_field_name, JSON.stringify(role)));
                                                    setSearchRoleValue(role.role);
                                                    setIsRoleDropDownOpen(false);
                                                }}
                                                className="px-3 py-1 hover:bg-[#DBE8FE] hover:text-[#2570EB] cursor-pointer"
                                            >
                                                {role.role}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-4 py-2 text-gray-500">{strings.no_role_found}</div>
                                    )}
                                </div>
                            )}
                        </div>

                    )}
                </div>

                <div>
                    <label className='block mb-[4px]'>{strings.employee_profile_image_label}</label>
                    <input
                        type="file"
                        accept="image/*"
                        name="employee_profile_image"
                        id="employee_profile_image"
                        onChange={handleImageChange}
                        placeholder={strings.employee_profile_image_field_place_holder}
                        className="hidden"
                    />
                    <label
                        htmlFor="employee_profile_image"
                        className={`border p-2 rounded w-[100%] h-[40px] block cursor-pointer text-gray-400 ${styles['primary-border']}  flex items-center overflow-hidden`}
                    >
                        <i className="flex items-center justify-center min-w-[22px] min-h-[22px] shadow-sm mr-2 rounded-md"><img
                            src={imageUrl || "/uploadImageIcon.svg"}
                            alt="icon"
                            className={
                                !imageUrl
                                    ? "w-[12px] h-[11px] m-[5px]"
                                    : "w-[22px] h-[22px] rounded-md"
                            }
                        /></i>
                        <span className="truncate w-full">{employeeFormData.employee_profile_image ? (employeeFormData.employee_profile_image instanceof File ? employeeFormData.employee_profile_image.name : "") : strings.employee_profile_image_field_place_holder}</span>
                        {imageUrl && (
                            <button
                                type="button"
                                className=""
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleClearProfilePhoto();
                                }}
                            >
                                <img src="/clearPhotoIcon.svg" alt="clear" />
                            </button>
                        )}
                    </label>

                </div>
            </div>


            <div className="flex justify-end mt-7 pt-3 border-t border-gray-300 w-full">
                <button onClick={onCancel} className="p-auto mr-3 border border-[#A6B4BA] w-[80px] h-[36px] rounded-[8px] cursor-pointer">
                    {strings.cancel_button}
                </button>
                <button
                    onClick={(data) => { handleSave(data); }}
                    className={`mr-6 bg-blue-500 text-white rounded-[8px] w-[80px] h-[36px] cursor-pointer flex items-center justify-center ${styles['primary-btn']} ${isCreateBtnLoading ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                    disabled={isCreateBtnLoading}
                >
                    {isCreateBtnLoading ? (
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
                        isEditing ? strings.update_button : strings.create_button
                    )}
                </button>

            </div>
        </div>
    );
};

export default EmployeeForm;

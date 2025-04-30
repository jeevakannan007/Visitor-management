"use client"
import React, { useState, useEffect, useRef } from 'react';
import strings from '../../stringFiles/dashboard/employee.json';
import TableHeader from '../../visitor/components/Visitor-Components/VisitorTableHeaders';
import VisitorPagination from '../../visitor/components/Visitor-Components/VisitorPagination';
import VisitorTableSkeletonLoader from '@/src/Loader/VisitorTableSkeletonLoader';
import ContentLoader from 'react-content-loader';
import { getFeaturePermissionList, getEmployees } from '@/src/app/utils/apiServices';
import toast from 'react-hot-toast';
import { getLocalStorageItem, setLocalStorageItem } from '@/src/app/utils/helpers';
import NavigationSkeletonLoader from '@/src/Loader/NavigationSkeletonLoader';
import { hasPermission } from '@/src/app/RBAC-utilities/permission';
import CommonModalComponent from '../../CommonModalComponent';


type Role = {
    role_id: number;
    role: string;
};

type Designation = {
    designation_id: number;
    designation: string;
};

interface EmployeeFormData {
    employee_name: string,
    employee_email_id: string,
    designation: Designation;
    role: Role;
    employee_profile_image: File | null;
}

interface EmployeeData {
    employee_id: string,
    org_employee_id: string,
    employee_name: string,
    email_address: string,
    employee_designation: string,
    role: string,
    username: string,
    employee_profile_image: string
}

interface Props {
    employee: EmployeeData;
    onClose: () => void;
}
function Employee() {

    const searchInputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLTableCellElement>(null);

    const [showAddVisitor, setShowAddVisitor] = useState(false);
    const [employeeFormData, setEmployeeFormData] = useState<EmployeeFormData>();
    const [employeesData, setEmployeesData] = useState<EmployeeData[]>([
        {
            employee_id: "1",
            org_employee_id: "SSPL-557",
            employee_name: "Gershon",
            email_address: "satvik.gurram@synclovis.com",
            employee_designation: "Professor",
            role: "Super Admin",
            username: "gershon",
            employee_profile_image: ""
        }
    ]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [sortKey, setSortKey] = useState("employee_id");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [overflow, setOverflow] = useState("overflow-hidden");
    const [isEmployeesLoading, setIsEmployeessLoading] = useState(false);
    const [columnSortValue, setColumnSortValue] = useState<string>("-employee_id");
    const [userFullName, SetUserFullName] = useState<string>("");
    const [hasPermissionForGet, setHasPermissionForGet] = useState<boolean>(true);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [isEmployeeProfileBoxOpen, setIsEmployeeProfileBoxOpen] = useState<boolean>(false);


    const employeeColumnName: Record<string, string> = {
        "Employee ID": "employee_id",
        "Employee Name": "employee_name",
        "Email Address": "email_address",
        "Designation": "employee_designation",
        "Role": "role"
    }

    useEffect(() => {
        setHasPermissionForGet(false);
    }, [])

    useEffect(() => {
        const userInfo = getLocalStorageItem("userInfo");
        if (userInfo) {
            SetUserFullName(JSON.parse(userInfo).full_name);
        }
    }, []);

    useEffect(() => {
        fetchPermissionList();
    }, []);

    const fetchPermissionList = async () => {
        const response = await getFeaturePermissionList();

        if (response.status_code === 200) {
            setLocalStorageItem("Permission_list", JSON.stringify(response.body.feature_permission_list));
        }
    }

    useEffect(() => {
        fetchEmployees();
        setTotalEmployees(employeesData.length);
        setTotalPages(Math.ceil(employeesData.length / 10));
    }, [currentPage]);

    const fetchEmployees = async (sortColumn: string = "-employee_id", searchKey: string = "") => {
    //     if (hasPermission("visitor.view")) {
        setIsEmployeessLoading(true);
            const employee_per_page = 10;
            try {
                const getEmployeeData = {
                    page: currentPage,
                    per_page: employee_per_page,
                    sort_param: sortColumn,
                     search: searchKey ,
                   
                }
                const response = await getEmployees(getEmployeeData);
                if (response.status_code === 200) {
                    setEmployeesData(response.body.visitor_list || []);
                    const currentTotalVisitors = response.body.total_visitors;
                    setTotalEmployees(currentTotalVisitors);
                    setTotalPages(Math.ceil(currentTotalVisitors / employee_per_page));
                }
                else {
                    toast.dismiss();
                    toast.error(response.message);
                }
            } catch (error) {
                toast.dismiss();
                toast.error(strings.get_visitor_api_failed_message);
            } finally {
                setIsEmployeessLoading(false);
            }
        // }
        setIsEmployeessLoading(false);
    };


    useEffect(() => {
        setOverflow("overflow-hidden");
        const timer = setTimeout(() => {
            setOverflow("overflow-y-auto");
        }, 2000);
        return () => clearTimeout(timer);
    }, [currentPage]);

    const handleSort = (key: string) => {
        const order = sortKey === key && sortOrder === strings.asc_order ? "desc" : "asc";
        setSortKey(key);
        setSortOrder(order);
        const columnKey = (order === strings.desc_order ? "-" : "") + employeeColumnName[key];
        setColumnSortValue(columnKey);
        fetchEmployees(columnKey);
    };

    const handleSearchIconClick = () => {
        searchInputRef.current?.focus();
    };



    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchKey = e.target.value;
        fetchEmployees(columnSortValue, searchKey);
    };

    const handleSaveVisitor = (data: any) => {

        setEmployeeFormData(data);

    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    }

    const toggleMenu = () => {
        if (isDropdownOpen) {
            setIsDropdownOpen(false);
        } else {
            const buttonRect = buttonRef.current?.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (buttonRect) {
                let menuHeight = 0;
                let aboveHeight = 0;

                menuHeight += 44;
                aboveHeight -= 40;
                menuHeight += 44;
                aboveHeight -= 40;
                const above = buttonRect.bottom + menuHeight + 100 > windowHeight;
                setPosition({
                    top: above ? aboveHeight : 40,
                    left: -140,
                });

            }
            setIsDropdownOpen(true);
        }
    };

    useEffect(() => {
        const handleDropDownClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleDropDownClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleDropDownClickOutside);
        };
    }, []);

    return hasPermissionForGet ? (<NavigationSkeletonLoader />) :
        (
            <div className="w-full bg-gray-100 h-full text-[#373D42] overflow-hidden">
                <div className='w-full h-[72px] flex flex-row justify-between items-center'>
                    <div className='py-5 flex flex-row items-center'>
                        <div className='text-[18px] font-bold'>{strings.employeeManagementTitle}</div>
                    </div>
                    <div className='flex flex-row items-center'>
                        <div className='flex flex-row items-center'>
                            <img src="/defaultUserPic.svg" className='min-w-8 min-h-8' />
                            <div className='flex flex-row items-center ml-2 mr-3 text-[12px] font-normal'>
                                <span>{userFullName}</span>
                                <img src="dropDownArrowIcon.svg" className='min-w-2 min-h-2 ml-2 hidden' />
                            </div>
                        </div>
                        <img src="notificationBellIcon.svg" className='min-w-6 min-h-6 ml-6 hidden' />
                    </div>
                </div>
                <div className="mx-auto w-full h-[87%] rounded-md bg-white border border-[#A6B4BA] flex flex-col overflow-hidden">
                    <div className='h-[79px] w-full bg-white flex flex-row justify-between'>
                        <div className={`flex items-center h-full flex-1 my-auto ml-6 ${!hasPermission("visitor.view") && 'invisible'}`}>
                            <i className="flex items-center justify-center min-w-[24px] min-h-[24px] mr-3" onClick={handleSearchIconClick}><img src="/searchIcon.svg" alt="icon" className="w-[18px] h-[18px]" /></i>
                            <div className='text-[14px] text-gray/20 flex-1'>
                                <input
                                    type='text'
                                    ref={searchInputRef}
                                    name="search"
                                    autoComplete='off'
                                    placeholder={strings.search_here}
                                    className="font-bold w-full search-input p-0 !p-0"
                                    onChange={handleSearchChange}>
                                </input>
                            </div>
                        </div>
                        <div className='flex w-[227px] h-[40px] my-auto mr-4 justify-end'>
                            <button
                                className={`w-[157px] h-[40px] primary-btn rounded-md flex items-center cursor-pointer ${!hasPermission("visitor.create") && 'hidden'}`}
                                onClick={() => setShowAddVisitor(true)}>
                                <i className="flex items-center justify-center min-w-[14px] min-h-[14px]"><img src="/AddVisitorBtnIcon.svg" alt="icon" className="w-[14px] h-[14px] mr-[8px] ml-[12px]" /></i>
                                <div className='font-medium'>{strings.add_employee_btn}</div>
                            </button>
                            {/* {showAddVisitor && <AddVisitorModal
                                onClose={() => setShowAddVisitor(false)}
                                onSave={(data) => handleSaveVisitor(data)}
                                set_visitor_image={(data) => setVisitor_Image(data)} />} */}

                        </div>
                    </div>
                    {hasPermission("visitor.view") ?
                        (
                            <div className='w-full relative' style={{ height: "calc(100% - 79px)" }}>
                                <div className={`container mx-auto overflow-y-auto`} style={{ height: "calc(100% - 59px)" }}>
                                    {isEmployeesLoading || employeesData.length > 0 ?
                                        <table className="min-w-full bg-white border rounded-lg">
                                            <TableHeader
                                                headers={[
                                                    { label: "Employee ID", width: "144px" },
                                                    { label: "Employee Name", responsive: true },
                                                    { label: "Email Address", responsive: true },
                                                    { label: "Designation", responsive: true },
                                                    { label: "Role", responsive: true },
                                                    { label: "", width: "52px" }
                                                ]}
                                                sortKey={sortKey}
                                                sortOrder={sortOrder}
                                                onSort={handleSort}
                                            />
                                            {isEmployeesLoading ? (
                                                <VisitorTableSkeletonLoader />
                                            ) : (
                                                <tbody className='overflow-auto'>
                                                    {employeesData.map((employee) => (
                                                        <tr className="border-b hover:bg-[#EFF3F6] transition text-[14px] text-[#5F717B] font-normal font-['Open_Sans'] h-[11%] overflow-hidden cursor-pointer" onClick={() => {
                                                            if (!isEmployeeProfileBoxOpen) {
                                                                setIsEmployeeProfileBoxOpen(true);
                                                            }
                                                        }}>
                                                            <td className="px-3 py-[0.73%] w-[144px]">{employee.org_employee_id}</td>

                                                            <td className="px-3 py-[0.73%]  min-w-[100px] max-w-[180px]">
                                                                <div className="flex items-center space-x-3 overflow-hidden">
                                                                    <img
                                                                        src={employee.employee_profile_image || "/defaultUserPic.svg"}
                                                                        className="w-[24px] h-[24px] rounded-full shrink-0"
                                                                    />
                                                                    <span
                                                                        className="font-semibold text-[#373D42] truncate whitespace-nowrap overflow-hidden block custom-tooltip"
                                                                    >
                                                                        {employee.employee_name}
                                                                    </span>
                                                                </div>
                                                            </td>

                                                            <td
                                                                className="px-3  py-[0.73%] w-auto truncate whitespace-nowrap overflow-hidden"
                                                            >{employee.email_address}</td>

                                                            <td className="px-3  py-[0.73%] w-auto whitespace-nowrap" >{employee.employee_designation}</td>
                                                            <td className="px-3  py-[0.73%] w-auto whitespace-nowrap">{employee.role}</td>

                                                            <td
                                                                className={`pl-2 pr-3  py-[0.73%] w-[52px] text-blue-500  relative cursor-pointer`}
                                                                ref={buttonRef}
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    toggleMenu();
                                                                }}>
                                                                <img src="/optionsVisitorIcon.svg" className="w-8 h-8" />

                                                                {isDropdownOpen && (
                                                                    <div
                                                                        ref={dropdownRef}
                                                                        className={`absolute w-[174px] font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-50 transition-all `}
                                                                        style={{ top: `${position.top}px`, left: `${position.left}px` }}
                                                                    >
                                                                        <div className={`px-1 py-2`}>
                                                                            <div className={`hover:bg-blue-100 text-blue-600 rounded-md  px-2 py-2 cursor-pointer `}>
                                                                                {strings.modify_option}
                                                                            </div>
                                                                            <div className={`hover:bg-red-100 text-red-600 px-2 py-2 rounded-md cursor-pointer `}>
                                                                                {strings.delete_options}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                                {isEmployeeProfileBoxOpen && (
                                                                    <CommonModalComponent>
                                                                        {(isClickedOutOfModal) => (
                                                                            <div
                                                                                onClick={(e) => e.stopPropagation()}
                                                                                className={`bg-white p-6 rounded-lg shadow-lg w-[382px] h-[335px] transition-all duration-300
                                                                            ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                                                                                <div className='h-full w-full flex flex-col text-black font-inter'>
                                                                                    <div className=' h-[32px] w-full flex justify-between items-center'>
                                                                                        <span className='text-[#3F434D] text-[14px] font-inter font-semibold'>{strings.employee_details}</span>
                                                                                        <div className=' cursor-pointer'
                                                                                            onClick={(e) => {
                                                                                                e.stopPropagation();
                                                                                                setIsEmployeeProfileBoxOpen(false);
                                                                                            }}>
                                                                                            <img src="/closeIcon.svg" alt="Close icon" className='w-[14px] h-[14px]' />
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className="w-full h-[2px] bg-[#CBD3D6] mt-2 mb-8" />
                                                                                    <div className='w-full h-[52px] flex items-center'>
                                                                                        <div className="w-[52px] h-[52px] flex items-center justify-center">
                                                                                            <img src={"/defaultUserPic.svg"} alt="Visitor's avatar" className="w-[52px] h-[52px] rounded-full" />
                                                                                        </div>


                                                                                        <div className='w-full h-full ml-3 flex justify-between items-center font-inter'>

                                                                                            <div className='flex flex-col justify-center'>
                                                                                                <div className='text-[18px] font-medium text-[#373D42]'>{employee.employee_name}</div>
                                                                                                <div className='text-[12px] font-normal text-[#7A8C96]'>{employee.email_address}</div>
                                                                                            </div>


                                                                                            <div className="flex items-center">
                                                                                                <img src="editIcon.svg" />
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div className='w-full h-[181px] border-t border-t-[#CBD3D6] mt-5 '>

                                                                                        <div className='mt-7'>
                                                                                            <div className=' w-full flex'>
                                                                                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                                    {strings.employee_id_label}
                                                                                                </span>
                                                                                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                                                                                    {employee.org_employee_id}
                                                                                                </span>
                                                                                            </div>

                                                                                            <div className=' w-full flex'>
                                                                                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                                    {strings.designation_label}
                                                                                                </span>
                                                                                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                                                                                    {employee.employee_designation}
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className=' w-full flex'>
                                                                                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                                    {strings.role_label}
                                                                                                </span>
                                                                                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                                                                                    {employee.role}
                                                                                                </span>
                                                                                            </div>
                                                                                            <div className=' w-full flex'>
                                                                                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                                    {strings.username_label}
                                                                                                </span>
                                                                                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                                                                                    {employee.username}
                                                                                                </span>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </CommonModalComponent>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            )}
                                        </table>
                                        : <div className='h-full w-full flex justify-center items-center'>{strings.no_employee}</div>
                                    }
                                </div>
                                <div className={`absolute w-full h-[59px] bottom-0 right-0`}>
                                    {isEmployeesLoading ?
                                        <div className='flex items-center justify-between px-6 w-full h-full'>
                                            <ContentLoader
                                                width={250}
                                                viewBox={`0 0 250 32`}
                                                backgroundColor="#f3f3f3"
                                                foregroundColor="#ecebeb"
                                            >
                                                <rect x="0" y="0" rx="12" ry="12" width={250} height="24" />
                                            </ContentLoader>
                                            <ContentLoader
                                                width={100}
                                                viewBox={`0 0 100 32`}
                                                backgroundColor="#f3f3f3"
                                                foregroundColor="#ecebeb"
                                            >
                                                <rect x="0" y="0" rx="12" ry="12" width={100} height="24" />
                                            </ContentLoader>
                                        </div>
                                        : <VisitorPagination
                                            currentPage={currentPage}
                                            totalPages={totalPages}
                                            totalCount={totalEmployees}
                                            onPageChange={(page) => handlePageChange(page)}
                                            pageComponent='employee'
                                        />}
                                </div>
                            </div>
                        ) : (
                            <div className='flex h-full w-full justify-center items-center'>
                                {strings.get_visitor_permission_false}
                            </div>

                        )}
                </div>
            </div>
        )
}
export default Employee;
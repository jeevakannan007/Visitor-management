"use client"
import React, { useState, useEffect, useRef, useCallback } from 'react';
import strings from '../../stringFiles/dashboard/employee.json';
import TableHeader from '../../visitor/components/Visitor-Components/VisitorTableHeaders';
import ContentLoader from 'react-content-loader';
import { getFeaturePermissionList, getEmployees, deleteEmployee } from '@/src/app/utils/apiServices';
import toast from 'react-hot-toast';
import { getLocalStorageItem, setLocalStorageItem } from '@/src/app/utils/helpers';
import NavigationSkeletonLoader from '@/src/Loader/NavigationSkeletonLoader';
import { hasPermission } from '@/src/app/RBAC-utilities/permission';
import CommonModalComponent from '../../CommonModalComponent';
import EmployeeTableSkeletonLoader from '@/src/Loader/EmployeeTableSkeletonLoader copy';
import Pagination from '../../visitor/components/Visitor-Components/VisitorPagination';
import debounce from 'lodash.debounce';
import AddEmployeeModal from './AddEmployee';
import ConfirmSignOut from "@/src/app/ConfirmSignOut";
import { removeToken } from "../../utils/CookiesManagement";
import { removeAllLocalStorageItem } from "../../utils/helpers";
import styles from "../../change-password.module.css";
import ChangePassword from '../../ChangePassword';
import EditEmployeeModal from './EditEmployee';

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

type EmployeeProps = {
    onToggleMenu?: () => void;
};

function Employee({ onToggleMenu }: EmployeeProps) {

    const searchInputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const buttonRefs = useRef<{ [key: string]: HTMLTableCellElement | null }>({});

    const [employeesData, setEmployeesData] = useState<EmployeeData[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [sortKey, setSortKey] = useState("Employee Name");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [isEmployeesLoading, setIsEmployeessLoading] = useState(false);
    const [columnSortValue, setColumnSortValue] = useState<string>("employee_first_name");
    const [userFullName, SetUserFullName] = useState<string>("");
    const [isEmployeePageLoading, setIsEmployeePageLoading] = useState<boolean>(true);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [isEmployeeProfileBoxOpen, setIsEmployeeProfileBoxOpen] = useState<boolean>(false);
    const [activeDropdownId, setActiveDropdownId] = useState<number | null>(null);
    const [showAddEmployee, setShowAddEmployee] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState<EmployeeData | null>(null);
    const [showEditEmployeePopUp, setShowEditEmployeePopUp] = useState<boolean>(false);
    const [editEmployeeData, setEditEmployeeData] = useState<EmployeeData | null>(null);
    const [showDeleteEmployeePopUp, setShowDeleteEmployeePopUp] = useState<boolean>(false);
    const [deleteEmployeeId, setDeleteEmployeeId] = useState<number | null>(null);
    const [isDeleteBtnLoading, setIsDeleteBtnLoading] = useState<boolean>(false);
    const [searchValue, setSearchValue] = useState('');

  const [smallModel, setSmallmodel] = useState(false);
  const [ischangePasswordModel, setIsChangePasswordModel] = useState(false);
  const [isSignOutBoxOpened, setIsSignOutBoxOpened] = useState(false);


    
  
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setSmallmodel(false);
        }
      };
    
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);
    

  
    const employeeColumnName: Record<string, string> = {
        "Employee ID": "org_employee_id",
        "Employee Name": "employee_first_name",
        "Email Address": "email_address",
        "Designation": "employee_designation",
        "Role": "role"
    }

    useEffect(() => {
        setIsEmployeePageLoading(false)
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

    useEffect(() => {
        if (employeesData.length === 0 && currentPage > 1)
        {
            setCurrentPage((prev) => prev-1)
        }
    }, [employeesData])

    const fetchEmployees = async (sortColumn: string = "employee_first_name", searchKey: string = "") => {
        if (hasPermission(strings.employee_view)) {
            setIsEmployeessLoading(true);
            const employee_per_page = 10;
            try {
                const getEmployeeData = {
                    page: currentPage,
                    per_page: employee_per_page,
                    sort_param: sortColumn,
                    search: searchKey,

                }
                const response = await getEmployees(getEmployeeData);
                if (response.status_code === 200) {
                    setEmployeesData(response.body.employee_list || []);
                    const currentTotalEmployees = response.body.total_employees;
                    setTotalEmployees(currentTotalEmployees);
                    setTotalPages(Math.ceil(currentTotalEmployees / employee_per_page));
                }
                else {
                    toast.dismiss();
                    toast.error(response.message);
                }
            } catch (error) {
                toast.dismiss();
                toast.error(strings.get_employee_api_failed_message);
            } finally {
                setIsEmployeessLoading(false);
            }
        }
        setIsEmployeessLoading(false);
    };

    const handleSort = (key: string) => {
        const order = sortKey === key && sortOrder === strings.asc_order ? "desc" : "asc";
        setSortKey(key);
        setSortOrder(order);
        const columnKey = (order === strings.desc_order ? "-" : "") + employeeColumnName[key];
        setColumnSortValue(columnKey);
        fetchEmployees(columnKey, searchValue);
    };

    const handleSearchIconClick = () => {
        searchInputRef.current?.focus();
    };

    const debouncedFetch = useCallback(
        debounce(async (searchKey: string) => {
            if (hasPermission(strings.employee_view)) {
                fetchEmployees(columnSortValue, searchKey);
                setTimeout(() => {
                    const input = searchInputRef.current;
                    input?.focus();
                }, 100);
            }
        }, 800),
        []
    );


    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchKey = e.target.value.trim();
        setSearchValue(searchKey); 
        
        if (searchKey !== searchValue) {
            debouncedFetch(searchKey.trim()); 
        }
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    }

    const toggleMenu = (employeeId: number) => {
        if (isDropdownOpen) {
            setIsDropdownOpen(false);
        } else {
            const buttonRect = buttonRefs.current[employeeId]?.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (buttonRect) {
                let menuHeight = 0;
                let aboveHeight = 0;
                if (hasPermission(strings.employee_update)) {
                    menuHeight += 44;
                    aboveHeight -= 40;
                }
                if (hasPermission(strings.employee_delete)) {
                    menuHeight += 44;
                    aboveHeight -= 40;
                }
                const above = buttonRect.bottom + menuHeight + 80 > windowHeight;
                setPosition({
                    top: above ? aboveHeight : 40,
                    left: -140,
                });
            }

            setIsDropdownOpen(true);
        }
    };

    const handleSignOut = () => {
        removeAllLocalStorageItem();
        removeToken("auth-token");
        removeToken("csrftoken");
        window.location.href = "/sign-in";
      };

    const handleClickOutside = (event: MouseEvent) => {
        const activeDropdown = dropdownRef.current;
        const activeButton = buttonRefs.current[activeDropdownId ?? ""];

        if (
            activeDropdown &&
            !activeDropdown.contains(event.target as Node) &&
            activeButton &&
            !activeButton.contains(event.target as Node)
        ) {
            setIsDropdownOpen(false);
            setActiveDropdownId(null);
        }
    };

    useEffect(() => {

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [activeDropdownId]);

    const handleConfirmedDelete = async (employee_id: number) => {
        setIsDeleteBtnLoading(true);
        try {
            const response = await deleteEmployee(employee_id);
            if (response.status_code === 200) {
                toast.dismiss();
                toast.success(response.body.message);
                fetchEmployees();
                setDeleteEmployeeId(null);
            }
            else {
                toast.dismiss();
                toast.error(response.message);
            }
            setIsDeleteBtnLoading(false);
        }
        catch (error: any) {
            toast.dismiss();
            toast.error(error.message || strings.something_went_wrong);
        }
    }

    return isEmployeePageLoading ? (<NavigationSkeletonLoader />) :
        (
            <div className="w-full bg-gray-100 h-full text-[#373D42] overflow-auto"
            onClick={() => setSmallmodel(false)}>
                <div className='w-full h-[72px] flex flex-row justify-between items-center'>
                    <div className='py-5 flex flex-row items-center'>
                        <img src="sideMenu.svg" className='w-6 h-6 md:hidden block mr-3' onClick={onToggleMenu} />
                        <div className='text-[18px] font-bold'>{strings.employeeManagementTitle}</div>
                    </div>
                    <div className='flex flex-row items-center'>
                        <div className='flex flex-row items-center'>
                            <img src="/defaultUserPic.svg" className='min-w-8 min-h-8' />
                            <div className='flex flex-row items-center ml-2 mr-3 text-[12px] font-normal'>
                                {/********/}
                                <div className="relative inline-block" ref={dropdownRef}>
      <div className="flex items-center">
        <span
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setSmallmodel((prev) => !prev);
          }}
        >
          {userFullName}
        </span>
        <img
          src="dropDownArrowIcon.svg"
          className={`min-w-2 min-h-2 ml-2 cursor-pointer transition-transform duration-50 ${
            smallModel ? 'rotate-180' : ''
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setSmallmodel((prev) => !prev);
          }}
          alt="Toggle Arrow"
        />
      </div>

      {smallModel && (
        <div className={`absolute w-[170px] right-1 mt-2 font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-10 ${styles['animate-fade-down']}`}>
          <div className="py-1">
            {/* Change Password */}
            <div
              className="rounded-md px-2 py-2 mx-1 hover:bg-[#EFF3F6] cursor-pointer transition-colors"
              onClick={() => {
                setIsChangePasswordModel(true);
                setSmallmodel(true);
              }}
            >
              <div className="flex items-center gap-2">
                <img src="/changeIcon.svg" alt="Change Icon" className="w-5 h-6" />
                <span className="text-[#5F717B] text-[14px] font-opensans inline">
                  {strings.change_password}
                </span>
              </div>
            </div>

            {/* Sign Out */}
            <div
              className="px-3 py-2 rounded-md mx-1 hover:bg-[#EFF3F6] cursor-pointer transition-colors"
              onClick={() => {
                setIsSignOutBoxOpened(true);
                setSmallmodel(true);
              }}
            >
              <div className="flex items-center gap-2">
                <img src="/signOutIcon.svg" alt="Sign Out Icon" />
                <span className="text-[#5F717B] text-[14px] font-opensans font-medium">
                  {strings.sign_out_label}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {ischangePasswordModel && (
        <ChangePassword onClose={() => setIsChangePasswordModel(false)} />
      )}
      {isSignOutBoxOpened && (
        <ConfirmSignOut
          onConfirmed={handleSignOut}
          onClose={() => setIsSignOutBoxOpened(false)}
        />
      )}
    </div>




                            </div>
                        </div>
                        <img src="notificationBellIcon.svg" className='min-w-6 min-h-6 ml-6 hidden' />
                    </div>
                </div>
                <div className="mx-auto w-full h-[87%] rounded-md bg-white border border-[#A6B4BA] flex flex-col overflow-auto">
                    <div className='h-[79px] w-full bg-white flex flex-row justify-between'>
                        <div className={`flex items-center h-full flex-1 my-auto ml-6 mr-3 ${!hasPermission(strings.employee_view) && 'invisible'}`}>
                            <i className="flex items-center justify-center min-w-[24px] min-h-[24px] mr-3" onClick={handleSearchIconClick}><img src="/searchIcon.svg" alt="icon" className="w-[18px] h-[18px]" /></i>
                            <div className='text-[14px] text-gray/20 flex-1'>
                                <input
                                    type='text'
                                    ref={searchInputRef}
                                    name="search"
                                    autoComplete='off'
                                    value={searchValue}
                                    placeholder={strings.search_here}
                                    className={`font-bold w-full  p-0 !p-0 search-input`}
                                    onChange={handleSearchChange}>
                                </input>
                            </div>
                        </div>
                        <div className='flex sm:w-[157px] w-[77px] h-[40px] my-auto mr-4 justify-end'>
                            <button
                                className={`w-[157px] h-[40px]  rounded-md flex items-center cursor-pointer primary-btn ${!hasPermission(strings.employee_create) && 'hidden'}`}
                                onClick={() => setShowAddEmployee(true)}>
                                <i className="flex items-center justify-center min-w-[14px] min-h-[14px]"><img src="/AddVisitorBtnIcon.svg" alt="icon" className="w-[14px] h-[14px] mr-[8px] ml-[12px]" /></i>
                                <div className='font-medium'>{strings.add_btn}<span className='sm:flex sm:inline hidden'>{strings.employee_btn}</span></div>
                            </button>
                            {showAddEmployee && <AddEmployeeModal
                                onClose={() => setShowAddEmployee(false)}
                                onSave={(data) => {
                                    fetchEmployees();
                                }}
                            />}

                        </div>
                    </div>
                    {hasPermission(strings.employee_view) ?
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
                                                <EmployeeTableSkeletonLoader />
                                            ) : (
                                                <tbody className='overflow-auto'>
                                                    {employeesData.map((employee) => (
                                                        <tr className="border-b hover:bg-[#EFF3F6] transition text-[14px] text-[#5F717B] font-normal font-['Open_Sans'] h-[11%] overflow-hidden cursor-pointer" onClick={() => {
                                                            if (!isEmployeeProfileBoxOpen) {
                                                                setSelectedEmployee(employee);
                                                                setIsEmployeeProfileBoxOpen(true);
                                                            }
                                                        }}>
                                                            <td className="px-3 py-[0.73%] min-w-[144px]">{employee.org_employee_id}</td>

                                                            <td className="px-3 py-[0.73%]  min-w-[100px] max-w-[180px]">
                                                                <div className="flex items-center space-x-3 overflow-hidden">
                                                                    <img
                                                                        src={employee.employee_profile_image || "/defaultUserPic.svg"}
                                                                        className="w-[24px] h-[24px] rounded-full shrink-0"
                                                                    />
                                                                    <span
                                                                        className="font-semibold text-[#373D42] truncate whitespace-nowrap overflow-hidden block"
                                                                        title={`${employee.employee_first_name} ${employee.employee_last_name !== null ? employee.employee_last_name : ''}`.replace(/(.{25})/g, "$1\n")}
                                                                    >
                                                                        {`${employee.employee_first_name} ${employee.employee_last_name !== null ? employee.employee_last_name : ''}`}
                                                                    </span>
                                                                </div>
                                                            </td>

                                                            <td
                                                                className="px-3  py-[0.73%] min-w-[80px] max-w-[180px] truncate whitespace-nowrap overflow-hidden"
                                                                title={employee.email_address.replace(/(.{25})/g, "$1\n")}
                                                            >{employee.email_address}</td>

                                                            <td className="px-3  py-[0.73%] min-w-[70px] max-w-[180px] whitespace-nowrap" >{employee.employee_designation}</td>
                                                            <td className="px-3  py-[0.73%] min-w-[100px] max-w-[180px] whitespace-nowrap">{employee.role}</td>

                                                            <td
                                                                className={`pl-2 pr-3  py-[0.73%] min-w-[52px] text-blue-500  relative cursor-pointer`}
                                                                ref={(el) => {
                                                                    buttonRefs.current[employee.employee_id] = el;
                                                                }}
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    if (activeDropdownId === employee.employee_id) {
                                                                        setActiveDropdownId(null);
                                                                    } else {
                                                                        toggleMenu(employee.employee_id);
                                                                        setActiveDropdownId(employee.employee_id);
                                                                    }
                                                                }}

                                                            >
                                                                <img src="/optionsVisitorIcon.svg" className="w-8 h-8" />

                                                                {activeDropdownId === employee.employee_id && (
                                                                    <div
                                                                        ref={dropdownRef}
                                                                        className={`absolute w-[174px] font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-10 transition-all ${!(hasPermission(strings.employee_update) || hasPermission(strings.employee_delete)) && 'hidden'}`}
                                                                        style={{ top: `${position.top}px`, left: `${position.left}px` }}
                                                                    >
                                                                        <div className="px-1 py-2">
                                                                            <div className={`hover:bg-blue-100 text-blue-600 rounded-md px-2 py-2 cursor-pointer ${!hasPermission(strings.employee_update) && 'hidden'}`}
                                                                                onClick={() => {
                                                                                    setShowEditEmployeePopUp(true);
                                                                                    setEditEmployeeData(employee);
                                                                                }
                                                                                }>
                                                                                {strings.modify_option}
                                                                            </div>
                                                                            <div className={`hover:bg-red-100 text-red-600 px-2 py-2 rounded-md cursor-pointer ${!hasPermission(strings.employee_delete) && 'hidden'}`}
                                                                                onClick={() => {
                                                                                    setDeleteEmployeeId(employee.employee_id);
                                                                                    setShowDeleteEmployeePopUp(true);
                                                                                }
                                                                                }>
                                                                                {strings.delete_options}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}

                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            )}
                                            {showEditEmployeePopUp && editEmployeeData && <EditEmployeeModal
                                                employeeData={editEmployeeData}
                                                onClose={() => {
                                                    setEditEmployeeData(null);
                                                    setShowEditEmployeePopUp(false)
                                                }}
                                                onUpdate={() => {
                                                    setEditEmployeeData(null);
                                                    setShowEditEmployeePopUp(false);
                                                    fetchEmployees();
                                                }
                                                }
                                            />
                                            }
                                            {showDeleteEmployeePopUp && deleteEmployeeId && (
                                                <CommonModalComponent>
                                                    {(isClickedOutOfModal) => (
                                                        <div className={`relative bg-white rounded-lg shadow-lg md:w-[480px] w-[350px] h-[138px] transition-all duration-300
                                                                            ${isClickedOutOfModal ? "scale-105" : "scale-100"}`} >

                                                            <div className='mx-6 mt-7 mb-6 text-[16px]'>
                                                                <div className='w-full flex justify-center'>
                                                                    <span className=' font-normal'>{strings.delete_employee_confirm_msg}</span>
                                                                </div>
                                                                <div className="flex justify-between mt-7 w-full font-semibold">
                                                                    <button onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setDeleteEmployeeId(null);
                                                                        setShowDeleteEmployeePopUp(false);
                                                                    }}
                                                                        className="p-auto border border-[#A6B4BA] md:w-[208px] w-[120px] h-[40px] rounded-[8px] cursor-pointer">
                                                                        {strings.cancel_button}
                                                                    </button>
                                                                    <button onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        handleConfirmedDelete(deleteEmployeeId);
                                                                    }}
                                                                        className="p-auto  bg-blue-500 rounded-[8px] primary-btn md:w-[208px] w-[120px] h-[40px] flex items-center justify-center cursor-pointer">
                                                                        {isDeleteBtnLoading ? (
                                                                            <svg
                                                                                className="animate-spin h-6 w-6 text-white"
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
                                                                        ) : (strings.yes_btn)}
                                                                    </button>
                                                                </div>
                                                            </div>

                                                        </div>
                                                    )}
                                                </CommonModalComponent>
                                            )}
                                            {isEmployeeProfileBoxOpen && selectedEmployee && (
                                                <CommonModalComponent>
                                                    {(isClickedOutOfModal) => (
                                                        <div
                                                            onClick={(e) => e.stopPropagation()}
                                                            className={`bg-white p-6 rounded-lg shadow-lg md:w-[382px] w-[332px] transition-all duration-300
                                                        ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                                                            <div className='h-full w-full flex flex-col text-black font-inter'>
                                                                <div className=' h-[32px] w-full flex justify-between items-center'>
                                                                    <span className='text-[#3F434D] text-[14px] font-inter font-semibold'>{strings.employee_details}</span>
                                                                    <div className=' cursor-pointer'
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setIsEmployeeProfileBoxOpen(false);
                                                                            setSelectedEmployee(null);
                                                                        }}>
                                                                        <img src="/closeIcon.svg" alt="Close icon" className='w-[14px] h-[14px]' />
                                                                    </div>
                                                                </div>
                                                                <div className="w-full h-[2px] bg-[#CBD3D6] mt-2 mb-8" />
                                                                <div className='w-full h-[52px] flex items-center'>
                                                                    <div className="w-[52px] h-[52px] flex items-center justify-center">
                                                                        <img src={selectedEmployee.employee_profile_image || "/defaultUserPic.svg"} alt="Employee's avatar" className="w-[52px] h-[52px] rounded-full" />
                                                                    </div>


                                                                    <div className='w-full h-full ml-3 flex justify-between items-center font-inter'>

                                                                        <div className='flex flex-col justify-center'>
                                                                            <div className='text-[18px] font-medium text-[#373D42]' title={`${selectedEmployee.employee_first_name} ${selectedEmployee.employee_last_name !== null ? selectedEmployee.employee_last_name : ''}`.replace(/(.{25})/g, "$1\n")}>{`${selectedEmployee.employee_first_name} ${selectedEmployee.employee_last_name !== null ? selectedEmployee.employee_last_name : ''}`.length > 25 ? `${selectedEmployee.employee_first_name} ${selectedEmployee.employee_last_name !== null ? selectedEmployee.employee_last_name: ''}`.slice(0, 25) + "..." : `${selectedEmployee.employee_first_name} ${selectedEmployee.employee_last_name !== null ? selectedEmployee.employee_last_name : ''}` }</div>
                                                                            <div className='text-[12px] font-normal text-[#7A8C96]'title={selectedEmployee.email_address.replace(/(.{25})/g, "$1\n")} >{selectedEmployee.email_address.length > 35 ? selectedEmployee.email_address.slice(0, 35) + "..." : selectedEmployee.email_address}</div>
                                                                        </div>


                                                                        <div className="flex items-center" onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setIsEmployeeProfileBoxOpen(false);
                                                                            setSelectedEmployee(null);
                                                                            setShowEditEmployeePopUp(true);
                                                                            setEditEmployeeData(selectedEmployee);
                                                                        }}>
                                                                            <img src="editIcon.svg" />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <div className='w-full border-t border-t-[#CBD3D6] mt-5 '>

                                                                    <div className='mt-7'>
                                                                        <div className=' w-full flex'>
                                                                            <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                {strings.employee_id_label}
                                                                            </span>
                                                                            <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                                                                {selectedEmployee.org_employee_id}
                                                                            </span>
                                                                        </div>

                                                                        <div className=' w-full flex'>
                                                                            <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                {strings.designation_label}
                                                                            </span>
                                                                            <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block whitespace-normal'>
                                                                                {selectedEmployee.employee_designation}
                                                                            </span>
                                                                        </div>
                                                                        <div className=' w-full flex'>
                                                                            <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                {strings.role_label}
                                                                            </span>
                                                                            <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block whitespace-normal'>
                                                                                {selectedEmployee.role}
                                                                            </span>
                                                                        </div>
                                                                        <div className=' w-full flex'>
                                                                            <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                                                                {strings.username_label}
                                                                            </span>
                                                                            <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                                                                {selectedEmployee.username}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </CommonModalComponent>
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
                                        : <Pagination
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
                                {strings.get_employee_permission_false}
                            </div>

                        )}
                </div>
            </div>
        )
}
export default Employee;
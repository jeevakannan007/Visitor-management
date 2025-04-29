"use client"
import React, { useState, useEffect, useRef } from 'react';
import strings from '../stringFiles/dashboard/employee.json';
import { format } from "date-fns";
import TableHeader from '../visitor/components/Visitor-Components/VisitorTableHeaders';
import VisitorPagination from '../visitor/components/Visitor-Components/VisitorPagination';
import VisitorTableSkeletonLoader from '@/src/Loader/VisitorTableSkeletonLoader';
import ContentLoader from 'react-content-loader';
import { getFeaturePermissionList, getVisitors } from '@/src/app/utils/apiServices';
import toast from 'react-hot-toast';
import { getLocalStorageItem, setLocalStorageItem } from '@/src/app/utils/helpers';
import NavigationSkeletonLoader from '@/src/Loader/NavigationSkeletonLoader';
import { hasPermission } from '@/src/app/RBAC-utilities/permission';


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
    employee_name: string,
    email_address: string,
    employee_designation: string,
    role: string,
    username: string,
    employee_profile_image: string
}

function Employee() {

    const searchInputRef = useRef<HTMLInputElement>(null);

    const [showAddVisitor, setShowAddVisitor] = useState(false);
    const [employeeFormData, setEmployeeFormData] = useState<EmployeeFormData>();
    const [employeesData, setEmployeesFormData] = useState<EmployeeData[]>([
        {
            employee_id: "SSPL-557",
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
        // fetchVisitor();
        setTotalEmployees(employeesData.length);
        setTotalPages(Math.ceil(employeesData.length / 10));
    }, [currentPage]);

    // const fetchVisitor = async (sortColumn: string = "-check_in", searchKey: string = "") => {
    //     if (hasPermission("visitor.view")) {
    //         setIsVisitorsLoading(true);
    //         const visitor_per_page = 10;
    //         try {
    //             const getVisitorData = {
    //                 page: currentPage,
    //                 per_page: visitor_per_page,
    //                 sort_param: sortColumn,
    //                 ...(searchKey !== "" ? { search: searchKey } : {}),
    //                 ...(selectedRange?.startDate && selectedRange?.endDate
    //                     ? {
    //                         start_date: format(selectedRange.startDate, strings.format_date_string),
    //                         end_date: format(selectedRange.endDate, strings.format_date_string),
    //                     }
    //                     : {})
    //             }
    //             const response = await getVisitors(getVisitorData);
    //             if (response.status_code === 200) {
    //                 setVisitorsFormData(response.body.visitor_list || []);
    //                 const currentTotalVisitors = response.body.total_visitors;
    //                 setTotalVisitors(currentTotalVisitors);
    //                 setTotalPages(Math.ceil(currentTotalVisitors / visitor_per_page));
    //             }
    //             else {
    //                 toast.dismiss();
    //                 toast.error(strings.get_visitor_api_failed_message);
    //             }
    //         } catch (error) {
    //             toast.dismiss();
    //             toast.error(strings.get_visitor_api_failed_message);
    //         } finally {
    //             setIsVisitorsLoading(false);
    //         }
    //     }
    //     setIsVisitorsLoading(false);
    // };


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
        // fetchVisitor(columnKey);
    };

    const handleSearchIconClick = () => {
        searchInputRef.current?.focus();
    };



    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const searchKey = e.target.value;
        // fetchVisitor(columnSortValue, searchKey);
    };

    const handleSaveVisitor = (data: any) => {

        setEmployeeFormData(data);

    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    }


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
                                                    {employeesData.map((employee, index) => (
                                                        // <VisitorRowComponent key={visitor.entry_id} visitorData={visitor} index={index} />
                                                        <tr className="border-b hover:bg-[#EFF3F6] transition text-[14px] text-[#5F717B] font-normal font-['Open_Sans'] h-[11%] overflow-hidden cursor-pointer" > // onClick Event
                                                            <td className="px-3 py-[0.73%] w-[144px]">{employee.employee_id}</td>

                                                            <td className="px-3 py-[0.73%]  min-w-[100px] max-w-[180px]">
                                                                <div className="flex items-center space-x-3 overflow-hidden">
                                                                    <img
                                                                        src={employee.employee_profile_image || "/defaultUserPic.svg"}
                                                                        className="w-[24px] h-[24px] rounded-full shrink-0"
                                                                    />
                                                                    <span
                                                                        // ref={nameRef}
                                                                        className="font-semibold text-[#373D42] truncate whitespace-nowrap overflow-hidden block custom-tooltip"
                                                                        title={isNameTruncated ? employee.employee_name : ''}
                                                                    >
                                                                        {employee.employee_name}
                                                                    </span>
                                                                </div>
                                                            </td>


                                                            <td
                                                                ref={hostNameRef}
                                                                className="px-3  py-[0.73%] w-auto truncate whitespace-nowrap overflow-hidden"
                                                                title={isHostTruncated ? visitorData.host_name : ""}>{visitorData.host_name}</td>

                                                            <td className="px-3  py-[0.73%] w-[204px] whitespace-nowrap" >{format(parseISO(visitorData.check_in), strings.date__time_format_string)}</td>
                                                            <td className="px-3  py-[0.73%] w-[204px] whitespace-nowrap">{checkOutTime && format(parseISO(checkOutTime), strings.date__time_format_string) || "-- -- -- --"}</td>

                                                            <td className="pl-2 pr-3  py-[0.73%] w-[160px] text-[12px]" >
                                                                <span
                                                                    className={`
                                                                    pl-2 pr-3 py-[2px] rounded-md text-sm  whitespace-nowrap
                                                                    ${status === "Checked-In" ? "bg-green-100 text-green-600 border border-green-600 " : "bg-blue-100 text-blue-600 border border-blue-600"}
                                                                `}
                                                                >
                                                                    {status}
                                                                </span>
                                                            </td>


                                                            <td
                                                                className={`pl-2 pr-3  py-[0.73%] w-[52px] text-blue-500  relative ${(hasPermission("visitor.update") || (hasPermission("visitor.checkout") && status !== strings.check_out_value) || hasPermission("visitor.delete")) ? 'cursor-pointer' : 'pointer-events-none'}`}
                                                                ref={buttonRef} onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    toggleMenu();
                                                                }}>
                                                                <img src="/optionsVisitorIcon.svg" className="w-8 h-8" />

                                                                {isDropdownOpen && (
                                                                    <div
                                                                        ref={dropdownRef}
                                                                        className={`absolute w-[174px] font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-50 transition-all  ${(status === strings.check_out_value || !hasPermission("visitor.checkout")) && 'hidden'}`}
                                                                        style={{ top: `${position.top}px`, left: `${position.left}px` }}
                                                                    >
                                                                        <div className={`px-1 py-2 `}>
                                                                            <div className={`hover:bg-blue-100 text-blue-600 rounded-md  px-2 py-2 cursor-pointer hidden ${!hasPermission("visitor.update") && 'hidden'}`}>
                                                                                {strings.modify_option}
                                                                            </div>
                                                                            <div className={`hover:bg-gray-100 text-gray-800 px-2 py-2 rounded-md cursor-pointer ${(status === strings.check_out_value || !hasPermission("visitor.checkout")) && 'hidden'}`} onClick={handleConfirmCheckOutOpen}>
                                                                                {strings.mark_checkout_options}
                                                                            </div>
                                                                            <div className={`hover:bg-red-100 text-red-600 px-2 py-2 rounded-md cursor-pointer hidden ${!hasPermission("visitor.delete") && 'hidden'}`}>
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
                                        </table>
                                        : <div className='h-full w-full flex justify-center items-center'>{strings.no_visitor}</div>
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
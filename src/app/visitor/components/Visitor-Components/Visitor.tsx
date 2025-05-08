"use client";
import React, { useState, useEffect, useRef } from "react";
import strings from "../../../stringFiles/dashboard/visitor.json";
import Calendar from "./ModalComponents/Calender";
import { format } from "date-fns";
import AddVisitorModal from "./ModalComponents/AddVisitor";
import TableHeader from "./VisitorTableHeaders";
import Pagination from "./VisitorPagination";
import VisitorRowComponent from "./VisitorRowComponent";
import OTPVerfication from "./ModalComponents/OTPVerfication";
import VisitorTableSkeletonLoader from "@/src/Loader/VisitorTableSkeletonLoader";
import ContentLoader from "react-content-loader";
import {
  getFeaturePermissionList,
  getVisitors,
} from "@/src/app/utils/apiServices";
import toast from "react-hot-toast";
import {
  getLocalStorageItem,
  setLocalStorageItem,
} from "@/src/app/utils/helpers";
import NavigationSkeletonLoader from "@/src/Loader/NavigationSkeletonLoader";
import { hasPermission } from "@/src/app/RBAC-utilities/permission";
import ChangePassword from "@/src/app/ChangePassword";
import DoorwayLayout from "@/src/app/DoorwaySideMenu";
import ConfirmSignOut from "@/src/app/ConfirmSignOut";
import { removeToken } from "../../../utils/CookiesManagement";
import { removeAllLocalStorageItem } from "../../../utils/helpers";
import styles from "../../../change-password.module.css";

type Host = {
  employee_id: number;
  full_name: string;
};

type Purpose = {
  purpose_id: number;
  purpose: string;
};

interface VisitorData {
  visitor_id: number;
  mobileNumber: string;
  name: string;
  purpose: Purpose;
  host: Host;
  noOfVisitors: string;
  aadharNumber: string;
  email: string;
  visitorImage: File | null;
}

interface VisitorForm {
  entry_id: string;
  visitor_image: string;
  visitor_name: string;
  host_name: string;
  check_in: string;
  check_out?: string;
  status: string;
  visitor_email?: string;
  verified_by: number;
  purpose: string;
  verified_user: string;
  visitor_status_id: number;
  visitor_phone_number: string;
}

function Visitor() {
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedRange, setSelectedRange] = useState<{
    startDate: Date;
    endDate: Date;
  } | null>(null);
  const [todayLabel, setTodayLabel] = useState<string>("");
  const [showAddVisitor, setShowAddVisitor] = useState(false);
  const [visitorData, setVisitorData] = useState<VisitorData>();
  const [visitorsFormData, setVisitorsFormData] = useState<VisitorForm[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [sortKey, setSortKey] = useState("Check-In Time");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [overflow, setOverflow] = useState("overflow-hidden");
  const [showOTPVerfication, setShowOTPVerification] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isVisitorsLoading, setIsVisitorsLoading] = useState(true);
  const [visitor_image, setVisitor_Image] = useState<File | null>(null);
  const [columnSortValue, setColumnSortValue] = useState<string>("-check_in");
  const [userFullName, SetUserFullName] = useState<string>("");
  const [hasPermissionForGet, setHasPermissionForGet] = useState<boolean>(true);

  {
    /****************************************** */
  }
  const [smallModel, setSmallmodel] = useState(false);
  const [ischangePasswordModel, setIsChangePasswordModel] = useState(false);
  const [isSignOutBoxOpened, setIsSignOutBoxOpened] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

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
  

  const visitorColumnName: Record<string, string> = {
    "Entry ID": "entry_id",
    "Visitor Name": "visitor_name",
    Host: "host_name",
    "Check-In Time": "check_in",
    "Check-Out Time": "check_out",
  };

  useEffect(() => {
    setHasPermissionForGet(false);
  }, []);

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
      setLocalStorageItem(
        "Permission_list",
        JSON.stringify(response.body.feature_permission_list)
      );
    }
  };

  useEffect(() => {
    fetchVisitor();
  }, [currentPage, selectedRange]);

  const fetchVisitor = async (
    sortColumn: string = "-check_in",
    searchKey: string = ""
  ) => {
    if (hasPermission("visitor.view")) {
      setIsVisitorsLoading(true);
      const visitor_per_page = 10;
      try {
        const getVisitorData = {
          page: currentPage,
          per_page: visitor_per_page,
          sort_param: sortColumn,
          ...(searchKey !== "" ? { search: searchKey } : {}),
          ...(selectedRange?.startDate && selectedRange?.endDate
            ? {
                start_date: format(
                  selectedRange.startDate,
                  strings.format_date_string
                ),
                end_date: format(
                  selectedRange.endDate,
                  strings.format_date_string
                ),
              }
            : {}),
        };
        const response = await getVisitors(getVisitorData);
        if (response.status_code === 200) {
          setVisitorsFormData(response.body.visitor_list || []);
          const currentTotalVisitors = response.body.total_visitors;
          setTotalVisitors(currentTotalVisitors);
          setTotalPages(Math.ceil(currentTotalVisitors / visitor_per_page));
        } else {
          toast.dismiss();
          toast.error(strings.get_visitor_api_failed_message);
        }
      } catch (error) {
        toast.dismiss();
        toast.error(strings.get_visitor_api_failed_message);
      } finally {
        setIsVisitorsLoading(false);
      }
    }
    setIsVisitorsLoading(false);
  };

  useEffect(() => {
    const today = new Date();
    setTodayLabel(
      `${strings.today_label}, ${format(today, strings.format_date_string)}`
    );
  }, []);

  useEffect(() => {
    setOverflow("overflow-hidden");
    const timer = setTimeout(() => {
      setOverflow("overflow-y-auto");
    }, 2000);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const handleSort = (key: string) => {
    const order =
      sortKey === key && sortOrder === strings.asc_order ? "desc" : "asc";
    setSortKey(key);
    setSortOrder(order);
    const columnKey =
      (order === strings.desc_order ? "-" : "") + visitorColumnName[key];
    setColumnSortValue(columnKey);
    fetchVisitor(columnKey);
  };

  const handleSearchIconClick = () => {
    searchInputRef.current?.focus();
  };

  const handleClose = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      setShowCalendar(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchKey = e.target.value;
    fetchVisitor(columnSortValue, searchKey);
  };

  const handleSaveVisitor = (data: any) => {
    setPhoneNumber(data.mobileNumber);
    setVisitorData(data);
    setShowOTPVerification(true);
  };

  const handleApply = (range: { startDate: Date; endDate: Date }) => {
    setShowCalendar(false);
    setSelectedRange({ startDate: range.startDate, endDate: range.endDate });
  };

  const handleCancel = () => {
    setShowCalendar(false);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSignOut = () => {
    removeAllLocalStorageItem();
    removeToken("auth-token");
    removeToken("csrftoken");
    window.location.href = "/sign-in";
  };

  return hasPermissionForGet ? (
    <NavigationSkeletonLoader />
  ) : (
    <div
      className="w-full bg-gray-100 h-full text-[#373D42] overflow-hidden"
      onClick={() => setSmallmodel(false)}
    >
      <div className="w-full h-[72px] flex flex-row justify-between items-center">
        <div className="py-5 flex flex-row items-center">
          <div className="text-[18px] font-bold">
            {strings.visitorManagementTitle}
          </div>
          <button
            onClick={() => setShowCalendar(true)}
            className={`flex items-center ml-4 px-1 py-[2px] bg-gray-100 text-[12px] rounded-[4px] text-[#515F69] border border-[#A6B4BA] cursor-pointer ${
              !hasPermission("visitor.view") && "invisible"
            }`}
          >
            <i className="flex items-center justify-center min-w-[24px] min-h-[24px] ml-[4px]">
              <img
                src="/calenderIcon.svg"
                alt="icon"
                className="w-[20px] h-[20px] mr-[8.4px] "
              />
            </i>
            <div className="font-normal">
              {selectedRange
                ? `${format(
                    selectedRange.startDate,
                    "dd MMM, yyyy"
                  )} - ${format(selectedRange.endDate, "dd MMM, yyyy")}`
                : todayLabel}
            </div>
          </button>

          {showCalendar && (
            <div
              className="fixed inset-0 pl-[19%] pt-[4%] flex justify-center z-10"
              onClick={handleClose}
            >
              <Calendar onApply={handleApply} onCancel={handleCancel} />
            </div>
          )}
        </div>
        <div className="flex flex-row items-center">
          <div
            className="flex flex-row items-center"
           
          >
            <img src="/defaultUserPic.svg" className="min-w-8 min-h-8"   />
            <div className="flex flex-row items-center ml-2 mr-3 text-[12px] font-normal">
              {/********************************************************************************************************************************************************8 */}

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

              {/***************************************************************************************************************************************/}
            </div>
          </div>

          <img
            src="notificationBellIcon.svg"
            className="min-w-6 min-h-6 ml-6 hidden"
          />
        </div>
      </div>
      <div className="mx-auto w-full h-[87%] rounded-md bg-white border border-[#A6B4BA] flex flex-col overflow-hidden">
        <div className="h-[79px] w-full bg-white flex flex-row justify-between">
          <div
            className={`flex items-center h-full flex-1 my-auto ml-6 ${
              !hasPermission("visitor.view") && "invisible"
            }`}
          >
            <i
              className="flex items-center justify-center min-w-[24px] min-h-[24px] mr-3"
              onClick={handleSearchIconClick}
            >
              <img
                src="/searchIcon.svg"
                alt="icon"
                className="w-[18px] h-[18px]"
              />
            </i>
            <div className="text-[14px] text-gray/20 flex-1">
              <input
                type="text"
                ref={searchInputRef}
                name="search"
                autoComplete="off"
                placeholder={strings.search_here}
                className="font-bold w-full search-input p-0 !p-0"
                onChange={handleSearchChange}
              ></input>
            </div>
          </div>
          <div className="flex w-[227px] h-[40px] my-auto mr-4 justify-end">
            <button
              className={`hidden w-[92px] h-[40px] rounded-md border border-[#A6B4BA] flex items-center mr-2 cursor-pointer ${
                !hasPermission("visitor.report") && "hidden"
              }`}
            >
              <i className="flex items-center justify-center min-w-[20px] min-h-[20px]">
                <img
                  src="/reportBtnIcon.svg"
                  alt="icon"
                  className="w-[20px] h-[20px] mr-[4px] ml-[6px]"
                />
              </i>
              <div className="font-medium">{strings.report_btn}</div>
            </button>
            <button
              className={`w-[127px] h-[40px] primary-btn rounded-md flex items-center cursor-pointer ${
                !hasPermission("visitor.create") && "hidden"
              }`}
              onClick={() => setShowAddVisitor(true)}
            >
              <i className="flex items-center justify-center min-w-[14px] min-h-[14px]">
                <img
                  src="/AddVisitorBtnIcon.svg"
                  alt="icon"
                  className="w-[14px] h-[14px] mr-[8px] ml-[12px]"
                />
              </i>
              <div className="font-medium">{strings.add_visitor_btn}</div>
            </button>
            {showAddVisitor && (
              <AddVisitorModal
                onClose={() => setShowAddVisitor(false)}
                onSave={(data) => handleSaveVisitor(data)}
                set_visitor_image={(data) => setVisitor_Image(data)}
              />
            )}

            {showOTPVerfication && (
              <OTPVerfication
                visitorData={visitorData}
                phoneNumber={phoneNumber}
                onClose={(verified) => {
                  if (verified) {
                    fetchVisitor();
                  }
                  setShowOTPVerification(false);
                }}
                visitor_image={visitor_image}
              />
            )}
          </div>
        </div>
        {hasPermission("visitor.view") ? (
          <div
            className="w-full relative"
            style={{ height: "calc(100% - 79px)" }}
          >
            <div
              className={`container mx-auto overflow-y-auto`}
              style={{ height: "calc(100% - 59px)" }}
            >
              {isVisitorsLoading || visitorsFormData.length > 0 ? (
                <table className="min-w-full bg-white border rounded-lg">
                  <TableHeader
                    headers={[
                      { label: "Entry ID", width: "144px" },
                      { label: "Visitor Name", responsive: true },
                      { label: "Host", responsive: true },
                      { label: "Check-In Time", width: "204px" },
                      { label: "Check-Out Time", width: "204px" },
                      { label: "Status", width: "160px" },
                      { label: "", width: "52px" },
                    ]}
                    sortKey={sortKey}
                    sortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  {isVisitorsLoading ? (
                    <VisitorTableSkeletonLoader />
                  ) : (
                    <tbody className="overflow-auto">
                      {visitorsFormData.map((visitor, index) => (
                        <VisitorRowComponent
                          key={visitor.entry_id}
                          visitorData={visitor}
                          index={index}
                        />
                      ))}
                    </tbody>
                  )}
                </table>
              ) : (
                <div className="h-full w-full flex justify-center items-center">
                  {strings.no_visitor}
                </div>
              )}
            </div>
            <div className={`absolute w-full h-[59px] bottom-0 right-0`}>
              {isVisitorsLoading ? (
                <div className="flex items-center justify-between px-6 w-full h-full">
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
              ) : (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalCount={totalVisitors}
                  onPageChange={(page) => handlePageChange(page)}
                  pageComponent="visitor"
                />
              )}
            </div>
          </div>
        ) : (
          <div className="flex h-full w-full justify-center items-center">
            {strings.get_visitor_permission_false}
          </div>
        )}
      </div>
    </div>
  );
}

export default Visitor;

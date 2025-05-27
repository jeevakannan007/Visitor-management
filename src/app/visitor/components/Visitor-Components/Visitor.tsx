"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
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
  getVisitors,
} from "@/src/app/utils/apiServices";
import toast from "react-hot-toast";
import NavigationSkeletonLoader from "@/src/Loader/NavigationSkeletonLoader";
import { hasPermission } from "@/src/app/RBAC-utilities/permission";
import commonStrings from "../../../stringFiles/common-strings.json";
import HeaderComponent from "@/src/app/HeaderComponent";
import styles from "../../visitor.module.css";
import debounce from "lodash.debounce";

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

type VisitorProps = {
  onToggleMenu?: () => void;
};

function Visitor({ onToggleMenu }: VisitorProps) {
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
  const [sortKey, setSortKey] = useState(strings.th_check_in_time);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [showOTPVerfication, setShowOTPVerification] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isVisitorsLoading, setIsVisitorsLoading] = useState(true);
  const [visitor_image, setVisitor_Image] = useState<File | null>(null);
  const [columnSortValue, setColumnSortValue] = useState<string>(`-${strings.db_check_in_time}`);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState<string>("");

  const visitorColumnName: Record<string, string> = {
   [strings.th_entry_id]: strings.db_entry_id,
    [strings.th_visitor_name]: strings.db_visitor_name,
    [strings.th_host_name]: strings.db_host_name,
    [strings.th_check_in_time]: strings.db_check_in_time,
    [strings.th_check_out_time]: strings.db_check_out_time,
  };

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchVisitor();
  }, [currentPage, selectedRange]);

  const fetchVisitor = async (
    searchKey: string = ""
  ) => {
     const valueToBeSearch = searchKey ? searchKey : searchValue
    if (hasPermission(commonStrings.visitor_view)) {
      setIsVisitorsLoading(true);
      const visitor_per_page = 10;
      try {
        const getVisitorData = {
          page: currentPage,
          per_page: visitor_per_page,
           sort_param: columnSortValue,
          ...(searchKey !== "" ? { search: valueToBeSearch } : {}),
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
          toast.error(response.message);        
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
    setCurrentPage(1);
    fetchVisitor()
  }, [columnSortValue]);

  const handleSort = (key: string) => {
    const order =
      sortKey === key && sortOrder === strings.asc_order ? "desc" : "asc";
    setSortKey(key);
    setSortOrder(order);
    const columnKey =
      (order === strings.desc_order ? "-" : "") + visitorColumnName[key];
    setColumnSortValue(columnKey);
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
    if (searchKey !== searchValue) {
      setCurrentPage(1);
      setSearchValue(searchKey)
      debouncedFetch(searchKey.trim());
    }
  };

  const debouncedFetch = useCallback(
      debounce(async (searchKey: string) => {
        if (hasPermission(commonStrings.visitor_view)) {
          fetchVisitor(searchKey);
          setTimeout(() => {
            const input = searchInputRef.current;
            input?.focus();
          }, 100);
        }
      }, 800),
      []
    );

  const handleSaveVisitor = (data: any) => {
    setPhoneNumber(data.mobileNumber);
    setVisitorData(data);
    setShowOTPVerification(true);
  };

  const handleApply = (range: { startDate: Date; endDate: Date }) => {
    setShowCalendar(false);
    setCurrentPage(1);
    setSelectedRange({ startDate: range.startDate, endDate: range.endDate });
  };

  const handleCancel = () => {
    setShowCalendar(false);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return isLoading ? (
    <NavigationSkeletonLoader />
  ) : (
    <div className="w-full bg-gray-100 h-full text-[#373D42] overflow-auto">
      <div className="w-full h-[72px] flex flex-row justify-between items-center">
        <div className="py-5 flex flex-row items-center">
           <img
            src="sideMenu.svg"
            className="w-6 h-6 md:hidden block mr-3"
            onClick={onToggleMenu}
          />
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
                className="w-[20px] h-[20px] mr-[4.4px] "
              />
            </i>
            <div className={`font-normal ml-[4.4px] ${styles['responsive-calendar-btn']}`}>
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
              className="fixed inset-0 md:pl-[19%] pt-[4%] flex justify-center z-10"
              onClick={handleClose}
            >
              <Calendar onApply={handleApply} onCancel={handleCancel} />
            </div>
          )}
        </div>
        <div className="flex flex-row items-center">
          <div>
            <HeaderComponent />
          </div>

          <img
            src="notificationBellIcon.svg"
            className="min-w-6 min-h-6 ml-6 hidden"
          />
        </div>
      </div>
      <div className="mx-auto w-full h-[87%] rounded-md bg-white border border-[#A6B4BA] flex flex-col overflow-auto">
        <div className="h-[79px] w-full bg-white flex flex-row justify-between">
          <div
            className={`flex items-center h-full flex-1 my-auto ml-6 ${
              !hasPermission(commonStrings.visitor_view) && "invisible"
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
                value={searchValue}
                name="search"
                autoComplete="off"
                placeholder={strings.search_here}
                className="font-bold w-full search-input "
                onChange={handleSearchChange}
              ></input>
            </div>
          </div>
          <div className="flex w-[127px] h-[40px] my-auto mr-4 justify-end">
            <button
              className={`w-[127px] h-[40px] primary-btn rounded-md flex items-center cursor-pointer ${
                !hasPermission(commonStrings.visitor_create) && "hidden"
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
        {hasPermission(commonStrings.visitor_view) ? (
          <div
            className="w-full relative"
            style={{ height: "calc(100% - 79px)" }}
          >
            <div
              className={`w-full mx-auto overflow-y-auto`}
              style={{ height: "calc(100% - 59px)" }}
            >
              {isVisitorsLoading || visitorsFormData.length > 0 ? (
                <table className="min-w-full bg-white border rounded-lg">
                  <TableHeader
                    headers={[
                      { label: strings.th_entry_id, width: "144px" },
                      { label: strings.th_visitor_name, responsive: true },
                      { label: strings.th_host_name, responsive: true },
                      { label: strings.th_check_in_time, width: "204px" },
                      { label: strings.th_check_out_time, width: "204px" },
                      { label: strings.th_status, width: "160px" },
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

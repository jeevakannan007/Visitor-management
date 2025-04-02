import React, { useState, useEffect, useRef } from 'react';
import strings from '../../../stringFiles/dashboard/visitor.json';
import Calendar from './ModalComponents/Calender';
import { format } from "date-fns";
import AddVisitorModal from './ModalComponents/AddVisitor';
import TableHeader from './VisitorTableHeaders';
import VisitorPagination from './VisitorPagination';
import VisitorRowComponent from './VisitorRowComponent';
import vi from 'date-fns/esm/locale/vi/index.js';
import OTPVerfication from './ModalComponents/OTPVerfication';

interface VisitorForm {
    entryId: string;
    avatar: string;
    name: string;
    host: string;
    checkInTime: string;
    checkOutTime?: string;
    status: "Checked-In" | "Checked-Out";
    email?: string;
    verifyBy?: string;
    purpose?: string;
}

function Visitor() {

    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedRange, setSelectedRange] = useState<{ startDate: Date; endDate: Date } | null>(null);
    const [todayLabel, setTodayLabel] = useState<string>("");
    const [showAddVisitor, setShowAddVisitor] = useState(false);
    const [selectedVisitor, setSelectedVisitor] = useState<any>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const [visitorsFormData, setVisitorsFormData] = useState<VisitorForm[]>([
        {
            entryId: "1",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 02:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
            email: "john.doe@example.com",
            verifyBy: "Doe",
            purpose: "Parent Teacher Meeting"
        },
        {
            entryId: "2",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 03:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "3",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "4",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 05:57AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "5",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "6",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "7",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 05:35AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "8",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "9",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "10",
            avatar: "",
            name: "Christopher",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45PM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "11",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "David",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        },
        {
            entryId: "12",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "Gershon",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "13",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "14",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 11:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "15",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 00:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "16",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "Michael",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "17",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 01:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "18",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "19",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "Alice",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 07:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "20",
            avatar: "",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "11",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        },
        {
            entryId: "12",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "13",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "14",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }, {
            entryId: "15",
            avatar: "https://i.pravatar.cc/150?u=1",
            name: "John Doe",
            host: "Math Teacher",
            checkInTime: "15 Apr 2014, 09:45AM",
            checkOutTime: "-- -- -- -- --",
            status: "Checked-In",
        }
    ]);
    const [currentPage, setCurrentPage] = useState(1);
    const [currentVisitors, setCurrentVisitors] = useState<VisitorForm[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalVisitors, setTotalVisitors] = useState(0);
    const [sortKey, setSortKey] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [filteredVisitorForm, setFilteredVisitorForm] = useState<VisitorForm[]>(visitorsFormData);
    const [overflow, setOverflow] = useState("overflow-hidden");
    const [showOTPVerfication, setShowOTPVerification] = useState<boolean>(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isDataFetched, setIsDataFetched] = useState<boolean>(false);
    const visitorColumnName: Record<string, string> = {
        "Entry ID": "entryId",
        "Visitor Name": "name",
        "Host": "host",
        "Check-In Time": "checkInTime",
        "Check-Out Time": "checkOutTime"
    }

    useEffect(() => {
        const fetchVisitors = async () => {
            //const res = await axios.get(`https://your-api.com/visitors?page=${currentPage}&limit=10`);
            //   setVisitorsFormData(res.data.visitors);
            //   setTotalPages(res.data.totalPages);
        };
        fetchVisitors();
    }, []);

    useEffect(() => {
        const today = new Date();
        setTodayLabel(`Today, ${format(today, "dd MMM, yyyy")}`);
    }, []);

    useEffect(() => {
        setTotalVisitors(visitorsFormData.length);
        setTotalPages(Math.ceil(visitorsFormData.length / 10.0));
    }, [visitorsFormData]);

    useEffect(() => {
        setOverflow("overflow-hidden");
        const timer = setTimeout(() => {
            setOverflow("overflow-y-auto");
        }, 2000);

        return () => clearTimeout(timer);
    }, [currentPage, filteredVisitorForm]);

    useEffect(() => {
        setCurrentVisitors(filteredVisitorForm.slice((currentPage - 1) * 10, currentPage * 10));
    }, [currentPage, filteredVisitorForm])


    const handleSort = (key: string) => {
        const order = sortKey === key && sortOrder === "asc" ? "desc" : "asc";
        setSortKey(key);
        setSortOrder(order);
        const columnKey = visitorColumnName[key]
        setFilteredVisitorForm(sortEntries(visitorsFormData, columnKey as keyof VisitorForm, sortOrder));
    };

    const sortEntries = (entries: VisitorForm[], sortKey: keyof VisitorForm, sortOrder: "asc" | "desc") => {
        return [...entries].sort((a, b) => {
            const valueA = a[sortKey] ?? "";
            const valueB = b[sortKey] ?? "";

            // 1️⃣ Handling Date-Time Sorting
            if (sortKey.includes("Time")) {
                const dateA = new Date(valueA).getTime() || 0;
                const dateB = new Date(valueB).getTime() || 0;
                return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
            }

            // 2️⃣ Handling String Sorting (Names, Hosts, Status, etc.)
            if (typeof valueA === "string" && typeof valueB === "string") {
                return sortOrder === "asc"
                    ? valueA.localeCompare(valueB)
                    : valueB.localeCompare(valueA);
            }

            return 0; // Default case if values are not sortable
        });
    };

    const handleSearchIconClick = () => {
        searchInputRef.current?.focus();
    };

    const handleRangeSelect = (range: { startDate: Date; endDate: Date }) => {
        setSelectedRange(range);
        setShowCalendar(false);
    };

    const handleClose = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            setShowCalendar(false);
        }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    }

    const handleSaveVisitor = (data: any) => {
        if (!isDataFetched) {
            setPhoneNumber(data.mobileNumber);
            setShowOTPVerification(true);
        }
    }


    return (
        <div className="w-full bg-gray-100 h-full text-[#373D42] overflow-hidden">
            <div className='w-full h-[72px] flex flex-row justify-between'>
                <div className='py-5 flex flex-row items-center'>
                    <div className='text-[18px] font-bold'>{strings.visitorManagementTitle}</div>
                    <button
                        onClick={() => setShowCalendar(true)}
                        className="flex items-center ml-4 px-1 py-[2px] bg-gray-100 text-[12px] rounded-[4px] text-[#515F69] border border-[#A6B4BA] cursor-pointer"
                    >
                        <i className="flex items-center justify-center min-w-[24px] min-h-[24px] ml-[4px]"><img src="/calenderIcon.svg" alt="icon" className="w-[20px] h-[20px] mr-[8.4px] " /></i>
                        <div className='font-normal'>{todayLabel}</div>
                    </button>


                    {selectedRange && (
                        <div className="mt-4">
                            <p>
                                {selectedRange.startDate.toDateString()} - {selectedRange.endDate.toDateString()}
                            </p>
                        </div>
                    )}


                    {showCalendar && (
                        <div className="fixed inset-0 pl-[29%] pt-[78px] z-10" onClick={handleClose}>
                            <Calendar
                                onRangeSelect={handleRangeSelect}

                            />
                        </div>
                    )}
                </div>
            </div>
            <div className="mx-auto w-full h-[87%] rounded-md bg-white border border-[#A6B4BA] flex flex-col overflow-hidden">
                <div className='h-[79px] w-full bg-white flex flex-row justify-between'>
                    <div className='flex items-center h-full flex-1 my-auto ml-6'>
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
                    <div className='flex w-[227px] h-[40px] my-auto mr-4'>
                        <button className='w-[92px] h-[40px] rounded-md border border-[#A6B4BA] flex items-center mr-2 cursor-pointer'>
                            <i className="flex items-center justify-center min-w-[20px] min-h-[20px]"><img src="/reportBtnIcon.svg" alt="icon" className="w-[20px] h-[20px] mr-[4px] ml-[6px]" /></i>
                            <div className='font-medium'>{strings.report_btn}</div>
                        </button>
                        <button className='w-[127px] h-[40px] primary-btn rounded-md flex items-center cursor-pointer' onClick={() => setShowAddVisitor(true)}>
                            <i className="flex items-center justify-center min-w-[14px] min-h-[14px]"><img src="/AddVisitorBtnIcon.svg" alt="icon" className="w-[14px] h-[14px] mr-[8px] ml-[12px]" /></i>
                            <div className='font-medium'>{strings.add_visitor_btn}</div>
                        </button>
                        {showAddVisitor && <AddVisitorModal onClose={() => setShowAddVisitor(false)} onSave={(data) => handleSaveVisitor(data)} />}
                        {showOTPVerfication && <OTPVerfication
                            phoneNumber={phoneNumber}
                            onClose={() => setShowOTPVerification(false)}
                            onVerfied={() => { console.log("Verfied Successful"); }} />}

                    </div>
                </div>
                <div className='h-full w-full relative'>
                    <div className={`container mx-auto h-[535px] ${overflow}`}>
                        <table className="min-w-full bg-white border rounded-lg">
                            <TableHeader
                                headers={[
                                    { label: "Entry ID", width: "144px" },
                                    { label: "Visitor Name", responsive: true },
                                    { label: "Host", responsive: true },
                                    { label: "Check-In Time", width: "204px" },
                                    { label: "Check-Out Time", width: "204px" },
                                    { label: "Status", width: "160px" },
                                    { label: "", width: "72px" },
                                    { label: "", width: "72px" }
                                ]}
                                sortKey={sortKey}
                                sortOrder={sortOrder}
                                onSort={handleSort}
                            />
                            <tbody>
                                {currentVisitors.map((visitor, index) => (
                                    <VisitorRowComponent key={visitor.entryId} visitorData={visitor} index={index} />
                                ))}
                            </tbody>
                        </table>
                        <div className='absolute w-full bottom-0 right-0'>
                            <VisitorPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalVisitors={totalVisitors}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Visitor;
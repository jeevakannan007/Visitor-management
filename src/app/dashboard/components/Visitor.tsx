import React, { useState, useEffect } from 'react';
import strings from '../../stringFiles/dashboard/visitor.json';
import Calendar from './Calender';
import { format } from "date-fns";
import AddVisitorModal from './AddVisitor';

function Visitor() {

    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedRange, setSelectedRange] = useState<{ startDate: Date; endDate: Date } | null>(null);
    const [todayLabel, setTodayLabel] = useState<string>("");
    const [showAddVisitor, setShowAddVisitor] = useState(false);
    const [selectedVisitor, setSelectedVisitor] = useState<any>(null);

    useEffect(() => {
        const today = new Date();
        setTodayLabel(`Today, ${format(today, "dd MMM, yyyy")}`);
    }, []);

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


    return (
        <div className="w-full bg-gray-100 h-full text-[#373D42]">
            <div className='w-full h-[72px] flex flex-row justify-between'>
                <div className='py-5 flex flex-row items-center'>
                    <div className='text-[18px] font-bold'>{strings.visitorManagementTitle}</div>
                    <button
                        onClick={() => setShowCalendar(true)}
                        className="flex items-center ml-4 px-1 py-[2px] bg-gray-100 text-[12px] rounded-[4px] text-[#515F69] border border-[#A6B4BA]"
                    >
                        <i><img src="/calenderIcon.svg" alt="icon" className="w-[20px] h-[20px] mr-[8.4px] " /></i>
                        <div className='font-normal'>{todayLabel}</div>
                    </button>

                    {/* Display selected range */}
                    {selectedRange && (
                        <div className="mt-4">
                            <p>
                                {selectedRange.startDate.toDateString()} - {selectedRange.endDate.toDateString()}
                            </p>
                        </div>
                    )}

                    {/* Calendar Modal */}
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
                    <div className='flex items-center h-full w-[218px] my-auto ml-6'>
                        <i className="flex items-center justify-center min-w-[24px] min-h-[24px]"><img src="/searchIcon.svg" alt="icon" className="w-[24px] h-[24px] mr-[6.4px]" /></i>
                        <div className='text-[14px] text-[#A6B4BA] flex-1'>
                            <input
                                type='text'
                                name="search"
                                placeholder={strings.search_here}
                                className="font-semibold border-0 focus:outline-none focus:ring-0 focus:shadow-none focus-visible:outline-none focus-visible:ring-0"
                                onChange={handleSearchChange}>
                            </input>
                        </div>
                    </div>
                    <div className='flex w-[227px] h-[40px] my-auto mr-4'>
                        <button className='w-[92px] h-[40px] rounded-md border border-[#A6B4BA] flex items-center mr-2'>
                            <i className="flex items-center justify-center min-w-[20px] min-h-[20px]"><img src="/reportBtnIcon.svg" alt="icon" className="w-[20px] h-[20px] mr-[4px] ml-[6px]" /></i>
                            <div className='font-medium'>{strings.report_btn}</div>
                        </button>
                        <button className='w-[127px] h-[40px] primary-btn rounded-md flex items-center' onClick={() => setShowAddVisitor(true)}>
                            <i className="flex items-center justify-center min-w-[14px] min-h-[14px]"><img src="/AddVisitorBtnIcon.svg" alt="icon" className="w-[14px] h-[14px] mr-[8px] ml-[12px]" /></i>
                            <div className='font-medium'>{strings.add_visitor_btn}</div>
                        </button>
                        {showAddVisitor && <AddVisitorModal onClose={() => setShowAddVisitor(false)} onSave={console.log} />}
                    </div>
                </div>
                <div className='h-full w-full bg-gray-200'>

                </div>
            </div>
        </div>
    )
}

export default Visitor;
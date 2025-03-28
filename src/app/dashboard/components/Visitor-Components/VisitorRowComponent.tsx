import React, { useEffect, useState, useRef } from "react";
import ConfirmCheckOut from "./ModalComponents/ConfirmCheckOut";
import { format } from "date-fns";
import VisitorProfile from "./ModalComponents/VisitorProfile";
import strings from "../../../stringFiles/dashboard/visitor.json";
import { motion } from "framer-motion";

interface VisitorData {
    entryId: string;
    avatar: string;
    name: string;
    host: string;
    checkInTime: string;
    checkOutTime?: string;
    status: "Checked-In" | "Checked-Out";
}

interface Props {
    visitorData: VisitorData;
    index: number;
}

const VisitorRowComponent: React.FC<Props> = ({ visitorData, index }) => {
    const [isStatusBoxOpen, setIsStatusBoxOpen] = useState(false);
    const [isCheckout, setIsCheckOut] = useState(false);
    const [status, setStatus] = useState(visitorData.status);
    const [checkOutTime, setCheckOutTime] = useState(visitorData.checkOutTime || "");
    const [isProfileBoxOpen, setIsProfileBoxOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });

    const dropdownRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLTableCellElement>(null);

    useEffect(() => {
        if (isCheckout) {
            const formattedTime = format(new Date(), "dd MMM yyyy, HH:mm a");
            visitorData.checkOutTime = formattedTime;
            visitorData.status = "Checked-Out";
            setStatus("Checked-Out");
            setCheckOutTime(formattedTime);
        }
    }, [isCheckout]);

    const toggleMenu = () => {
        if (isDropdownOpen) {
            setIsDropdownOpen(false);
        } else {
            const buttonRect = buttonRef.current?.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (buttonRect) {
                const menuHeight = 130;
                const above = buttonRect.bottom + menuHeight + 100 > windowHeight;

                setPosition({
                    top: above ? -120 : 40,
                    left: -140,
                });

            }
            setIsDropdownOpen(true);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleConfirmCheckOutOpen = () => {
        if (status === "Checked-In") {
            setIsStatusBoxOpen(true);
            setIsDropdownOpen(false);  
        }
    }

    return (
        <>
            <motion.tr
                initial={{ opacity: 0, x: 10 }}    /* Start off-screen */
                animate={{ opacity: 1, x: 0 }}       /* Slide in */
                transition={{ duration: 0.3, delay: index * 0.1 }}  /* Delay per row */
                className="border-b hover:bg-gray-50 transition text-[14px] text-[#5F717B] font-normal font-['Open_Sans'] h-[11%] overflow-hidden"
            >
                <td className="px-4 py-[0.72%] w-[144px]">{visitorData.entryId}</td>

                <td className="px-4 py-[7%] w-auto flex items-center">
                    <img src={visitorData.avatar || "/defaultUserPic.svg"} alt="visitor" className="w-[24px] h-[24px] rounded-full mr-3" />
                    <span className="font-semibold text-[#373D42] truncate whitespace-nowrap overflow-hidden">
                        {visitorData.name}
                    </span>
                </td>

                <td className="px-4 py-[0.72%] w-auto truncate whitespace-nowrap overflow-hidden">{visitorData.host}</td>

                <td className="px-4 py-[0.72%] w-[204px]">{visitorData.checkInTime}</td>
                <td className="px-4 py-[0.72%] w-[204px]">{checkOutTime || "-- -- -- --"}</td>

                <td className="px-4 py-[0.72%] w-[160px] text-[12px]" >
                    <span
                        className={`
                            px-3 py-[2px] rounded-md text-sm 
                            ${status === "Checked-In" ? "bg-green-100 text-green-600 border border-green-600 " : "bg-blue-100 text-blue-600 border border-blue-600"}
                        `}
                    >
                        {status}
                    </span>
                </td>


                <td className="px-4 py-[0.72%] w-[72px] text-blue-500 cursor-pointer" onClick={() => setIsProfileBoxOpen(true)}>
                    <img src="/visitorDetailsIcon.svg" alt="visitor" className="w-5 h-5" />
                    {isProfileBoxOpen && (
                        <VisitorProfile
                            visitor={visitorData}
                            onClose={() => setIsProfileBoxOpen(false)}
                        />
                    )}
                </td>

                <td className="px-4 py-[0.72%] w-[72px] text-blue-500 cursor-pointer relative" ref={buttonRef} onClick={toggleMenu}>
                    <img src="/optionsVisitorIcon.svg" alt="visitor" className="w-8 h-8" />

                    {isDropdownOpen && (
                        <div
                            ref={dropdownRef}
                            className={`absolute w-[174px] font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-50 transition-all`}
                            style={{ top: `${position.top}px`, left: `${position.left}px` }}
                        >
                            <div className="px-1 py-2">
                                <div className="hover:bg-blue-100 text-blue-600 rounded-md  px-2 py-2 cursor-pointer">
                                    {strings.modify_option}
                                </div>
                                <div className={`hover:bg-gray-100 text-gray-800 px-2 py-2 rounded-md cursor-pointer ${status === "Checked-Out" && 'hidden'}`} onClick={handleConfirmCheckOutOpen}>
                                    {strings.mark_checkout_options}
                                </div>
                                <div className="hover:bg-red-100 text-red-600 px-2 py-2 rounded-md cursor-pointer">
                                    {strings.delete_options}
                                </div>
                            </div>
                        </div>
                    )}
                </td>
                </motion.tr>

            {/* Separate ConfirmCheckOut Component */}
            {isStatusBoxOpen && (
                <ConfirmCheckOut
                    onClose={() => setIsStatusBoxOpen(false)}
                    onConfirmed={() => {
                        setIsCheckOut(true);
                        setIsStatusBoxOpen(false);
                    }}
                />
            )}
        </>
    );
};

export default VisitorRowComponent;

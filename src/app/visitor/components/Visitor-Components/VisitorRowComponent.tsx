import React, { useEffect, useState, useRef } from "react";
import ConfirmCheckOut from "./ModalComponents/ConfirmCheckOut";
import { format, parseISO } from "date-fns";
import VisitorProfile from "./ModalComponents/VisitorProfile";
import strings from "../../../stringFiles/dashboard/visitor.json";
import { updateCheckOutVisitorById } from "@/src/app/utils/apiServices";
import toast from "react-hot-toast";
import { hasPermission } from "@/src/app/RBAC_utilities/permission";

interface VisitorData {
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

interface Props {
    visitorData: VisitorData;
    index: number;
}

const VisitorRowComponent: React.FC<Props> = ({ visitorData, index }) => {

    const [isNameTruncated, setIsNameTruncated] = useState(false);
    const [isHostTruncated, setIsHostTruncated] = useState(false);
    const [isStatusBoxOpen, setIsStatusBoxOpen] = useState(false);
    const [isCheckout, setIsCheckOut] = useState(false);
    const [status, setStatus] = useState(visitorData.status);
    const [checkOutTime, setCheckOutTime] = useState(visitorData.check_out || "");
    const [isProfileBoxOpen, setIsProfileBoxOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });

    const nameRef = useRef<HTMLSpanElement>(null);
    const hostNameRef = useRef<HTMLTableCellElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLTableCellElement>(null);

    useEffect(() => {
        const el = nameRef.current;
        if (el) {
            setIsNameTruncated(el.scrollWidth > el.clientWidth);
        }
    }, [visitorData.visitor_name]);


    useEffect(() => {
        const el = hostNameRef.current;
        if (el) {
            setIsHostTruncated(el.scrollWidth > el.clientWidth);
        }
    }, [visitorData.host_name]);

    useEffect(() => {
        if (isCheckout) {
            const formattedTime = new Date().toISOString();
            visitorData.check_out = formattedTime;
            visitorData.status = strings.check_out_value;
            setStatus(strings.check_out_value);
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
                let menuHeight = 0;
                let aboveHeight = 0;
                // if(hasPermission("visitor.update")) {
                //     menuHeight = 44;
                //     aboveHeight -= 40;
                // }
                if(hasPermission("visitor.checkout") && status !== strings.check_out_value) {
                    menuHeight += 44;
                    aboveHeight -= 40;
                }
                // if(hasPermission("visitor.delete")) {
                //     menuHeight += 44;
                //     aboveHeight -= 40;
                // }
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
        if (status === strings.check_in_value) {
            setIsStatusBoxOpen(true);
            setIsDropdownOpen(false);
        }
    }

    const handleUpdateCheckOut = async (visitorStatusId: number) => {
        setIsStatusBoxOpen(false);
        const data = {
            "visitor_status_id": visitorStatusId
        }
        const response = await updateCheckOutVisitorById(data);
        if (response.status_code === 200) {
            setIsCheckOut(true);
            toast.dismiss();
            toast.success(strings.checkout_success_message);
        } else {
            toast.dismiss();
            toast.error(response.message);
        }
    }

    return (
        <>
            <tr className="border-b hover:bg-[#EFF3F6] transition text-[14px] text-[#5F717B] font-normal font-['Open_Sans'] h-[11%] overflow-hidden cursor-pointer" onClick={() => setIsProfileBoxOpen(true)}>
                <td className="px-3 py-[0.73%] w-[144px]">{visitorData.entry_id}</td>

                <td className="px-3 py-[0.73%]  min-w-[100px] max-w-[180px]">
                    <div className="flex items-center space-x-3 overflow-hidden">
                        <img
                            src={visitorData.visitor_image || "/defaultUserPic.svg"}
                            className="w-[24px] h-[24px] rounded-full shrink-0"
                        />
                        <span
                            ref={nameRef}
                            className="font-semibold text-[#373D42] truncate whitespace-nowrap overflow-hidden block custom-tooltip"
                            title={isNameTruncated ? visitorData.visitor_name : ''}
                        >
                            {visitorData.visitor_name}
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

            {isStatusBoxOpen && (
                <ConfirmCheckOut
                    onClose={() => setIsStatusBoxOpen(false)}
                    onConfirmed={() => handleUpdateCheckOut(visitorData.visitor_status_id)}
                />
            )}
            {isProfileBoxOpen && (
                <VisitorProfile
                    visitor={visitorData}
                    onClose={() => setIsProfileBoxOpen(false)}
                />
            )}
        </>
    );
};

export default VisitorRowComponent;

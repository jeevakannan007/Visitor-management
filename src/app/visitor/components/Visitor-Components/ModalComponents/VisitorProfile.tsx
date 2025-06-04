import React, { useState } from 'react';
import strings from "../../../../stringFiles/dashboard/visitor.json"
import CommonModalComponent from '@/src/app/CommonModalComponent';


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

interface Props {
    visitor: VisitorForm;
    onClose: () => void;
}


const VisitorProfile: React.FC<Props> = ({ visitor, onClose }) => {
    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState<boolean>(false);

    const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            setIsClickedOutOfModal(true);

            setTimeout(() => {
                setIsClickedOutOfModal(false);
            }, 300);
        }

    };

    return (
    <CommonModalComponent>
      {(isClickedOutOfModal) => (            
        <div className={`bg-white p-6 rounded-lg shadow-lg w-[372px] md:w-[492px] h-[365px] transition-all duration-300
            ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                <div className='h-full w-full flex flex-col text-black font-inter'>
                    <div className=' h-[32px] w-full flex justify-between items-center'>
                        <span className='text-[#3F434D] text-[14px] font-inter font-semibold'>{visitor.entry_id}</span>
                        <div className=' cursor-pointer'
                            onClick={(e) => {
                                e.stopPropagation();
                                onClose();
                            }}>
                            <img src="/closeIcon.svg" alt="Close icon" className='w-[14px] h-[14px]' />
                        </div>
                    </div>
                    <div className="w-full h-[2px] bg-[#CBD3D6] mt-2 mb-8" />
                    <div className='w-full h-[52px] flex items-center'>
                        <div className="w-[52px] h-[52px] flex items-center justify-center">
                            <img src={visitor.visitor_image || "/defaultUserPic.svg"} alt="Visitor's avatar" className="w-[52px] h-[52px] rounded-full" />
                        </div>


                        <div className='w-[380px] h-full ml-3 flex justify-between items-center font-inter'>

                            <div className='flex flex-col justify-center'>
                               <div className='text-[18px] font-medium text-[#373D42]' title={visitor.visitor_name}>{visitor.visitor_name.length > 25 ? visitor.visitor_name.slice(0, 25) + "..." : visitor.visitor_name}</div>
                                <div className='text-[12px] font-normal text-[#7A8C96]' title={visitor.visitor_email}>{visitor.visitor_email && visitor.visitor_email.length > 30 ? visitor.visitor_email.slice(0, 30) +"...": visitor.visitor_email }</div>
                            </div>


                            <div className="flex items-center">
                                <span
                                    className={`px-3 py-1 rounded-md text-sm 
                                            ${visitor.status === "Checked-In"
                                            ? "bg-green-100 text-green-600 border border-green-600"
                                            : "bg-blue-100 text-blue-600 border border-blue-600"}`}
                                >
                                    {visitor.status}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className=' border border-[#A6B4BA] rounded-md mt-5'>
                        <div className='h-[53px] flex items-center ml-6 font-inter font-semibold '>
                            {strings.visitor_details_title}
                        </div>
                        <div>
                            <div className='border-t border-t-[#CBD3D6] w-full flex'>
                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                    {strings.mobile_number_label}
                                </span>
                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                    {visitor.visitor_phone_number}
                                </span>
                            </div>

                            <div className='border-t border-t-[#CBD3D6] w-full flex'>
                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                    {strings.host_label}
                                </span>
                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                    {visitor.host_name.length > 23 ? visitor.host_name.slice(0,23) + "..." : visitor.host_name}
                                </span>
                            </div>
                            <div className='border-t border-t-[#CBD3D6] w-full flex'>
                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                    {strings.visit_purpose_label}
                                </span>
                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                    {visitor.purpose.length > 23 ? visitor.purpose.slice(0, 23) + "…" : visitor.purpose}
                                </span>
                            </div>
                            <div className='border-t border-t-[#CBD3D6] w-full flex'>
                                <span className='w-[50%] text-[12px] font-medium text-[#5F717B] pl-6 py-1 inline-block'>
                                    {strings.verified_by_label}
                                </span>
                                <span className='w-[50%] text-[14px] font-semibold text-[#3E454C] pl-6 py-1 inline-block'>
                                    {visitor.verified_user ? visitor.verified_user.length > 23 ? visitor.verified_user.slice(0, 23) + "..." : visitor.verified_user : "-"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
      )}
      </CommonModalComponent>

    )
}

export default VisitorProfile;
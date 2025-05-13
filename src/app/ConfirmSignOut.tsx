import React, { useState } from 'react';
import strings from './stringFiles/dashboard/visitor.json'

interface Props {
    onClose: () => void;
    onConfirmed: () => void;
}

const ConfirmSignOut: React.FC<Props> = ({ onConfirmed, onClose }) => {

    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);

    const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) {
            setIsClickedOutOfModal(true);

            setTimeout(() => {
                setIsClickedOutOfModal(false);
            }, 300);
        }

    };

    return (
        <div className={`fixed inset-0 bg-black/50 flex justify-center items-center z-20 md:pl-[272px]`} onClick={handleOutModal}>
            <div className={`relative bg-white rounded-lg shadow-lg md:w-[480px] w-[350px] h-[138px] transition-all duration-300
                    ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                <div className='absolute top-4 right-4 cursor-pointer'
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}>
                    {/* <img src="/closeIcon.svg" alt="Close icon" className='w-4 h-4' /> */}
                </div>
              
                <div className='mx-6 mt-7 mb-6 text-[16px]'>
                    <div className='w-full flex justify-center'>
                        <span className=' font-normal'>{strings.signout_confirm_msg}</span>
                    </div>
                    <div className="flex justify-between mt-7 w-full font-semibold">
                        <button onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                        }}
                            className="p-auto border border-[#A6B4BA] md:w-[208px] w-[120px] h-[40px] rounded-[8px] cursor-pointer">
                            {strings.cancel_button}
                        </button>
                        <button onClick={(e) => {
                            e.stopPropagation();
                            onConfirmed();
                        }}
                            className="p-auto  bg-blue-500 rounded-[8px] primary-btn md:w-[208px] w-[120px] h-[40px] cursor-pointer">
                            {strings.yes_btn}
                        </button>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default ConfirmSignOut;
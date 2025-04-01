import React, { useState, useEffect } from 'react';
import strings from '../../../../stringFiles/dashboard/visitor.json'
import toast from 'react-hot-toast';

interface Props {
    phoneNumber: string
    onClose: () => void;
    onVerfied: () => void;
}

const OTPVerfication: React.FC<Props> = ({ phoneNumber, onVerfied, onClose }) => {

    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
    const [otp, setOtp] = useState<string>("");
    const [resendDisabled, setResendDisabled] = useState(true);
    const [timer, setTimer] = useState<number>(59);


    useEffect(() => {
        let interval: NodeJS.Timeout | undefined;

        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        if (timer === 0) {
            setResendDisabled(false);   
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [timer]);

    useEffect(() => {
        setTimeout(() => {
            setResendDisabled(false);
        }, 59000);
    }, []);

    const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            setIsClickedOutOfModal(true);

            setTimeout(() => {
                setIsClickedOutOfModal(false);
            }, 300);
        }
    };

    const handleOTPInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        toast.dismiss();
        if (!/^\d*$/.test(value)) { toast.error(strings.numbers_fields_error_message); return; }
        else if(value.length > 6) return;
        else { setOtp(value) }
    };

    const handleResendOTP = async () => {
        toast.dismiss();
        setResendDisabled(true);
        setTimer(59);
        setOtp("");


        // const response = await signup(registrationData);

        // if (response.status_code === 200) {
        //     toast.dismiss();
        //     toast.success(response.body.message);
        // }            
        // else {
        //     toast.dismiss();
        //     toast.error(strings.OTP_Error_message);
        // }
    };

    return (
        <div className={`fixed inset-0 bg-black/50 flex justify-center items-center z-20 pl-[272px]`} onClick={handleOutModal}>
            <div className={`relative bg-white rounded-lg shadow-lg w-[480px] h-[289px] transition-all duration-300
                    ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                <div className='absolute top-4 right-4 cursor-pointer'
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }}>
                    <img src="/closeIcon.svg" alt="Close icon" className='w-4 h-4' />
                </div>
                <div className='mx-6 mt-7 mb-6 text-[16px]'>
                    <p className='text-[#3E454C] text-[18px] font-bold font-inter flex justify-center mb-7'>{strings.otpVerification}</p>
                    <p className='text-[#465058] text-[16px] font-normal flex justify-center mb-6'>{strings.otpSubTitleMsg}<span className='font-semibold'>{phoneNumber}</span></p>
                    <input
                        type="text"
                        value={otp}
                        onChange={handleOTPInput}
                        className="w-full h-11 text-[16px] text-[#515F69] mb-7 border border-[#7A8C96]"
                        placeholder={strings.otp_place_holder}
                    />
                    <button onClick={(e) => {
                        e.stopPropagation();
                        onVerfied();
                    }}
                        className="p-auto rounded-[8px] primary-btn w-full h-[40px] cursor-pointer">
                        {strings.verify_btn}
                    </button>
                    <div className='flex justify-between mt-2'>
                        <button
                            onClick={handleResendOTP}
                            disabled={resendDisabled}
                            className={`text-[#3B82F6]  text-[14px] font-normal ${resendDisabled ? "opacity-50 cursor-not-allowed" : "hover:underline cursor-pointer"}`}
                        >{strings.resend_otp}</button>
                        <p className='text-[#515F69] text-[14px] text-normal'>{`00:${timer<10 ? '0' : ''}${timer}` }</p>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default OTPVerfication;
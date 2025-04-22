import React, { useState, useEffect, useRef } from 'react';
import strings from '../../../../stringFiles/dashboard/visitor.json'
import toast from 'react-hot-toast';
import { addVisitor, verifyVisitor } from '@/src/app/utils/apiServices';


type Host = {
    employee_id: number;
    full_name: string;
};

type Purpose = {
    purpose_id: number;
    purpose: string;
};

interface Props {
    phoneNumber: string
    onClose: (verfied: boolean) => void;
    visitorData: any;       
    visitor_image: File | null;
}

const OTPVerfication: React.FC<Props> = ({ phoneNumber, onClose, visitorData, visitor_image }) => {

    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState<boolean>(false);
    const [otp, setOtp] = useState(Array(6).fill(''));
    const [resendDisabled, setResendDisabled] = useState<boolean>(true);
    const [timer, setTimer] = useState<number>(59);
    const [isVerifyLoading, setIsVerifyLoading] = useState<boolean>(false);

    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

    useEffect(() => {
        const allDigitsEntered = otp.every((digit) => digit !== '');

        if (allDigitsEntered) {
            onVerfied();
        }
    }, [otp]);

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').trim();
        if (/^\d{6}$/.test(pastedData)) {
            const newOtp = pastedData.split('').slice(0, 6);
            setOtp(newOtp);

            inputRefs.current[5]?.focus();
        }
    };

    const onVerfied = async () => {
        // const req = {
        //     otp: otp.join(''),
        //     phone_no: phoneNumber,
        //     visitor_live_image: visitor_image
        // }
        const OTPVerifyingFormData = new FormData();
        OTPVerifyingFormData.append('otp', otp.join(''));
        OTPVerifyingFormData.append('phone_no', phoneNumber);
        if (visitor_image) {
            OTPVerifyingFormData.append('visitor_live_image', visitor_image);
        }
       
    
        setIsVerifyLoading(true);
        const response = await verifyVisitor(OTPVerifyingFormData);
        if (response.status_code === 200) {
            toast.dismiss();
            toast.success(response.body.message);
            setIsVerifyLoading(false);
            onClose(true);
        }
        else {
            toast.dismiss();
            toast.error(response.message);
        }
        setIsVerifyLoading(false);
    }

    const handleResendOTP = async () => {
        console.log("RESEND OTP CLICKED::::::::::::", visitorData);
        setResendDisabled(true);
        setTimer(59);
        const newOtp = Array(6).fill('');
        setOtp(newOtp);
        inputRefs.current[0]?.focus();

        const VisitorData = {
            visitor_name : visitorData.name,
            visitor_phone_no : visitorData.mobileNumber,
            visitor_purpose_id :visitorData.purpose.purpose_id,
            visitor_host_id : visitorData.host.employee_id,
            visitor_num_of_visitors : visitorData.noOfVisitors,
            visitor_email : visitorData.email,
            visitor_aadhar_no : visitorData.aadharNumber,
            otp_hash_code: 'web'
        };

        const response = await addVisitor(VisitorData);
        if (response.status_code === 200) {
            toast.dismiss();
            toast.success(response.body.message);
        }
        else {
            toast.dismiss();
            toast.error(response.message);
        }
    };

    return (
        <div className={`fixed inset-0 bg-black/50 flex justify-center items-center z-20 pl-[272px]`} onClick={handleOutModal}>
            <div className={`relative bg-white rounded-lg shadow-lg w-[480px] h-[289px] transition-all duration-300 box-border
                    ${isClickedOutOfModal ? "scale-105" : "scale-100"}`}>
                <div className='absolute top-4 right-4 cursor-pointer'
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose(false);
                    }}>
                    <img src="/closeIcon.svg" alt="Close icon" className='w-4 h-4' />
                </div>
                <div className='mx-6 mt-7 mb-6 text-[16px] box-border'>
                    <p className='text-[#3E454C] text-[18px] font-bold font-inter flex justify-center mb-5 box-border'>{strings.otpVerification}</p>
                    <p className='text-[#465058] text-[16px] font-normal flex justify-center mb-6 box-border'>{strings.otpSubTitleMsg} <span className='font-semibold'> &nbsp;{phoneNumber}</span></p>
                    <div className="flex space-x-[18px] mb-5">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => {
                                    inputRefs.current[index] = el;
                                }}
                                type="text"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                className="w-14 h-14 text-center text-xl border border-gray-400 rounded focus:outline-none box-border "
                                maxLength={1}
                            />
                        ))}
                    </div>
                    
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onVerfied();
                        }}
                        className={`p-auto rounded-[8px] primary-btn w-full h-[40px] cursor-pointer box-border flex items-center justify-center ${isVerifyLoading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        disabled={isVerifyLoading}
                    >
                        {isVerifyLoading ? (
                            <svg
                                className="animate-spin h-6 w-6 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                ></path>
                            </svg>
                        ) : (
                            strings.verify_btn
                        )}
                    </button>
                    <div className='flex justify-center mt-2'>
                        <button
                            onClick={handleResendOTP}
                            disabled={resendDisabled}
                            className={`text-[#3B82F6] text-[14px] font-normal box-border ${resendDisabled ? "cursor-not-allowed text-black" : "hover:underline cursor-pointer"}`}
                        >
                            {resendDisabled ? `00:${timer < 10 ? '0' : ''}${timer}` : "Resend OTP"}
                        </button>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default OTPVerfication;
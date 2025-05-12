"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import strings from "../../stringFiles/string-signin/forgot-password.json";

export default function ForgotPassword() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");


  const handleClose = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {

    if (e.target === e.currentTarget) {
      setOpen(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error(strings.emailInvalidMessage);
      return;
    }
    toast.success("Password reset link has been sent to your email.");
  };

  return (
    <>
      <p className="text-sm text-[#285D76] cursor-pointer hover:underline text-right inline mb-0" onClick={() => setOpen(true)}>
        {strings.forgotPasswordLink}
      </p>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 " onClick={handleClose}>
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 w-[90%] md:w-[55%] lg:w-[35%]">
            <h2 className="text-lg font-semibold text-center">{strings.forgotPasswordTitle}</h2>
            <p className="text-sm text-gray-600 text-center mb-4">{strings.forgotPasswordSubTitle}</p>
            <label className={`text-[12px] font-medium`}>{strings.email} <span className="text-red-500">*</span></label>
            <input
              type="email"
              className="w-full border border-[#5F717B] rounded-md p-2 text-ellipsis"
              placeholder={strings.emailPlaceHolder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === " " && email === "" ) e.preventDefault();
              }}
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            />

            <div className="flex justify-between space-x-2 mt-6">
              <button
                className="px-4 w-[47%] py-2 border rounded-md text-[#5F717B] hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                {strings.cancel}
              </button>
              <button
                className="px-4 w-[47%] py-2 primary-btn text-white rounded-md hover:bg-blue-700"
                onClick={handleForgotPassword}
              >
                {strings.submit}
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}

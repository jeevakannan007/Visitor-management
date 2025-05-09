import React, { useState } from "react";
import strings from "./stringFiles/string-signin/changed-password.json";

interface ChangePasswordProps {
  onClose: () => void;
}

const ChangePassword: React.FC<ChangePasswordProps> = ({ onClose }) => {
  const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [errors, setErrors] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleOldPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!value.includes(" ")) {
      setOldPassword(value);

      if (value) {
        setErrors((prev) => ({ ...prev, oldPassword: "" }));
      }
    }
  };

  const handleNewPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!value.includes(" ")) {
      setNewPassword(value);

      if (value) {
        setErrors((prev) => ({ ...prev, newPassword: "" }));
      }
    }
  };

  const handleSave = () => {
    let isValid = true;
    const newErrors = {
      oldPassword: "",
      newPassword: "",
    };

    if (!oldPassword.trim()) {
      newErrors.oldPassword = "Old password is required";
      isValid = false;
    } else if (oldPassword.length < 4) {
      newErrors.oldPassword = "Old password must be at least 4 characters";
      isValid = false;
    }

    if (!newPassword.trim()) {
      newErrors.newPassword = "New password is required";
      isValid = false;
    } else if (newPassword.length < 4) {
      newErrors.newPassword = "New password must be at least 4 characters";
      isValid = false;
    } else if (oldPassword === newPassword) {
      newErrors.newPassword =
        "New password must be different from old password";
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      onClose();
    }
  };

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 md:pl-[272px]"
      onClick={handleOutModal}
    >
      <div
        className={`bg-white rounded-lg shadow-lg p-6 w-[342px] md:w-[65%] lg:w-[40%] transition-all duration-300 ${
          isClickedOutOfModal ? "scale-105" : "scale-100"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold text-center">
          {strings.changed_password_name}
        </h2>

        <div className="mt-4">
          <label className={`text-[12px] font-medium `}>
            {strings.old_password_label}
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type={showOldPassword ? "text" : "password"}
              className={`w-full border text-[15px] ${
                errors.oldPassword ? "border-red-500" : "border-[#5F717B]"
              } rounded-md p-2 pr-10 text-ellipsis`}
              placeholder={strings.old_password_placeholder}
              value={oldPassword}
              onChange={handleOldPasswordChange}
              onKeyDown={(e) => {
                if (e.key === " ") e.preventDefault();
              }}
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            />
            <button
              type="button"
              className="absolute top-1/2 transform -translate-y-1/2 right-2 bg-white z-10 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setShowOldPassword(!showOldPassword);
              }}
            >
              {showOldPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
          {errors.oldPassword && (
            <p className="text-red-500 text-sm mt-1">{errors.oldPassword}</p>
          )}
        </div>

        <div className="mt-4">
          <label className={`text-[12px] font-medium`}>
            {strings.new_password_label} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              className={`w-full border text-[15px] ${
                errors.newPassword ? "border-red-500" : "border-[#5F717B]"
              } rounded-md p-2 pr-10 text-ellipsis`}
              placeholder={strings.new_password_placeholder}
              value={newPassword}
              onChange={handleNewPasswordChange}
              onKeyDown={(e) => {
                if (e.key === " ") e.preventDefault();
              }}
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            />
            <button
              type="button"
              className="absolute top-1/2 transform -translate-y-1/2 right-2 bg-white z-10 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setShowNewPassword(!showNewPassword);
              }}
            >
              {showNewPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
          {errors.newPassword && (
            <p className="text-red-500 text-sm mt-1">{errors.newPassword}</p>
          )}
        </div>

        <div className="flex justify-center space-x-2 mt-6">
          <button
            className="px-4 text-[16px] font-medium w-[49%] py-2 border rounded-md text-[#5F717B] hover:bg-gray-100"
            onClick={onClose}
          >
            {strings.cancel_btn}
          </button>
          <button
            className="px-4 text-[16px] font-medium w-[49%] py-2 primary-btn text-white rounded-md hover:bg-blue-700"
            onClick={handleSave}
          >
            {strings.save_btn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;

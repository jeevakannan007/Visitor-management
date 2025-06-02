import React, { useState, useRef, useEffect } from "react";
import ChangePassword from "./ChangePassword";
import ConfirmSignOut from "./ConfirmSignOut";
import strings from "./stringFiles/string-signin/changed-password.json";
import styles from "./header-component.module.css";
import {
  getLocalStorageItem,
  removeAllLocalStorageItem,
} from "./utils/helpers";
import { removeToken } from "./utils/CookiesManagement";
import ProfileImageViewer from "./ProfileImageViewer";

const HeaderComponent = () => {
  const [dropdownModel, setDropDownModel] = useState(false);
  const [isChangePasswordModel, setIsChangePasswordModel] = useState(false);
  const [isSignOutBoxOpened, setIsSignOutBoxOpened] = useState(false);
  const [userFullName, SetUserFullName] = useState<string>("");
  const [profileImage, setProfileImage] = useState<string>("");
  const [isProfileImageClicked, setIsProfileImageClicked] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const userInfo = getLocalStorageItem("userInfo");
    if (userInfo) {
      let userName = JSON.parse(userInfo).full_name;
      if (userName.length > 35) {
        SetUserFullName(JSON.parse(userInfo).first_name);
      } else {
        SetUserFullName(userName);
      }
      setProfileImage(JSON.parse(userInfo).employee_profile_image);
    }
  }, []);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setDropDownModel(false);
    }
  };
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = () => {
    removeAllLocalStorageItem();
    removeToken("auth-token");
    removeToken("csrftoken");
    window.location.href = "/sign-in";
  };

  return (
    <div className="flex flex-row items-center justify-end">
      <div className="flex flex-row items-center ml-2 mr-3 text-[12px] font-normal">
        <div className="relative inline-block" ref={dropdownRef}>
          <div className="flex items-center justify-end ">
            <img
              src={profileImage || "/defaultUserPic.svg"}
              className="w-8 h-8 mr-2 rounded-full shrink-0"
              onClick={() => setIsProfileImageClicked(prev => !prev)}
            />
            {isProfileImageClicked && profileImage &&
              <ProfileImageViewer
                onClose={() => setIsProfileImageClicked(false)}
                profileSrc={profileImage}
              />
            }
            <span
              className={`cursor-pointer ${styles["responsive-profile-name"]}  whitespace-normal break-words`}
              onClick={(e) => {
                e.stopPropagation();
                setDropDownModel((prev) => !prev);
              }}
            >
              {userFullName}
            </span>
            <img
              src="dropDownArrowIcon.svg"
              className={`min-w-2 min-h-2 ml-2 cursor-pointer transition-transform duration-50 ${
                dropdownModel ? "rotate-180" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setDropDownModel((prev) => !prev);
              }}
              alt="Toggle Arrow"
            />
          </div>

          {dropdownModel && (
            <div
              className={`absolute right-1 mt-2 w-[170px] font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-10 ${styles["animate-fade-down"]}`}
            >
              <div className="py-1">
                <div
                  className="rounded-md px-2 py-2 mx-1 hover:bg-[#EFF3F6] cursor-pointer transition-colors"
                  onClick={() => {
                    setIsChangePasswordModel(true);
                    setDropDownModel(false);
                  }}
                >
                  <div className="flex items-center gap-2">
                    <img
                      src="/changeIcon.svg"
                      alt="Change Icon"
                      className="w-5 h-6"
                    />
                    <span className="text-[#5F717B] text-[14px] font-opensans whitespace-nowrap inline">
                      {strings.changed_password_name}
                    </span>
                  </div>
                </div>

                <div
                  className="px-3 py-2 rounded-md mx-1 hover:bg-[#EFF3F6] cursor-pointer transition-colors"
                  onClick={() => {
                    setIsSignOutBoxOpened(true);
                    setDropDownModel(false);
                  }}
                >
                  <div className="flex items-center gap-2">
                    <img src="/signOutIcon.svg" alt="Sign Out Icon" />
                    <span className="text-[#5F717B] text-[14px] font-opensans font-medium">
                      {strings.sign_out}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isChangePasswordModel && (
            <ChangePassword onClose={() => setIsChangePasswordModel(false)} />
          )}
          {isSignOutBoxOpened && (
            <ConfirmSignOut
              onConfirmed={handleSignOut}
              onClose={() => setIsSignOutBoxOpened(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default HeaderComponent;

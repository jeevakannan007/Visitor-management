"use client";
import React, { useEffect, useRef, useState } from "react";
import strings from "../stringFiles/dashboard/role.json";
import NavigationSkeletonLoader from "@/src/Loader/NavigationSkeletonLoader";
import Pagination from "../visitor/components/Visitor-Components/VisitorPagination";
import { hasPermission } from "@/src/app/RBAC-utilities/permission";
import AddRole from "./AddRole";
import ContentLoader from "react-content-loader";
import RoleTableSkeletonLoader from "./RoleTableSkeletonLoader";
import TableHeader from "./RoleHeader";
import styles from "./scroll.module.css";
import HeaderComponent from "../HeaderComponent";
import RoleHeirarchy from "./RoleHeirarchyModel";
import { features } from "./CreateRoleForm";

interface RoleData {
  id?: number;
  name: string;

  noOfUsers?: number;

  description: string;
  features: Record<string, boolean>;
}

type RoleProps = {
  onToggleMenu?: () => void;
};
type FeatureItem = {
  id: string;
  label: string;
  description?: string;
  children?: FeatureItem[];
};

const ITEMS_PER_PAGE = 10;

const Role = ({ onToggleMenu }: RoleProps) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(
    {}
  );

  const [activeDropdownId, setActiveDropdownId] = useState<number | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [hasPermissionForGet, setHasPermissionForGet] = useState<boolean>(true);
  const [showAddRole, setShowAddRole] = useState<boolean>(false);
  const [isRoleLoading, setIsRoleLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRoles, setTotalRoles] = useState(0);
  const [sortKey, setSortKey] = useState(" ");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [roles, setRoles] = useState<RoleData[]>([]);
  const [displayedRoles, setDisplayedRoles] = useState<RoleData[]>([]);
  const [selectedRole, setSelectedRole] = useState<RoleData | null>(null);
  const [roleToEdit, setRoleToEdit] = useState<RoleData | null>(null);
  const [showUserModal, setShowUserModal] = useState<boolean>(false);
  const [selectedUserRole, setSelectedUserRole] = useState<RoleData | null>(
    null
  );
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteRoleId, setDeleteRoleId] = useState<number | null>(null);
  const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);

  const [menuVisible, setMenuVisible] = useState<number | null>(null); // tracks which row's menu is open
  const [isAddRoleClosing, setIsAddRoleClosing] = useState(false);
  const [isroleherrarchy, setIsRoleHierarchy] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDeleteBtnLoading, setIsDeleteBtnLoading] = useState<boolean>(false);

  const buttonRefs = useRef<{ [key: string]: HTMLTableCellElement | null }>({});
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const predefinedRoles: RoleData[] = [
      {
        id: 1,
        name: "Manager",

        noOfUsers: 10,

        description: "Can manage dashboards and employees.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: true,
        },
      },
      {
        id: 2,
        name: "Viewer",

        noOfUsers: 5,

        description: "Can only view reports and analytics.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 3,
        name: "Professor",

        noOfUsers: 5,

        description: "Can only view reports and analytics.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 4,
        name: "Assistants",

        noOfUsers: 5,

        description: "Can only view reports and analytics.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 5,
        name: "Manager",

        noOfUsers: 5,

        description: "Can only view reports and analytics.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 6,
        name: "Professor",

        noOfUsers: 5,

        description: "Can only view reports and analytics.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 7,
        name: "Professor",

        noOfUsers: 5,

        description: "Can only view reports and analytics.",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 8,
        name: "Professor",

        noOfUsers: 5,

        description:
          "mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 9,
        name: "Professor",

        noOfUsers: 5,

        description:
          "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
      {
        id: 10,
        name: "Professor",

        noOfUsers: 5,

        description:
          "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        features: {
          dashboard: true,
          analysis: true,
          reports: true,
          visitors: false,
          employee: false,
        },
      },
    ];

    setTimeout(() => {
      setRoles(predefinedRoles);
      setTotalRoles(predefinedRoles.length);
      setTotalPages(Math.ceil(predefinedRoles.length / ITEMS_PER_PAGE));
      setIsRoleLoading(false);
    }, 500); // Simulate API delay
  }, []);

  // Update displayed roles when roles, pagination, or sorting changes
  useEffect(() => {
    if (roles.length === 0) return;

    // Sort the roles if needed
    let sortedRoles = [...roles];
    if (sortKey !== " ") {
      sortedRoles.sort((a, b) => {
        let valueA, valueB;

        // Determine what property to sort by
        switch (sortKey) {
          case "roleName":
            valueA = a.name;
            valueB = b.name;
            break;
          case "noOfUsers":
            valueA = a.noOfUsers || 0;
            valueB = b.noOfUsers || 0;
            break;
          default:
            valueA = a.name;
            valueB = b.name;
        }

        // Compare the values
        if (valueA < valueB) return sortOrder === "asc" ? -1 : 1;
        if (valueA > valueB) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }

    // Calculate pagination
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    // Slice the array to get current page items
    setDisplayedRoles(sortedRoles.slice(startIndex, endIndex));
  }, [roles, currentPage, sortKey, sortOrder]);

  const handleClickOutside = (event: MouseEvent) => {
    const activeDropdown = dropdownRef.current;
    const activeButton = buttonRefs.current[activeDropdownId ?? ""];

    if (
      activeDropdown &&
      !activeDropdown.contains(event.target as Node) &&
      activeButton &&
      !activeButton.contains(event.target as Node)
    ) {
      setIsDropdownOpen(false);
      setActiveDropdownId(null);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeDropdownId]);

  useEffect(() => {
    setHasPermissionForGet(false); // simulate permission check
  }, []);

  const toggleMenu = (roleId: number) => {
    if (isDropdownOpen) {
      setIsDropdownOpen(false);
    } else {
      const buttonRect = buttonRefs.current[roleId]?.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (buttonRect) {
        let menuHeight = 0;
        let aboveHeight = 0;
        if (hasPermission(strings.role_update)) {
          menuHeight += 44;
          aboveHeight -= 40;
        }
        if (hasPermission(strings.role_delete)) {
          menuHeight += 44;
          aboveHeight -= 40;
        }
        const above = buttonRect.bottom + menuHeight + 80 > windowHeight;
        setPosition({
          top: above ? aboveHeight : 40,
          left: -140,
        });
      }

      setIsDropdownOpen(true);
    }
  };

  const handleSaveRole = (role: RoleData) => {
    console.log(role);
    
    setIsRoleLoading(true);

    if (roleToEdit && roleToEdit.id !== undefined) {
      // Edit existing role
      setRoles((prev) => {
        const updatedRoles = prev.map((r) =>
          r.id === roleToEdit.id ? { ...role, id: roleToEdit.id } : r
        );
        setTotalRoles(updatedRoles.length);
        setTotalPages(Math.ceil(updatedRoles.length / ITEMS_PER_PAGE));
        return updatedRoles;
      });
    } else {
      // Create new role at the top with ID 1 and increment all other IDs
      setRoles((prev) => {
        // Increment all existing IDs by 1
        const shiftedRoles = prev.map((r) => ({
          ...r,
          id: r.id !== undefined ? r.id + 1 : undefined,
        }));
        const updatedRoles = [
          { ...role, id: 1, noOfUsers: 0 },
          ...shiftedRoles,
        ];
        // Add new role at the beginning with ID 1

        setTotalRoles(updatedRoles.length);
        setTotalPages(Math.ceil(updatedRoles.length / ITEMS_PER_PAGE));
        return updatedRoles;
      });
    }

    setShowAddRole(false);
    setSelectedRole(null);
    setRoleToEdit(null); // Clear the role being edited
    setTimeout(() => setIsRoleLoading(false), 100);
  };
  const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      setIsClickedOutOfModal(true);
      setTimeout(() => {
        setIsClickedOutOfModal(false);
        // setSelectedRole(null);
      }, 300);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchKey = e.target.value.toLowerCase();
    if (searchKey.trim() === "") {
      // When search is cleared, reset to show all data with pagination
      setTotalRoles(roles.length);
      setTotalPages(Math.ceil(roles.length / ITEMS_PER_PAGE));
      setCurrentPage(1); // Reset to first page when search is cleared
    } else {
      // Filter data based on search
      const filteredRoles = roles.filter(
        (role) =>
          role.name.toLowerCase().includes(searchKey) ||
          (role.description &&
            role.description.toLowerCase().includes(searchKey))
      );

      setDisplayedRoles(filteredRoles.slice(0, ITEMS_PER_PAGE));
      setTotalRoles(filteredRoles.length);
      setTotalPages(Math.ceil(filteredRoles.length / ITEMS_PER_PAGE));
      setCurrentPage(1); // Reset to first page on new search
    }
  };

  const handleSearchIconClick = () => searchInputRef.current?.focus();

  const handleCloseModal = () => {
    setIsAddRoleClosing(true);
    setExpandedItems({});

    setTimeout(() => {
      setSelectedRole(null);
      setIsAddRoleClosing(false);
    }, 300); // Match this to your animation duration
  };

  const handleUserClick = (e: React.MouseEvent, role: RoleData) => {
    e.stopPropagation(); // Prevent row click event
    setSelectedUserRole(role);
    setShowUserModal(true);
  };

  // Replace the handleEditFromMenu function with this:
  const handleEditFromMenu = (role: RoleData) => {
    setRoleToEdit(JSON.parse(JSON.stringify(role)));
    setShowAddRole(true);
  };

  // And replace the Edit button in the three dots menu with this:
  const handleDeleteRole = (id?: number) => {
    if (!id) return;

    setRoles((prevRoles) => {
      const updatedRoles = prevRoles.filter((role) => role.id !== id);
      setTotalRoles(updatedRoles.length);
      setTotalPages(Math.ceil(updatedRoles.length / ITEMS_PER_PAGE));
      return updatedRoles;
    });
  };

  const closeUserModal = () => {
    setShowUserModal(false);
    setSelectedUserRole(null);
  };

  return hasPermissionForGet ? (
    <NavigationSkeletonLoader />
  ) : (
    <div className="w-full bg-gray-100 h-full text-[#373D42] overflow-hidden">
      {/* Header */}
      <div className="w-full h-[72px] flex justify-between items-center px-4">
        <img
          src="sideMenu.svg"
          className="w-6 h-6 md:hidden block mr-3"
          onClick={onToggleMenu}
        />
        <div className="text-[18px] font-bold">
          {strings.role_permission_Title}
        </div>
        <HeaderComponent />
      </div>

      {/* Main Content */}
      <div className="w-full h-[87%] rounded-md bg-white border border-[#A6B4BA] flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="h-[79px] w-full bg-white flex justify-between items-center px-6">
          <div
            className={`flex items-center h-full flex-1 my-auto  ${
              !hasPermission("visitor.view") && "invisible"
            }`}
          >
            <i
              className="flex items-center justify-center min-w-[24px] min-h-[24px] mr-3"
              onClick={handleSearchIconClick}
            >
              <img
                src="/searchIcon.svg"
                alt="icon"
                className="w-[18px] h-[18px]"
              />
            </i>
            <div className="text-[14px] text-gray/20 flex-1">
              <input
                type="text"
                ref={searchInputRef}
                name="search"
                autoComplete="off"
                placeholder={strings.search_here}
                className="font-bold w-full search-input p-0 !p-0"
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="flex sm:w-[157px] w-[77px] h-[40px] my-auto mr-4  justify-end">
            <button
              className={`primary-btn w-[149px] h-[40px]  rounded-md flex items-center ml-4 `}
              onClick={() => {
                setIsRoleHierarchy(true);
                setActiveDropdownId(null);
              }}
            >
              <div className="font-medium ml-4 mr-2">
                {strings.role_btn}

                <span className="sm:inline hidden">
                  {strings.heirarchy_btn}
                </span>
              </div>
            </button>
          </div>

          <div className="flex sm:w-[157px] w-[77px] h-[40px] my-auto mr-4 justify-end">
            <button
              className={`primary-btn w-[149px] h-[40px]  rounded-md flex items-center ml-4`}
              onClick={() => {
                setRoleToEdit(null);
                setShowAddRole(true);
              }}
            >
              <i className="flex items-center justify-center pl-2 min-w-[14px] min-h-[14px]">
                <img
                  src="/AddVisitorBtnIcon.svg"
                  alt="icon"
                  className="w-[14px] h-[14px] mr-[8px] ml-[12px]"
                />
              </i>

              <div className="font-medium ml-1 mr-2">
                {strings.add_btn}

                <span className="sm:inline hidden">{strings.role_btn}</span>
              </div>
            </button>

            {isroleherrarchy && (
              <RoleHeirarchy onClose={() => setIsRoleHierarchy(false)} />
            )}
            {showAddRole && (
              <AddRole
                onSave={handleSaveRole}
                onClose={() => {
                  setShowAddRole(false);
                  setRoleToEdit(null);
                }}
                
                roleToEdit={roleToEdit}
                isClosing={isAddRoleClosing}
                expandedItems={expandedItems} // ✅ PASS
                setExpandedItems={setExpandedItems}
                selectedRole={selectedRole}
                
                
              />
            )}
          </div>
        </div>

        {selectedRole && (
          <div
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 sm:pl-[272px] p-4"
            onClick={handleOutModal}
          >
            <div
              className={`
        bg-white shadow-lg transition-all duration-300 transform overflow-y-auto
        
        fixed top-0 right-0 h-full  
  w-full max-w-[220px]     
        ${isAddRoleClosing ? styles.slidePanelExit : styles.slidePanelEnter}
        ${isClickedOutOfModal ? "scale-105" : "scale-100"}
        sm:mx-0 sm:max-w-[480px]    
  md:max-w-[500px]            
  lg:max-w-[600px]            
  xl:max-w-[700px]            
      `}
            >
              <div className="fixed top-0 left-0 right-0 bg-white z-30 p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-[#5F717B] text-base sm:text-lg font-inter">
                    {strings.edit_label}
                  </h3>
                  <button
                    onClick={handleCloseModal}
                    className="text-[#5F717B] mt-2 sm:mt-0"
                  >
                    <img
                      src="/closeIcon.svg"
                      alt="close"
                      className="w-4 sm:w-4 md:w-5 h-auto"
                    />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-7 max-h-screen overflow-y-auto">
                {/* Header */}

                {/* Role Name */}
                {/* <div className="text-lg sm:text-xl font-Inter text-[#212529] break-words w-full">
                  {selectedRole.name}
                </div> */}

                <div className="flex flex-col mt-16 gap-4">
                  {selectedRole && selectedRole.id !== undefined && (
                    <>
                      <div className="text-lg sm:text-xl font-Inter text-[#212529] break-words w-full">
                        {selectedRole.name}
                      </div>
                      <div className="flex items-center justify-between gap-x-[30px] flex-nowrap w-full cursor-pointer"  onClick={() => {
    if (!selectedRole || !selectedRole.id) return; // prevent toggling if no user/role

    setExpandedItems((prev) => ({
      ...prev,
      [String(selectedRole.id)]: !prev[String(selectedRole.id)],
    }));
  }}>
                        {/* Left side: Label and count */}
                        <div className="flex items-center gap-x-[40px] min-w-0">
                          <label className="text-[#7A8C96] text-sm sm:text-base whitespace-nowrap">
                            {strings.no_Of_user}
                          </label>
                          <div>
                            
                          </div>
                          <label className="text-m sm:text-base text-[#3E454C]    break-words">
                            {selectedRole.noOfUsers}
                          </label>
                        </div>

                        {/* Right side: Dropdown arrow */}
                        {(selectedRole.noOfUsers ?? 0) > 0 && (
                          <img
                            src={
                              expandedItems[String(selectedRole.id)]
                                ? "dropUpArrowIcon.svg"
                                : "dropDownArrowIcon.svg"
                            }
                            alt="toggle"
                            className="cursor-pointer w-4 h-auto flex-shrink-0 ml-4"
                            onClick={() =>
                              setExpandedItems((prev) => ({
                                ...prev,
                                [String(selectedRole.id)]:
                                  !prev[String(selectedRole.id)],
                              }))
                            }
                          />
                        )}
                      </div>

                      {/* Expandable user list */}
                      {expandedItems[String(selectedRole.id)] && (
                        <ul
                          className="ml-0 mt-2 max-w-full max-h-60 overflow-y-auto bg-white space-y-1.5"
                          style={{
                            scrollbarWidth: "none", // Firefox
                            msOverflowStyle: "none", // IE 10+
                          }}
                        >
                          {Array.from({
                            length: selectedRole.noOfUsers || 0,
                          }).map((_, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-3 p-3 bg-white rounded-lg
                   shadow-sm shadow-gray-200
                   transition-all duration-300 ease-in-out
                    cursor-pointer"
                            >
                              {/* Profile circle with first letter */}
                              <div
                                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center
                       text-gray-700 font-semibold text-sm shadow-inner flex-shrink-0"
                              >
                                {String.fromCharCode(65 + (index % 26))}
                              </div>

                              {/* User details */}
                              <div className="flex flex-col overflow-hidden">
                                <span className="text-sm font-semibold text-gray-800 truncate leading-tight">
                                  User {index + 1}
                                </span>
                                <span className="text-xs text-gray-500 truncate mt-0.5 leading-snug">
                                  user{index + 1}@example.com
                                </span>
                              </div>
                            </li>
                          ))}
                          <style>{`
      ul::-webkit-scrollbar {
        display: none;
      }
    `}</style>
                        </ul>
                      )}
                    </>
                  )}
                </div>

                {/* Description */}
                <div className="w-full border-y border-gray-300 py-4">
                  <p className="mb-2 text-[#5F717B] font-inter text-sm sm:text-base">
                    {strings.description_label}
                  </p>
                  <label className="text-[#3E454C] font whitespace-pre-wrap break-words text-sm sm:text-base">
                    {selectedRole.description}
                  </label>
                </div>

                {/* Features */}
                <div className="w-full">
                  <p className="mb-2 font-inter text-[#515F69] text-sm sm:text-base">
                    {strings.features_permission}
                  </p>
                  <ul className="space-y-2">
                    {features.map((feature: FeatureItem) => {
                      const isSelected = selectedRole.features[feature.id];
                      const hasChildren =
                        feature.children && feature.children.length > 0;
                      if (!isSelected) return null;

                      return (
                        <li
                          key={feature.id}
                          className="border-2 p-3 rounded-md"
                        >
                          {/* Parent row */}
                          <div
                            className="flex justify-between items-center cursor-pointer"
                            onClick={() =>
                              setExpandedItems((prev) => ({
                                ...prev,
                                [feature.id]: !prev[feature.id],
                              }))
                            }
                          >
                            <div className="flex flex-col text-sm sm:text-base">
                              <span className="font-medium text-[#212529]">
                                {feature.label}
                              </span>
                              {feature.description && (
                                <span className="text-xs sm:text-sm text-[#5F717B] mt-1">
                                  {feature.description}
                                </span>
                              )}
                            </div>

                            {/* Dropdown toggle for children */}
                            {hasChildren && (
                              <img
                                src={
                                  expandedItems[feature.id]
                                    ? "dropUpArrowIcon.svg"
                                    : "dropDownArrowIcon.svg"
                                }
                                alt="toggle"
                                className="cursor-pointer w-4 sm:w-4 md:w-4 h-auto"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setExpandedItems((prev) => ({
                                    ...prev,
                                    [feature.id]: !prev[feature.id],
                                  }));
                                }}
                              />
                            )}
                          </div>

                          {/* Children list (if expanded) */}
                          {hasChildren &&
                            expandedItems[feature.id] &&
                            feature.children && (
                              <ul className="mt-2  space-y-1">
                                {feature.children.map((child: FeatureItem) =>
                                  selectedRole.features[child.id] ? (
                                    <li
                                      key={child.id}
                                      className="flex items-center gap-2 mt-3 text-sm sm:text-base"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <div className="flex flex-col text-sm sm:text-base bg-gray-50 border border-gray-300 rounded-md p-2 w-full">
                                        <span className="text-[15px] text-[#212529] ml-3">
                                          {child.label}
                                        </span>
                                        {child.description && (
                                          <span className="text-[8px] sm:text-sm text-[#5F717B] ml-3 mt-1">
                                            {child.description}
                                          </span>
                                        )}
                                      </div>
                                    </li>
                                  ) : null
                                )}
                              </ul>
                            )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal for Viewing Users */}
        {showUserModal && selectedUserRole && (
          <div
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-30 `"
            onClick={handleOutModal}
          >
            <div
              className={`bg-white rounded-lg w-[480px] max-h-[600px] overflow-y-auto shadow-xl lg transition-all duration-300 transform ${
                isClickedOutOfModal ? "scale-105" : "scale-100"
              }`}
            >
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-medium">
                  Users with {selectedUserRole.name} Role
                </h3>
                <button onClick={closeUserModal} className="text-gray-500">
                  <div className="tooltip">
                    <img
                      src="/closeIcon.svg"
                      alt="Close Icon"
                      className="w-5 h-5 cursor-pointer"
                    />
                    <div className="tooltip-text hover: text-amber-950"></div>
                  </div>
                </button>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-500 mb-4">
                  Total users: {selectedUserRole.noOfUsers}
                </p>

                {/* Mock user list - replace with actual data in production */}
                <ul className="divide-y divide-gray-200">
                  {Array.from({ length: selectedUserRole.noOfUsers || 0 }).map(
                    (_, index) => (
                      <li key={index} className="py-3 flex items-center">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3 text-gray-600">
                          {/* User avatar or initials */}
                          {String.fromCharCode(65 + (index % 26))}
                        </div>
                        <div>
                          <p className="font-medium">User {index + 1}</p>
                          <p className="text-sm text-gray-500">
                            user{index + 1}@example.com
                          </p>
                        </div>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-30 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-md p-6 w-96 ">
              <div className="relative a flex items-center justify-center">
                <img src="/DeleteIcon.svg" alt="" />
              </div>


              <p className="text-gray-600 px-6 p-2 text-nowrap mt-4 mb-6">
                Are you sure you want to delete this role?
              </p>
              <div className="flex justify-end  space-x-4">
                <button
                  className="w-full px-4 py-2 bg-white border rounded-[12px] hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeleteRoleId(null);
                  }}
                >
                  Cancel
                </button>
                <button
                  className="w-full px-6 py-2 bg-red-600 text-white rounded-[12px] hover:bg-red-700"
                  onClick={() => {
                    if (deleteRoleId !== null) {
                      handleDeleteRole(deleteRoleId);
                      setDeleteRoleId(null);
                      setShowDeleteModal(false);
                    }
                  }}
                >
                  
                   {isDeleteBtnLoading ? (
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
                                                    strings.delete_ico
                                                  )}
                                               
                </button>
                
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="min-w-full bg-white border rounded-lg">
            <TableHeader
              headers={[
                { label: "Role Name", width: "204px", hasDropdownIcon: true },
               
                { label: "No of Users", width: "204px", hasDropdownIcon: true },
                { label: "Description", width: "204px" },
                { label: "", width: "10px" },
              ]}
            />
            {isRoleLoading ? (
              <RoleTableSkeletonLoader />
            ) : (
              <tbody className="overflow-auto">
                {displayedRoles.length > 0 ? (
                  displayedRoles.map((role, index) => (
                    <tr
                      key={index}
                      className="border-b hover:bg-[#EFF3F6] transition text-[14px] text-[#5F717B] font-normal font-['Open_Sans'] h-[11%] overflow-hidden cursor-pointer"
                      onClick={() => {
                        setSelectedRole(role);
                        setMenuVisible(null);
                      }}
                    >
                      <td className="px-3 py-[0.73] h-[24px]  min-w-[120px] max-w-[190px]">
                        {/* Set max width */}
                        <span
                          className="font-semibold text-[#373D42] px-3 py-[1%] truncate whitespace-nowrap overflow-hidden block"
                          title={role.name}
                        >
                          {role.name}
                        </span>
                      </td>

                      <td className="px-3 py-[0.73%]">
                        <button
                          className="text-black-500 hover:text-black font-semibold"
                          onClick={(e) => handleUserClick(e, role)}
                        >
                          {role.noOfUsers || 0}
                        </button>
                      </td>
                      <td className="px-3 py-[0.73%] max-w-[300px]">
                        <div className="relative group">
                          <div className="truncate overflow-hidden text-[#5F717B] text-sm">
                            {role.description}
                          </div>
                          <div
                            className={`absolute z-2 invisible group-hover:visible bg-gray-50 text-[#373D42]  text-xs  py-2 px-2 whitespace-normal break-words left-0 max-h-[100px] overflow-y-auto border border-black rounded-none max-w-[250px] shadow-md
        ${styles.customScroll} ${
                              index > roles.length - 4
                                ? "bottom-full mb-1"
                                : "top-full mt-1 "
                            }`}
                          >
                            {role.description}
                          </div>
                        </div>
                      </td>

                      {/************************************************** */}

                      <td
                        className={`pl-2  pr-3  py-[0.73%] min-w-[52px] text-blue-500  relative cursor-pointer`}
                        ref={(el) => {
                          if (role.id !== undefined) {
                            buttonRefs.current[role.id] = el;
                          }
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (role.id == undefined) return;
                          if (activeDropdownId === role.id) {
                            setActiveDropdownId(null);
                          } else {
                            toggleMenu(role.id);
                            setActiveDropdownId(role.id);
                          }
                        }}
                      >
                        <img
                          src="/optionsVisitorIcon.svg"
                          className="w-8 h-8"
                        />

                        {activeDropdownId === role.id && (
                          <div
                            ref={dropdownRef}
                            className={`absolute w-[174px] font-normal bg-white shadow-lg rounded-lg border border-gray-300 z-10 transition-all ${
                              !(
                                hasPermission(strings.role_update) ||
                                hasPermission(strings.role_delete)
                              ) && "hidden"
                            }`}
                            style={{
                              top: `${position.top}px`,
                              left: `${position.left}px`,
                            }}
                          >
                            <div className="px-1 py-2">
                              <div
                                className={`hover:bg-blue-100 text-blue-600 rounded-md px-2 py-2 cursor-pointer ${
                                  !hasPermission(strings.role_update) &&
                                  "hidden"
                                }`}
                                onClick={(e) => {
                                  
                                  setMenuVisible(null);
                                  handleEditFromMenu(role);
                                }}
                              >
                                {strings.modify_option}
                              </div>
                              <div
                                className={`hover:bg-red-100 text-red-600 px-2 py-2 rounded-md cursor-pointer ${
                                  !hasPermission(strings.role_delete) &&
                                  "hidden"
                                }`}
                                onClick={(e) => {
                                  if (role.id !== undefined)
                                   
                                  setMenuVisible(null);
                                  setDeleteRoleId(role.id!);
                                  setShowDeleteModal(true);
                                }}
                              >
                                {strings.delete_options}
                              </div>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center p-6 text-gray-400">
                      {isRoleLoading ? "Loading..." : strings.no_role}
                    </td>
                  </tr>
                )}
              </tbody>
            )}
          </table>
        </div>

        {/* Pagination */}
        <div className="h-[59px] w-full flex items-center justify-between  border-t">
          {isRoleLoading ? (
            <>
              <ContentLoader width={250} height={24}>
                <rect x="0" y="0" rx="12" ry="12" width="250" height="24" />
              </ContentLoader>
              <ContentLoader width={100} height={24}>
                <rect x="0" y="0" rx="12" ry="12" width="100" height="24" />
              </ContentLoader>
            </>
          ) : (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalCount={totalRoles}
              onPageChange={handlePageChange}
              pageComponent="visitor"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Role;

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
import { features } from './CreateRoleForm';


interface RoleData {
  id?: number;
  name: string;

  noOfUsers?: number;
  status?: String;
  
  description: string;
  features: Record<string, boolean>;
}

type RoleProps = {
  onToggleMenu?: () => void;
};

type FeatureItem = {
  id: string;
  label: string;
  children?: FeatureItem[];
};


const ITEMS_PER_PAGE = 10;

const Role = ({onToggleMenu}:RoleProps) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(
    {}
  );
  const [dropdownDirection, setDropdownDirection] = useState<"up" | "down">(
    "down"
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [userFullName, setUserFullName] = useState<string>("John Doe");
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

  useEffect(() => {
    const predefinedRoles: RoleData[] = [
      
            {
                "roleId": 1,
                "roleSlug": "organization-super-admin-doorway",
                "roleName": "Organization Super Admin",
                "roleDescription": null,
                "roleParentId": null,
                "parentRoleName": null,
                "parentRoleDescription": null,
                "isSystemRole": 1,
                "isAllowedToEdit": 0,
                "isOrganizationSuperAdmin": 1,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 8,
                                "featureName": "visitor.view",
                                "featureSlug": "visitor-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 10,
                                "featureName": "employee.view",
                                "featureSlug": "employee-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 1,
                "userAssociatedWithRoleInfo": [
                    {
                        "userId": 1,
                        "firstName": "Ritwik",
                        "lastName": "Sinha",
                        "emailId": "ritwik.sinh@synclovis.com"
                    }
                ]
            },
            {
                "roleId": 2,
                "roleSlug": "admin-doorway",
                "roleName": "Admin",
                "roleDescription": null,
                "roleParentId": 1,
                "parentRoleName": "Organization Super Admin",
                "parentRoleDescription": null,
                "isSystemRole": 0,
                "isAllowedToEdit": 1,
                "isOrganizationSuperAdmin": 0,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 8,
                                "featureName": "visitor.view",
                                "featureSlug": "visitor-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 2,
                "userAssociatedWithRoleInfo": [
                    {
                        "userId": 2,
                        "firstName": "Rishabh",
                        "lastName": "Mishra",
                        "emailId": "rishabh.mishra@synclovis.com"
                    },
                    {
                        "userId": 11,
                        "firstName": "Sujal",
                        "lastName": "Srivastava",
                        "emailId": "ritwik.sinha@synclovis.com"
                    }
                ]
            },
            {
                "roleId": 12,
                "roleSlug": "developer-doorway",
                "roleName": "Developer",
                "roleDescription": null,
                "roleParentId": 2,
                "parentRoleName": "Admin",
                "parentRoleDescription": null,
                "isSystemRole": 0,
                "isAllowedToEdit": 1,
                "isOrganizationSuperAdmin": 0,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 8,
                                "featureName": "visitor.view",
                                "featureSlug": "visitor-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 10,
                                "featureName": "employee.view",
                                "featureSlug": "employee-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 0,
                "userAssociatedWithRoleInfo": []
            },
            {
                "roleId": 20,
                "roleSlug": "tester-doorway",
                "roleName": "Tester",
                "roleDescription": null,
                "roleParentId": 12,
                "parentRoleName": "Developer",
                "parentRoleDescription": null,
                "isSystemRole": 0,
                "isAllowedToEdit": 1,
                "isOrganizationSuperAdmin": 0,
                "permissions": [
                    {
                        "masterFeatureGroupId": 11,
                        "groupName": "Visitor Management",
                        "featureGroupSlug": "visitor-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 1,
                        "features": [
                            {
                                "masterFeatureId": 7,
                                "featureName": "visitor.create",
                                "featureSlug": "visitor-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            }
                        ]
                    },
                    {
                        "masterFeatureGroupId": 12,
                        "groupName": "Employee Management",
                        "featureGroupSlug": "employee-management-doorway",
                        "groupDescription": null,
                        "groupOrder": 2,
                        "features": [
                            {
                                "masterFeatureId": 9,
                                "featureName": "employee.create",
                                "featureSlug": "employee-create-doorway",
                                "featureDescription": null,
                                "featureOrder": 1
                            },
                            {
                                "masterFeatureId": 10,
                                "featureName": "employee.view",
                                "featureSlug": "employee-view-doorway",
                                "featureDescription": null,
                                "featureOrder": 2
                            }
                        ]
                    }
                ],
                "numberOfUserAssociatedWithRole": 0,
                "userAssociatedWithRoleInfo": []
            }
    
    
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


  useEffect(() => {
    setHasPermissionForGet(false); // simulate permission check
  }, []);

  const handleCloseAddRole = () => {
  setIsAddRoleClosing(true);
  
  setTimeout(() => {
    setShowAddRole(false);
    setIsAddRoleClosing(false);
  }, 300);
};

  const handleSaveRole = (role: RoleData) => {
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

        // Add new role at the beginning with ID 1
        const updatedRoles = [{ ...role, id: 1 }, ...shiftedRoles];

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

  const handleSort = (key: string) => {
    const order = sortKey === key && sortOrder === "asc" ? "desc" : "asc";
    setSortKey(key);
    setSortOrder(order);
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
  
  
  setTimeout(() => {
    setSelectedRole(null);
    setIsAddRoleClosing(false);
  }, 300); // Match this to your animation duration
};

  const handleEditClick = () => {
    // Save the selected role as the role to edit, then show the add/edit form
    setRoleToEdit(selectedRole);
    setSelectedRole(null);
    setShowAddRole(true);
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
            className={flex items-center h-full flex-1 my-auto  ${
              !hasPermission("visitor.view") && "invisible"
            }}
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
            className={primary-btn w-[149px] h-[40px]  rounded-md flex items-center ml-4 }
            onClick={()=>setIsRoleHierarchy(true)}
          >
            

          <div className="font-medium ml-3 mr-2">
            {strings.role_btn}

            <span className="sm:inline hidden">
              {strings.heirarchy_btn}
            </span>
          </div>
          </button>
          </div>

         

          <div className="flex sm:w-[157px] w-[77px] h-[40px] my-auto mr-4 justify-end">
           
          <button
            className={primary-btn w-[149px] h-[40px]  rounded-md flex items-center ml-4 }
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

            <span className="sm:inline hidden">
              {strings.role_btn}
            </span>
          </div>

          
          </button>
          {showAddRole && (
            <AddRole
              onSave={handleSaveRole}
              onClose={() => {
                setShowAddRole(false);
                setRoleToEdit(null);
              }}
              roleToEdit={roleToEdit}
              isClosing={isAddRoleClosing} 
            />
          )}
          </div>
        </div>

         {isroleherrarchy && <RoleHeirarchy
         onClose={() => setIsRoleHierarchy(false)
          
         }
         
         />}

       {selectedRole && (
  <div
    className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 sm:pl-[272px] p-4"
    onClick={handleOutModal}
  >
    <div
      className={
        bg-white shadow-lg transition-all duration-300 transform overflow-y-auto
        
        fixed top-0 right-0 h-full  
  w-full max-w-[250px]     
        ${isAddRoleClosing ? styles.slidePanelExit : styles.slidePanelEnter}
        ${isClickedOutOfModal ? "scale-105" : "scale-100"}
        sm:mx-0 sm:max-w-[480px]    
  md:max-w-[550px]            
  lg:max-w-[600px]      
  xl:max-w-[900px]            
      }
    >
<div className="p-6 space-y-7 max-h-screen overflow-y-auto">
  {/* Header */}
  <div className="flex justify-between items-center ">
    <h3 className="text-[#5F717B] text-base sm:text-lg font-inter">
      {strings.edit_label}
    </h3>
    <button onClick={handleCloseModal} className="text-[#5F717B] mt-2 sm:mt-0">
      <img
        src="/closeIcon.svg"
        alt="close"
        className="w-5 sm:w-4 md:w-4 h-auto"
      />
    </button>
  </div>

  {/* Role Name */}
  <div className="text-lg sm:text-xl font-Inter text-[#212529] break-words w-full">
    {selectedRole.name}
  </div>

  {/* Role Info */}
  <div className="flex flex-col gap-4">
   

    <div className="flex flex-wrap items-start">
      <span className="text-[#7A8C96] text-sm sm:text-base min-w-[120px]">
        {strings.no_Of_user}
      </span>
      <strong className="text-sm sm:text-base text-[#212529] break-words">
        {selectedRole.noOfUsers}
      </strong>
    </div>
  </div>

  {/* Description */}
  <div className="w-full border-y border-gray-300 py-4">
    <p className="mb-2 text-[#5F717B] font-inter text-sm sm:text-base">
      {strings.description_label}
    </p>
    <p className="text-[#3E454C] font-semibold whitespace-pre-wrap break-words text-sm sm:text-base">
      {selectedRole.description}
    </p>
  </div>

  {/* Features */}
  <div className="w-full">
  <p className="mb-2 font-inter text-[#515F69] text-sm sm:text-base">
    {strings.features_permission}
  </p>

  <ul className="space-y-2">
    {features.map((feature: FeatureItem) => {
      const isSelected = selectedRole.features[feature.id];
      if (!isSelected) return null;

      return (
        <li
          key={feature.id}
          className="border-2 p-3 rounded-md"
        >
          {/* Parent row */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <img
                src="/Vector.svg"
                alt="Status Icon"
                className="w-4 sm:w-5 md:w-6 h-auto object-contain"
              />
              <span>{feature.label}</span>
            </div>

            {/* Dropdown toggle for children */}
           {
  <img
    src={expandedItems[feature.id] ? "dropUpArrowIcon.svg" : "dropDownArrowIcon.svg"}
    alt="toggle"
    className="cursor-pointer w-3 sm:w-3 md:w-3 h-auto"
    onClick={() =>
      setExpandedItems((prev) => ({
        ...prev,
        [feature.id]: !prev[feature.id],
      }))
    }
  />
}

          </div>

          {/* Children list (if expanded) */}
          {expandedItems[feature.id] && feature.children && (
            <ul className="mt-2 ml-6 space-y-1">
              {feature.children.map((child: { id: string; label: string }) =>
                selectedRole.features[child.id] ? (
                  <li
                    key={child.id}
                    className="flex items-center gap-2 text-sm sm:text-base"
                  >
                    <img
                      src="/Vector.svg"
                      alt="Status Icon"
                      className="w-3 sm:w-4 h-auto object-contain"
                    />
                    <span>{child.label}</span>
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
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-30">
            <div className="bg-white rounded-lg w-[480px] max-h-[600px] overflow-y-auto shadow-xl">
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
                <img src="/Delete Icon.svg" alt="" />
              </div>

              <p className="text-gray-600 px-2 mt-2 mb-6">
                Are you sure you want to delete this role?
              </p>
              <div className="flex justify-end space-x-4">
                <button
                  className="w-full px-4 py-2 bg-white border rounded hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeleteRoleId(null);
                  }}
                >
                  Cancel
                </button>
                <button
                  className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  onClick={() => {
                    if (deleteRoleId !== null) {
                      handleDeleteRole(deleteRoleId);
                      setDeleteRoleId(null);
                      setShowDeleteModal(false);
                    }
                  }}
                >
                  Delete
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
                { label: "Role Name", width: "250px",hasDropdownIcon: true },
                 { label: "", width: "300px" },
                
                { label: "No of Users", width: "390px", hasDropdownIcon: true },
                { label: "Description", responsive: true },
                { label: "", width: "52px" },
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
                      <td className="px-3 py-[0.73] w-[24px] h-[24px]  min-w-[100px] max-w-[180px]">
                        
                        {/* Set max width */}
                        <span
                          className="font-semibold text-[#373D42] px-3 py-[1%] truncate whitespace-nowrap overflow-hidden block"
                          title={role.name}
                        >
                          {role.name}
                        </span>
                      </td>
                      <td className="px-3 py-[0.73%]">
                        
                          
                       
                      </td>

                      {/* <td className="px-3 py-[0.73%]">{role.accessType.join(", ")}</td> */}
                      <td className="px-3 py-[0.73%]">
                        <button
                          className="text-black-500 hover:text-black font-semibold"
                          onClick={(e) => handleUserClick(e, role)}
                        >
                          {role.noOfUsers || 0}
                        </button>
                      </td>
                      <td className="px-3 py-[0.73%] max-w-[100px]">
                        <div className="relative group">
                          <div className="truncate overflow-hidden text-[#5F717B] text-sm">
                            {role.description}
                          </div>
                          <div
                            className={absolute z-2 invisible group-hover:visible bg-gray-50 text-[#373D42]  text-xs  py-2 px-2 whitespace-normal break-words left-0 max-h-[100px] overflow-y-auto border border-black rounded-none max-w-[250px] shadow-md
        ${styles.customScroll} ${
                              index > roles.length - 4
                                ? "bottom-full mb-1"
                                : "top-full mt-1 "
                            }}
                          >
                            {role.description}
                          </div>
                        </div>
                      </td>

                      <td
  onClick={(e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow < 140 && spaceAbove > spaceBelow) {
      setDropdownDirection("up");
    } else {
      setDropdownDirection("down");
    }

    setMenuVisible(menuVisible === index ? null : index);
  }}
  className="px-3 py-[0.73%] text-gray-400 relative"
>
  <div className="flex items-center pl-[10px] justify-center cursor-pointer h-8 overflow-hidden">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 20 20"
      className="h-6 w-6"
    >
      <circle cx="10" cy="3" r="1.5" />
      <circle cx="10" cy="10" r="1.5" />
      <circle cx="10" cy="17" r="1.5" />
    </svg>
  </div>


                        {menuVisible === index && (
                          
                          <div
                            className={absolute z-2  text-blue-600 bg-white border shadow rounded-md p-2 w-[174px]  ${
                              dropdownDirection === "up"
                                ? "bottom-10"
                                : "top-10"
                            } right-4}
                          >
                            <button
                              className="w-full text-left px-2 py-2 hover:bg-blue-100 rounded-md flex items-center text-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setMenuVisible(null);
                                handleEditFromMenu(role);
                              }}
                            >
                              Modify
                            </button>
                            <button
                              className="w-full text-left px-2 py-2 hover:bg-red-100   rounded-md  flex items-center text-sm text-red-600"
                              onClick={(e) => {
                                e.stopPropagation();
                                setMenuVisible(null);
                                setDeleteRoleId(role.id!);
                                setShowDeleteModal(true);
                              }}
                            >
                              Delete
                            </button>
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
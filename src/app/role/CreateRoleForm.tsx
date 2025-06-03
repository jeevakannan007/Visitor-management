import React, { Children, useEffect, useState } from "react";
import strings from "../stringFiles/dashboard/role.json";
import styles from "./scroll.module.css";
import toast from "react-hot-toast";
import { Select } from "react-day-picker";

interface RoleData {
  id?: number;
  name: string;
  parentRole?:string;
  description: string;
  features: Record<string, boolean>;
  noOfUsers?: number;
  status?: String;
}

interface CreateRoleFormProps {
  onSave: (roleData: RoleData) => void;
  onClose: () => void;
  initialData?: RoleData;
  roleToEdit?: RoleData | null;
  onOpenPropagationModal: (roleData: RoleData) => void;
  selectedFeatures: Record<string, boolean>;
  setSelectedFeatures: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
}

type Feature = {
  id: string;
  label: string;
  description?: string;
  featureIncludedplan?: boolean;
  children?: {
    id: string;
    label: string;
    description: string;
    featureIncludedplan: boolean;
  }[];
};

function getAllChildrenIds(feature: Feature): string[] {
  let ids: string[] = [];
  if (feature.children) {
    for (const child of feature.children) {
      ids.push(child.id);
      ids = ids.concat(getAllChildrenIds(child));
    }
  }
  return ids;
}

export const features: Feature[] = [
  {
    id: "dashboard",
    label: strings.feature_dashboard,
    description: "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnpermissionsxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.",
    children: [
      {
        id: "analysis",
        label: "Analysis",
        description: "hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhjjvvvvffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff.",
        featureIncludedplan: true,
      },
      {
        id: "reports",
        label: "Reports",
        description: "Access and generate reports.",
        featureIncludedplan: true,
      },
      {
        id: "user_mgmt",
        label: "User Management",
        description: "Manage dashboard users.",
        featureIncludedplan: true,
      },
      {
        id: "help",
        label: "Help",
        description: "Access dashboard help and support.",
        featureIncludedplan: false,
      },
    ],
  },
  {
    id: "visitors",
    label: strings.feature_visitors,
    description: "Manage all visitor-related settings and permissions.",
    children: [
      {
        id: "visitor_mgmt",
        label: "Visitor Management",
        description: "Manage visitor entries.",
        featureIncludedplan: true,
      },
      {
        id: "visitor_checkin",
        label: "Visitor Check-in",
        description: "Log visitor check-ins.",
        featureIncludedplan: true,
      },
      {
        id: "visitor_checkout",
        label: "Visitor Checkout",
        description: "Log visitor check-outs.",
        featureIncludedplan: true,
      },
      {
        id: "visitor_history",
        label: "Visitor History",
        description: "Review visitor logs.",
        featureIncludedplan: true,
      },
    ],
  },
  {
    id: "employee",
    label: strings.feature_employee,
    description: "Manage all employee-related settings and permissions.",
    children: [
      {
        id: "employee_mgmt",
        label: "Employee Management",
        description: "Manage employee records.",
        featureIncludedplan: true,
      },
      {
        id: "employee_id",
        label: "Employee ID",
        description: "View and edit employee IDs.",
        featureIncludedplan: true,
      },
      {
        id: "employee_feature",
        label: "Employee Feature",
        description: "Manage employee-specific features.",
        featureIncludedplan: false,
      },
      {
        id: "employee_access",
        label: "Employee Access",
        description: "Control employee access rights.",
        featureIncludedplan: false,
      },
    ],
  },
  {
    id: "roles",
    label: strings.feature_roles_permission,
    description: "Manage all role-related settings and permissions.",
    children: [
      {
        id: "role_mgmt",
        label: "Role Management",
        description: "Create and update roles.",
        featureIncludedplan: true,
      },
      {
        id: "role_id",
        label: "Role ID",
        description: "View role identifiers.",
        featureIncludedplan: true,
      },
      {
        id: "role_feature",
        label: "Role Feature",
        description: "Assign role-based features.",
        featureIncludedplan: false,
      },
      {
        id: "role_access",
        label: "Role Access",
        description: "Control role access.",
        featureIncludedplan: false,
      },
    ],
  },
  {
    id: "notification",
    label: strings.feature_notification,
    description: "Manage all notification-related settings and permissions.",
    children: [
      {
        id: "notification_mgmt",
        label: "Notification Management",
        description: "Manage notification types.",
        featureIncludedplan: true,
      },
      {
        id: "notification_id",
        label: "Notification ID",
        description: "Track notification identifiers.",
        featureIncludedplan: true,
      },
      {
        id: "notification_feature",
        label: "Notification Feature",
        description: "Enable notification features.",
        featureIncludedplan: false,
      },
      {
        id: "notification_access",
        label: "Notification Access",
        description: "Control who gets notified.",
        featureIncludedplan: false,
      },
    ],
  },
  {
    id: "settings",
    label: strings.feature_settings,
    description: "Configure application-wide settings and behaviors.",
    children: [
      {
        id: "settings_mgmt",
        label: "Settings Management",
        description: "Manage system settings.",
        featureIncludedplan: true,
      },
      {
        id: "settings_id",
        label: "Settings ID",
        description: "Edit setting identifiers.",
        featureIncludedplan: true,
      },
      {
        id: "settings_feature",
        label: "Settings Feature",
        description: "Configure setting modules.",
        featureIncludedplan: false,
      },
      {
        id: "settings_access",
        label: "Settings Access",
        description: "Manage access to settings.",
        featureIncludedplan: false,
      },
    ],
  },
];

const CreateRoleForm: React.FC<CreateRoleFormProps> = ({
  onOpenPropagationModal,
  onSave,
  onClose,
  roleToEdit,
  initialData,
  selectedFeatures,
  setSelectedFeatures,
}) => {
  const [name, setName] = useState("");
  const [isClosing, setIsClosing] = useState(false);

  const [description, setDescription] = useState("");

  const [openFeatures, setOpenFeatures] = useState<string[]>([]);

  const [isEditing, setIsEditing] = useState(false);
  const [isSubscription, setIsSubscription] = useState(true);
  const [isRoleHerirachyisrequired, setIsRoleHierarchyisRequired] =
    useState(true);
  const [isRoleOpen, setIsRoleOpen] = useState(false);

  // State to keep track of checked roles
  const [selectedRoles, setSelectedRoles] = useState({
    role1: false,
    role2: false,
    role3: false,
  });
  const [showRolePropagateModel, setShowRolePropagateModel] = useState(false);

  const [selectedRole, setSelectedRole] = useState("");
    const [selectedParentRole, setSelectedParentRole] = useState("");


  const handleSelect = (role: string) => {
    console.log("333333", role);
    
    setSelectedRole(role);
    setSelectedParentRole(role);
    setIsRoleOpen(false);
  };
  useEffect(() => {
    console.log("role",roleToEdit);
    console.log("role 1",initialData);
    if (roleToEdit) {
      setName(roleToEdit.name);
      setDescription(roleToEdit.description);
      setSelectedFeatures(roleToEdit.features);
      setSelectedRole(roleToEdit.parentRole ||"SuperAdmin");
      // Set any other fields accordingly
    } else {
      setName("");
      setDescription("");
      setSelectedFeatures({});
    }
  }, [roleToEdit, initialData]);

 
  // Toggle the checkbox state for a role
  const handlecheckbox = (role: keyof typeof selectedRoles) => {
    setSelectedRoles((prev) => ({
      ...prev,
      [role]: !prev[role],
    }));
  };

  // Add validation states
  const [errors, setErrors] = useState({
    name: "",
  });

  // Initialize form with data if editing

  const toggleFeatureDropdown = (id: string) => {
    setOpenFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    let isValid = true;
    const newErrors = { name: "" };

    if (!name.trim()) {
      newErrors.name = "Role name is required";
      toast.error(newErrors.name, { id: "error1" });
      isValid = false;
    }
    const roleData: RoleData = {
      ...(initialData?.id !== undefined ? { id: initialData.id } : {}),
      name,
      description,
      features: selectedFeatures,
      parentRole: selectedParentRole,
      ...(initialData?.noOfUsers !== undefined
        ? { noOfUsers: initialData.noOfUsers }
        : {}),
      ...(initialData?.status !== undefined
        ? { status: initialData.status }
        : {}),
    };

    if (isValid) {
      if (isRoleHerirachyisrequired && selectedRole) {
        setShowRolePropagateModel(true);
        onOpenPropagationModal(roleData);
        return;
      }

      console.log("role3", roleData);
      

      onSave(roleData);
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (e.target.value.trim() !== "") {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

  // Changed to use onClose instead of onSave
  const handleCancel = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose(); // call parent's onClose after animation
      setIsClosing(false); // reset for next open
    }, 300);
  };

  const renderFeature = (feature: Feature) => {
    const isOpen = openFeatures.includes(feature.id);

    const allChildrenSelected =
      feature.children?.length &&
      feature.children.every((child) => selectedFeatures[child.id]);

    const isParentSelected = allChildrenSelected;

   const handleParentToggle = () => {
  const newState = !selectedFeatures[feature.id];

  setSelectedFeatures((prev) => {
    const updated = { ...prev };

    if (newState) {
      // ✅ Select parent
      updated[feature.id] = true;

      // ✅ Select children
      feature.children?.forEach((child) => {
        if (child.featureIncludedplan) {
          updated[child.id] = true;
        }
      });
    } else {
      // ❌ Deselect parent
      delete updated[feature.id];

      // ❌ Deselect children
      feature.children?.forEach((child) => {
        delete updated[child.id];
      });
    }

    return updated;
  });
};


    const handleChildToggle = (childId: string) => {
      const newState = !selectedFeatures[childId];

      setSelectedFeatures((prev) => {
    const updated = { ...prev };

    if (newState) {
      // If toggling ON, add the key
      updated[childId] = true;
    } else {
      // If toggling OFF, remove the key
      delete updated[childId];
    }

    return updated;
  });
      
    };
    const areAllChildrenChecked = !isSubscription
      ? feature.children?.every((child: any) => selectedFeatures[child.id]) ??
        false
      : feature.children
          ?.filter((child: any) => child.featureIncludedplan === true)
          .every((child: any) => selectedFeatures[child.id]) ?? false;

    return (
      <div key={feature.id} className="border border-gray-200 rounded">
        {/* Parent Feature */}

        <div
          className={`flex items-center justify-between px-3 py-2 ${
            feature.children && feature.children.length > 0
              ? "cursor-pointer"
              : ""
          }`}
          onClick={() =>
            feature.children && feature.children.length > 0
              ? toggleFeatureDropdown(feature.id)
              : null
          }
        >
          <label
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="checkbox"
              checked={areAllChildrenChecked}
              onChange={handleParentToggle}
              className="w-4 h-4 text-white bg-white  checked:bg-blue-500 border border-gray-300 rounded appearance-none checked:appearance-auto cursor-pointer"
            />
            <span className="text-sm text-[#373D42]">{feature.label}</span>
          </label>

          {/* Toggle arrow */}
          {feature.children && feature.children.length > 0 && (
            <img
              src={isOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
              alt="Toggle"
              className="w-4 h-4"
            />
          )}
        </div>

        {/* Child Features */}
        {isOpen && feature.children && (
          <div className="pl-6 pr-3 pb-2">
            {feature.children.map((sub) => (
              <label
                key={sub.id}
                title={
                  sub.featureIncludedplan
                    ? "this feature is included your  subscribed plan "
                    : "this feature is not included in your subscribed plan"
                }
                className={`flex items-center justify-between gap-2 ${
                  sub.featureIncludedplan ? "cursor-pointer" : " "
                } border-b border-gray-100 border-opacity-9 py-1`}
              >
                <div className="flex items-center gap-2">
                  <input
                     type="checkbox"
  checked={sub.featureIncludedplan ? !!selectedFeatures[sub.id] : false}
  disabled={!sub.featureIncludedplan}
  onChange={(e) => {
    e.stopPropagation();
    handleChildToggle(sub.id);
  }}
                    className="w-4 h-4 text-white  bg-white checked:bg-blue-500 border border-gray-300 rounded appearance-none checked:appearance-auto cursor-pointer disabled:cursor-not-allowed"
                  />
                  <span
                    className={`text-sm  text-[#373D42] ${
                      sub.featureIncludedplan ? "" : "opacity-60 "
                    }  `}
                  >
                    {sub.label}
                  </span>
                </div>

                <div className="ml-auto">
                  {sub.featureIncludedplan ? (
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="12" cy="12" r="10" fill="#fff" />
                      <path
                        d="M8 13L11 16L16 8"
                        stroke="#16A34A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="7"
                        stroke="#16A34A"
                        strokeWidth="1"
                        fill="none"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="12" cy="12" r="10" fill="#fff" />
                      <path
                        d="M15 9L9 15M9 9L15 15"
                        stroke="#DC2626"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="7"
                        stroke="#DC2626"
                        strokeWidth="1"
                        fill="none"
                      />
                    </svg>
                  )}
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 ">
        <h2 className="text-[22px] font-semibold">
          {isEditing ? strings.edit_role_details : strings.create_role_details}
        </h2>
        <p className="text-gray-500 font-semibold">
          {strings.role_form_subTitle}
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="sm:col-span-2">
            <label className="block mb-1">
              {strings.name_label}
              <span className="text-red-500">*</span>
            </label>
            <input
              value={name}
              onChange={handleNameChange}
              placeholder={strings.create_name_field_place_holder}
              className={`border p-2 rounded w-full ${errors.name}`}
              onKeyDown={(e) => {
                if (e.key === " " && name === "") e.preventDefault();
              }}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block mb-1">{strings.description_label}</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={strings.description_placeholder}
              className="border rounded w-full h-24 p-2 resize-none focus:border-gray-700 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === " " && description === "") e.preventDefault();
              }}
            />
          </div>

          {isRoleHerirachyisrequired && (
            <div className="sm:col-span-2">
              <label htmlFor="">Parent Role</label>
              <div
                className=" w-full border rounded-md  px-4 py-2 cursor-pointer relative"
                onClick={() => setIsRoleOpen(!isRoleOpen)}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={
                      selectedRole ? "text-black-500" : "text-gray-400"
                    }
                  >
                    {selectedRole || "Select a parent role"}
                  </span>
                  <img
                    src={
                      isRoleOpen
                        ? "/dropUpArrowIcon.svg"
                        : "/dropDownArrowIcon.svg"
                    }
                    alt="Toggle"
                    className="w-4 h-4 ml-2"
                  />
                </div>

                {isRoleOpen && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 bg-white  border rounded-md  shadow-sm"
                  >
                    <label
                      className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-100"
                      onClick={() => handleSelect("SuperAdmin")}
                    >
                      SuperAdmin
                    </label>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="sm:col-span-2">
            <label className="block mb-1">
              {strings.assign_features_label}
            </label>
            <div
              className={`space-y-2 overflow-y-auto ${styles["hide-scrollbar"]}`}
            >
              {features.map(renderFeature)}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 sm:px-6 py-4 border-t flex justify-end gap-3">
        <button
          className="w-[80px] h-[36px] rounded-[8px] border border-[#03212e]"
          onClick={handleCancel}
        >
          {strings.cancel_button}
        </button>
        <button
          className=" text-white w-[80px] h-[36px] rounded-[8px]"
          style={{ backgroundColor: "#285D76" }}
          onClick={handleSubmit}
        >
          {strings.create_button}
        </button>
      </div>
    </div>
  );
};

export default CreateRoleForm;
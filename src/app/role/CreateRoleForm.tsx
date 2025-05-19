import React, { useEffect, useState } from "react";
import strings from "../stringFiles/dashboard/role.json";
import styles from "./scroll.module.css";

interface RoleData {
  id?: number;
  name: string;
  
  accessType: string[];
  description: string;
  features: Record<string, boolean>;
  noOfUsers?: number;
  status?: String;
}

interface CreateRoleFormProps {
  onSave: (roleData: RoleData) => void;
  onClose: () => void;  // Added onClose prop
  initialData?: RoleData;
}

type Feature = {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
};

const features: Feature[] = [
  {
    id: "dashboard",
    label: strings.feature_dashboard,
    children: [
      { id: "analysis", label: "Analysis" },
      { id: "reports", label: "Reports" },
      { id: "user_mgmt", label: "User Management" },
      
      { id: "help", label: "Help" },
    ],
  },
  { id: "visitors", label: strings.feature_visitors },
  { id: "employee", label: strings.feature_employee },
  { id: "roles", label: strings.feature_roles_permission },
  { id: "notification", label: strings.feature_notification },
  { id: "settings", label: strings.feature_settings },
];

const CreateRoleForm: React.FC<CreateRoleFormProps> = ({ onSave, onClose, initialData }) => {
  const [name, setName] = useState("");
  const [isClosing, setIsClosing] = useState(false);
  
  const [accessType, setAccessType] = useState({ web: false, mobile: false });
  const [description, setDescription] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>({});
  const [openFeature, setOpenFeature] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  
  // Add validation states
  const [errors, setErrors] = useState({
    name: "",
    accessType: ""
  });

  // Initialize form with data if editing
  useEffect(() => {
    if (initialData) {
      setIsEditing(true);
      setName(initialData.name || "");
     
      
      // Set access type checkboxes based on the accessType array
      const webAccess = initialData.accessType.includes(strings.web_access);
      const mobileAccess = initialData.accessType.includes(strings.mobile_access);
      setAccessType({ web: webAccess, mobile: mobileAccess,});
      
      setDescription(initialData.description || "");
      setSelectedFeatures(initialData.features || {});
      setErrors({ name: "", accessType: "" }); // Clear errors when editing
    } else {
      setIsEditing(false);
      // Reset form for new role
      setName("");
      
      setAccessType({ web: false, mobile: false });
      setDescription("");
      setSelectedFeatures({});
      setErrors({ name: "", accessType: "" }); // Clear errors for new form
    }
  }, [initialData]);

  const handleAccessChange = (type: "web" | "mobile") => {
    setAccessType(prev => ({ ...prev, [type]: !prev[type] }));
    setErrors(prev => ({...prev, accessType: ""})); // Clear access type error when changed
  };

  const toggleFeatureDropdown = (id: string) => {
    setOpenFeature(prev => (prev === id ? null : id));
  };

  const handleFeatureToggle = (id: string) => {
    const updated = { ...selectedFeatures, [id]: !selectedFeatures[id] };
  
    // Handle if this is a child: check if all siblings are now selected
    for (const feature of features) {
      if (feature.children?.some(child => child.id === id)) {
        const parentId = feature.id;
        const allSiblingsChecked = feature.children.every(
          (child) => child.id === id ? !selectedFeatures[child.id] : selectedFeatures[child.id]
        );
  
        updated[parentId] = allSiblingsChecked;
        break;
      }
    }
  
    // Handle if this is a parent: toggle all children
    const parentFeature = features.find((f) => f.id === id);
    if (parentFeature?.children) {
      parentFeature.children.forEach((child) => {
        updated[child.id] = !selectedFeatures[id];
      });
    }
  
    setSelectedFeatures(updated);
  };
  

  const handleSubmit = () => {
    // Validate the form fields
    let isValid = true;
    const newErrors = {
      name: "",
      accessType: ""
    };
    
    // Validate name field
    if (!name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    
    // Validate platform access
    if (!accessType.web && !accessType.mobile) {
      newErrors.accessType = "At least one platform access is required";
      isValid = false;
    }
    
    // If validation fails, update errors and stop
    if (!isValid) {
      setErrors(newErrors);
      return;
    }
    
    // If validation passes, continue with saving
    const selectedAccess: string[] = [];
    if (accessType.web) selectedAccess.push(strings.web_access);
    if (accessType.mobile) selectedAccess.push(strings.mobile_access);
  
    const roleData: RoleData = {
      ...(initialData?.id !== undefined ? { id: initialData.id } : {}),
      name,
      accessType: selectedAccess,
      description,
      features: selectedFeatures,
      ...(initialData?.noOfUsers !== undefined ? { noOfUsers: initialData.noOfUsers } : {}),
      ...(initialData?.status !== undefined ? { status: initialData.status } : {}),
    };
  
    onSave(roleData);
  };
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (e.target.value.trim()) {
      setErrors(prev => ({...prev, name: ""}));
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
    const isOpen = openFeature === feature.id;

    const allChildrenSelected =
    feature.children?.length &&
    feature.children.every((child) => selectedFeatures[child.id]);

  const handleParentToggle = () => {
    const newState = !selectedFeatures[feature.id] && !allChildrenSelected;

    // Toggle parent and all children
    const updated = { ...selectedFeatures, [feature.id]: newState };

    if (feature.children) {
      feature.children.forEach((child) => {
        updated[child.id] = newState;
      });
    }

    setSelectedFeatures(updated);
  };

  
    return (
      <div key={feature.id} className="border border-gray-200 rounded">
        {/* Parent Feature */}
        <div
          className="flex items-center justify-between px-3 py-2 cursor-pointer"
          onClick={() => toggleFeatureDropdown(feature.id)}
        >
          <label
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="checkbox"
              checked={!!selectedFeatures[feature.id]}
              onChange={(e) => {
                e.stopPropagation();
                handleFeatureToggle(feature.id);
              }}
              className="w-4 h-4 text-white bg-white checked:bg-blue-500 border border-gray-300 rounded appearance-none checked:appearance-auto cursor-pointer"
            />
            <span className="text-sm text-[#373D42]">{feature.label}</span>
          </label>
  
          {/* Toggle arrow */}
          <img
            src={isOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
            alt="Toggle"
            className="w-4 h-4"
          />
        </div>
  
        {/* Child Features */}
        {isOpen && feature.children && (
          <div className="pl-6 pr-3 pb-2">
            {feature.children.map((sub) => (
              <label key={sub.id} className="flex items-center gap-2 py-1">
                <input
                  type="checkbox"
                  checked={!!selectedFeatures[sub.id]}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleFeatureToggle(sub.id);
                  }}
                  className="w-4 h-4 text-white bg-white checked:bg-blue-500 border border-gray-300 rounded appearance-none checked:appearance-auto cursor-pointer"
                />
                <span className="text-sm text-[#373D42]">{sub.label}</span>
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
        <p className="text-gray-500 font-semibold">{strings.role_form_subTitle}</p>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {/* Name */}
          <div className="sm:col-span-2">
            <label className="block mb-1">
              {strings.name_label}
              <span className="text-red-500">*</span>
            </label>
            <input
              value={name}
              onChange={handleNameChange}
              placeholder={strings.create_name_field_place_holder}
              className={`border p-2 rounded w-full ${errors.name ? 'border-red-500' : ''}`}
              onKeyDown={(e) => {
                if (e.key === " " && name === "") e.preventDefault();
              }}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          

          {/* Access Type */}
        <div className="sm:col-span-2">
  <label className="block mb-1">
    {strings.access_label}
    <span className="text-red-500">*</span>
  </label>

  <div className="flex flex-col sm:flex-row gap-4">
    {/* Web Access */}
    <label className={`flex items-center gap-2 px-4 py-2 rounded w-full sm:w-1/2 border ${errors.accessType && !accessType.web ? 'border-red-500' : 'border-gray-300'}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={accessType.web}
          onChange={() => handleAccessChange("web")}
          className="sr-only"
        />
        <div className={`w-4 h-4 rounded flex items-center justify-center ${accessType.web ? 'bg-blue-500 border-blue-500' : 'bg-white border border-gray-300'}`}>
          {accessType.web && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <span className="ml-2">{strings.web_access}</span>
    </label>

    {/* Mobile Access */}
    <label className={`flex items-center gap-2 px-4 py-2 rounded w-full sm:w-1/2 border ${errors.accessType && !accessType.mobile ? 'border-red-500' : 'border-gray-300'}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={accessType.mobile}
          onChange={() => handleAccessChange("mobile")}
          className="sr-only"
        />
        <div className={`w-4 h-4 rounded flex items-center justify-center ${accessType.mobile ? 'bg-blue-500 border-blue-500' : 'bg-white border border-gray-300'}`}>
          {accessType.mobile && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <span className="ml-2">{strings.mobile_access}</span>
    </label>
  </div>

  {errors.accessType && (
    <p className="text-red-500 text-xs mt-1">{errors.accessType}</p>
  )}
</div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label className="block mb-1">
              {strings.description_label}
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={strings.description_placeholder}
              className="border rounded w-full h-24 p-2 resize-none"
              onKeyDown={(e) => {
                if (e.key === " " && description === "") e.preventDefault();
              }}
              
            />
          </div>

          {/* Features */}
          <div className="sm:col-span-2">
            <label className="block mb-1">
              {strings.assign_features_label}
            </label>
            <div className="space-y-2">{features.map(renderFeature)}</div>
            {/* <div className="space-y-2 mt-2">{features.map(renderFeature)}</div> */}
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
          style={{ backgroundColor: '#285D76' }}
          onClick={handleSubmit}
        >
          {strings.save_button}
        </button>
      </div>
    </div>
  );
};

export default CreateRoleForm;
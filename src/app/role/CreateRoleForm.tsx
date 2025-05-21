import React, { useEffect, useState } from "react";
import strings from "../stringFiles/dashboard/role.json";
import styles from "./scroll.module.css";
import toast from "react-hot-toast";


interface RoleData {
  id?: number;
  name: string;
  
 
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

export const features: Feature[] = [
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
  
  { id: "visitors", label: strings.feature_visitors,
    children:[
      { id: "visitor_mgmt", label: "visitor management" },
      { id: "visitor_checkin", label: "visitor checkin" },
      { id: "visitor_checkout", label:" visitor checkout" },
      { id: "visitor_history", label: "visitor history" },
    ]
   },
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
 const [openFeatures, setOpenFeatures] = useState<string[]>([]);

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



 const toggleFeatureDropdown = (id: string) => {
  setOpenFeatures(prev =>
    prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
  );
};


 const handleFeatureToggle = (id: string) => {
  const updated = { ...selectedFeatures, [id]: !selectedFeatures[id] };

  // Check if toggled item is a parent
  const parentFeature = features.find((f) => f.id === id);

  if (parentFeature?.children) {
    // Toggle all children to match parent
    parentFeature.children.forEach((child) => {
      updated[child.id] = !selectedFeatures[id];
    });
  } else {
    // It's a child, so find the parent
    for (const feature of features) {
      if (feature.children?.some((child) => child.id === id)) {
        const parentId = feature.id;
        const siblings = feature.children;

        if (updated[id]) {
          // Selecting a child → select the parent
          updated[parentId] = true;
        } else {
          // Unselecting a child → check if all children are now unselected
          const anySiblingSelected = siblings.some((child) => updated[child.id]);
          if (!anySiblingSelected) {
            updated[parentId] = false;
          }
        }
        break;
      }
    }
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
    newErrors.name = "Role name is required";  // Update error message
    toast.error(newErrors.name);  // Show toast error
    isValid = false;
  }
    
    
    // If validation fails, update errors and stop
    if (!isValid) {
      setErrors(newErrors);
      return;
    }
    
    
  
    const roleData: RoleData = {
      ...(initialData?.id !== undefined ? { id: initialData.id } : {}),
      name,
      
      description,
      features: selectedFeatures,
      ...(initialData?.noOfUsers !== undefined ? { noOfUsers: initialData.noOfUsers } : {}),
      ...(initialData?.status !== undefined ? { status: initialData.status } : {}),
    };
  
    onSave(roleData);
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
  className={`flex items-center justify-between px-3 py-2 ${
    feature.children && feature.children.length > 0 ? "cursor-pointer" : ""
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
  className={`border p-2 rounded w-full ${errors.name}`}
  onKeyDown={(e) => {
    if (e.key === " " && name === "") e.preventDefault();
  }}
/>

           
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
            <div className={`space-y-2 overflow-y-auto ${styles["hide-scrollbar"]}`}>{features.map(renderFeature)}</div>
         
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
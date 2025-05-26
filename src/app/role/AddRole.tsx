import React, { useEffect, useState } from "react";
import CreateRoleForm from "./CreateRoleForm";
import styles from "./scroll.module.css";
import { features } from "./CreateRoleForm";

interface RoleData {
  id?: number;
  name: string;
  parentRole?: string;

  description: string;
  features: Record<string, boolean>;
  noOfUsers?: number;
  status?: String;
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

interface AddRoleProps {
  onSave: (role: RoleData) => void;
  onClose: () => void;
  roleToEdit?: RoleData | null;
  isClosing?: boolean;
  expandedItems: Record<string, boolean>;
  setExpandedItems: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
  selectedRole?: any;
}

const AddRole = ({
  onSave,
  onClose,
  roleToEdit,
  expandedItems,
  setExpandedItems,
  selectedRole,
}: AddRoleProps) => {
  const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [showRolePropagateModel, setShowRolePropagateModel] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState<
    Record<string, boolean>
  >({});
  const [isDisabled, setIsDisabled] = useState(false);
  const [prevSelectedFeatures, setPrevSelectedFeatures] = useState<
    Record<string, boolean>
  >({});
  const [openFeatures, setOpenFeatures] = useState<string[]>([]);
  const [isSubscription, setIsSubscription] = useState(true);
  const [newRoleData, setNewRoleData] = useState<RoleData | null>(null);

  const [showCreateRoleModal, setShowCreateRoleModal] = useState(true);
  const [initialSelectedFeatures, setInitialSelectedFeatures] = useState<
    Record<string, boolean>
  >({});

  const [initialIsDisabled, setInitialIsDisabled] = useState(false);
  useEffect(() => {
    if (showRolePropagateModel) {
      setInitialSelectedFeatures(selectedFeatures);
      setInitialIsDisabled(isDisabled);
    }
  }, [showRolePropagateModel]);

  const openPropagationModal = (roleData: RoleData) => {
    setNewRoleData(roleData);
    setShowCreateRoleModal(false); // 🔴 close CreateRole modal
    setShowRolePropagateModel(true); // ✅ open Propagation modal
  };

  const handleSave = (roleData: RoleData) => {
    console.log("role2", roleData)
    setNewRoleData(roleData);
    onSave(roleData);
  }
  

  const handleCheckbox = (roleKey: string) => {
    setSelectedFeatures((prev) => ({
      ...prev,
      [roleKey]: !prev[roleKey],
    }));
  };

  const handleSubmit = () => {
    console.log();
    
    onClose();
  };

  const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.target === e.currentTarget) {
      setIsClickedOutOfModal(true);
      setTimeout(() => {
        setIsClickedOutOfModal(false);
      }, 300);
    }
  };
  const handleCancel = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300);
  };
  const toggleFeatureDropdown = (id: string) => {
    setOpenFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const renderFeature = (feature: Feature) => {
    const isOpen = openFeatures.includes(feature.id);

    const allChildrenSelected =
      feature.children?.length &&
      feature.children.every((child) => selectedFeatures[child.id]);

    const isParentSelected = allChildrenSelected;

    const handleParentToggle = () => {
      const isCurrentlyChecked = areAllChildrenChecked;
      const updated = { ...selectedFeatures };

      updated[feature.id] = !isCurrentlyChecked;

      if (feature.children) {
        feature.children.forEach((child) => {
          if (!isSubscription || child.featureIncludedplan) {
            updated[child.id] = !isCurrentlyChecked;
          }
        });
      }

      setSelectedFeatures(updated);

      if (!openFeatures.includes(feature.id)) {
        setOpenFeatures([...openFeatures, feature.id]);
      }
    };

    const handleChildToggle = (childId: string) => {
      const newState = !selectedFeatures[childId];
      setSelectedFeatures((prev) => ({
        ...prev,
        [childId]: newState,
      }));
    };
    const areAllChildrenChecked = !isSubscription
      ? feature.children?.every((child: any) => selectedFeatures[child.id]) ??
        false
      : feature.children
          ?.filter((child: any) => child.featureIncludedplan === true)
          .every((child: any) => selectedFeatures[child.id]) ?? false;

    return (
      <div
        key={feature.id}
        className={`border border-gray-200 rounded ${
          isDisabled ? "opacity-60" : ""
        }`}
      >
        <div
          className={`flex items-center justify-between px-3 py-2 ${
            feature.children && feature.children.length > 0
              ? "cursor-pointer"
              : ""
          }`}
          onClick={() => {
            if (feature.children && feature.children.length > 0) {
              toggleFeatureDropdown(feature.id);
            }
          }}
        >
          <label
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="checkbox"
              checked={areAllChildrenChecked}
              onChange={handleParentToggle}
              disabled={isDisabled}
              className="w-4 h-4 text-white bg-white checked:bg-blue-500 border border-gray-300 rounded appearance-none checked:appearance-auto cursor-pointer disabled:cursor-not-allowed"
            />

            <span className="text-sm text-[#373D42]">{feature.label}</span>
          </label>

          {feature.children && feature.children.length > 0 && (
            <img
              src={isOpen ? "/dropUpArrowIcon.svg" : "/dropDownArrowIcon.svg"}
              alt="Toggle"
              className="w-4 h-4"
            />
          )}
        </div>

        {isOpen && feature.children && (
          <div className="pl-6 pr-3 pb-2">
            {feature.children
              .filter((sub) => selectedFeatures[sub.id] && sub.featureIncludedplan)
              .map((sub) => (
                <label
                  key={sub.id}
                  className={`flex items-center gap-2 py-1 cursor-pointer ${
    selectedFeatures[sub.id] ? "" : "opacity-60 pointer-events-none"
  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedFeatures[sub.id] || false}
                      disabled={isDisabled || !sub.featureIncludedplan}
                      onChange={(e) => {
                        e.stopPropagation();
                        handleChildToggle(sub.id);
                      }}
                      className="w-4 h-4 text-white bg-white checked:bg-blue-500 border border-gray-300 rounded appearance-none checked:appearance-auto cursor-pointer disabled:cursor-not-allowed"
                    />
                    <span
                      className={`text-sm text-[#373D42] ${
                        selectedFeatures[sub.id] ? "" : "opacity-60"
                      }`}
                    >
                      {sub.label}
                    </span>
                  </div>
                </label>
              ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 sm:pl-[272px]"
      onClick={handleOutModal}
    >
      {showRolePropagateModel ? (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 sm:px-0"
          onClick={handleOutModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative bg-white p-4 sm:p-6 rounded-lg shadow-lg w-full max-w-md sm:max-w-lg transition-all duration-300 transform ${
              isClickedOutOfModal ? "scale-105" : "scale-100"
            }`}
          >
            <div className="flex flex-row sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h2 className="text-base sm:text-xl font-semibold">
                Following Permission Propogate
              </h2>
              <button
                onClick={() => {
                  if (!isDisabled) {
                    setPrevSelectedFeatures(selectedFeatures);
                    setSelectedFeatures({});
                  } else {
                    setSelectedFeatures(prevSelectedFeatures);
                  }

                  setIsDisabled((prev) => !prev);
                }}
                className="self-start sm:self-auto px-3 py-1 sm:px-4 sm:py-2 bg-gray-200 text-gray-600 text-xs sm:text-sm rounded-md border hover:bg-gray-300 transition-all"
                aria-label="Toggle"
              >
                {isDisabled ? "Enable" : "Disable"}
              </button>
            </div>

            <p className="text-sm sm:text-base mb-4">Select permission</p>

           <div
  className={`space-y-2 overflow-y-auto max-h-[60vh] pr-2 ${styles["hide-scrollbar"]} ${
    isDisabled ? "opacity-50 pointer-events-none" : ""
  }`}
>
  {features.some(
    (feature) =>
      (selectedFeatures[feature.id] && feature.featureIncludedplan) ||
      feature.children?.some(
        (child) =>
          selectedFeatures[child.id] && child.featureIncludedplan
      ) ||
      openFeatures.includes(feature.id)
  ) ? (
    features
      .filter((feature) => {
        const parentSelected =
          selectedFeatures[feature.id] && feature.featureIncludedplan;
        const childSelected = feature.children?.some(
          (child) =>
            selectedFeatures[child.id] && child.featureIncludedplan
        );
        const isOpen = openFeatures.includes(feature.id);

        return parentSelected || childSelected || isOpen;
      })
      .map(renderFeature)
  ) : (
    <p className="text-sm text-gray-400">No features selected.</p>
  )}
</div>


            <div className="flex justify-end mt-6 space-x-2">
              <button
                onClick={() => {
                  setNewRoleData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        features: selectedFeatures,
      };
    });
                  setShowRolePropagateModel(false);
                  setShowCreateRoleModal(true);
                }}
                className="px-4 py-2 bg-gray-200 rounded-[8px] hover:bg-gray-300 text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#285D76] rounded-[8px]  text-white  hover:bg-white-300 text-sm sm:text-base"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`
        bg-white shadow-lg transition-all duration-300 transform overflow-y-auto
        fixed top-0 right-0 h-full  
        w-full max-w-[250px]     
        ${isClosing ? styles.slidePanelExit : styles.slidePanelEnter}
        ${isClickedOutOfModal ? "scale-105" : "scale-100"}
        sm:mx-0 sm:max-w-[480px]    
        md:max-w-[550px]            
        lg:max-w-[600px]            
        xl:max-w-[700px]
      `}
        >
        {showCreateRoleModal &&  <CreateRoleForm
            roleToEdit={newRoleData || roleToEdit}
            onClose={handleCancel}
            onSave={handleSave}
            initialData={newRoleData || roleToEdit || undefined}
            onOpenPropagationModal={openPropagationModal}
            selectedFeatures={selectedFeatures}
            setSelectedFeatures={setSelectedFeatures}
          />}
        </div>
      )}
    </div>
  );
};

export default AddRole;

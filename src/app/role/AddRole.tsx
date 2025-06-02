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

type ChildFeature = {
  id: string;
  label: string;
  description: string;
  featureIncludedplan: boolean;
};

type Feature = {
  id: string;
  label: string;
  description?: string;
  featureIncludedplan?: boolean;
  children?: ChildFeature[];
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

  const [everSelectedFeatures, setEverSelectedFeatures] = useState<
    Record<string, boolean>
  >({});

  const [propagationOpenFeatures, setPropagationOpenFeatures] = useState<
    string[]
  >([]);

  const [initialPropagationOpenFeatures, setInitialPropagationOpenFeatures] =
    useState<string[]>([]);

  useEffect(() => {
    if (showRolePropagateModel) {
      setInitialSelectedFeatures(selectedFeatures);
      setInitialIsDisabled(isDisabled);

      setEverSelectedFeatures((prevEver) => ({
        ...prevEver,
        ...Object.keys(selectedFeatures).reduce((acc, key) => {
          if (selectedFeatures[key]) {
            acc[key] = true;
          }
          return acc;
        }, {} as Record<string, boolean>),
      }));

      const initialDropdownState: string[] = [];

      setPropagationOpenFeatures(initialDropdownState);
      setInitialPropagationOpenFeatures(initialDropdownState);
    }
  }, [showRolePropagateModel]);

  const openPropagationModal = (roleData: RoleData) => {
    setNewRoleData(roleData);
    setShowCreateRoleModal(false);
    setShowRolePropagateModel(true);
  };

  const handleSave = (roleData: RoleData) => {
    console.log("role2", roleData);
    setNewRoleData(roleData);
    onSave(roleData);
  };

  const handleSubmit = () => {
    if (newRoleData) {
      const updatedRoleData = {
        ...newRoleData,
        features: selectedFeatures,
      };
      onSave(updatedRoleData);
    }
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

  const handlePropagationCancel = () => {
    console.log("Cancel::", selectedFeatures);
    setSelectedFeatures(initialSelectedFeatures);

    setIsDisabled(initialIsDisabled);

    setPropagationOpenFeatures([]);
    setShowRolePropagateModel(false);
    setShowCreateRoleModal(true);
  };
  console.log(handlePropagationCancel);
  

  const toggleFeatureDropdown = (id: string) => {
    setOpenFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const togglePropagationDropdown = (id: string) => {
    setPropagationOpenFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const areAllChildrenSelected = (parentFeature: Feature): boolean => {
    if (!parentFeature.children || parentFeature.children.length === 0)
      return false;

    const eligibleChildren = parentFeature.children.filter(
      (child) => !isSubscription || child.featureIncludedplan
    );

    return (
      eligibleChildren.length > 0 &&
      eligibleChildren.every((child) => selectedFeatures[child.id])
    );
  };

  const updateParentSelection = (updatedFeatures: Record<string, boolean>) => {
    const newFeatures = { ...updatedFeatures };

    features.forEach((parent) => {
      if (parent.children && parent.children.length > 0) {
        const eligibleChildren = parent.children.filter(
          (child) => !isSubscription || child.featureIncludedplan
        );

        const allChildrenSelected =
          eligibleChildren.length > 0 &&
          eligibleChildren.every((child) => newFeatures[child.id]);

        if (allChildrenSelected) {
          newFeatures[parent.id] = true;
          setEverSelectedFeatures((prev) => ({
            ...prev,
            [parent.id]: true,
          }));
        } else {
          newFeatures[parent.id] = false;
        }
      }
    });

    return newFeatures;
  };

  const getVisibleFeaturesHierarchy = () => {
    const hierarchy: {
      [parentId: string]: { parent: Feature; children: ChildFeature[] };
    } = {};

    features.forEach((parentFeature) => {
      let visibleChildren: ChildFeature[] = [];
      const isParentSelected = selectedFeatures[parentFeature.id];
      const wasParentEverSelected = everSelectedFeatures[parentFeature.id];

      if (parentFeature.children && Array.isArray(parentFeature.children)) {
        visibleChildren = parentFeature.children.filter(
          (child) =>
            (everSelectedFeatures[child.id] || selectedFeatures[child.id]) &&
            child.featureIncludedplan
        );
      }

      if (
        isParentSelected ||
        wasParentEverSelected ||
        visibleChildren.length > 0
      ) {
        hierarchy[parentFeature.id] = {
          parent: parentFeature,
          children: visibleChildren,
        };
      }
    });

    return hierarchy;
  };

  const handleChildToggle = (childId: string) => {
    if (isDisabled) return;

    console.log("Toggling child:", childId);
    const newState = !selectedFeatures[childId];

    let updatedFeatures = {
      ...selectedFeatures,
      [childId]: newState,
    };

    if (newState) {
      setEverSelectedFeatures((prev) => ({
        ...prev,
        [childId]: true,
      }));
    }

    // Update parent selection based on children (stricter logic)
    updatedFeatures = updateParentSelection(updatedFeatures);
    console.log("updatedFeatures::", updatedFeatures);

    setSelectedFeatures(updatedFeatures);
  };

  const handleParentToggle = (parentId: string) => {
    if (isDisabled) return; // Prevent toggling when disabled

    const parentFeature = features.find((f) => f.id === parentId);
    if (!parentFeature) return;

    const isCurrentlySelected = selectedFeatures[parentId];
    const newParentState = !isCurrentlySelected;

    let updatedFeatures = {
      ...selectedFeatures,
      [parentId]: newParentState,
    };

    // If parent has children, update them too
    if (parentFeature.children && Array.isArray(parentFeature.children)) {
      parentFeature.children.forEach((child) => {
        if (!isSubscription || child.featureIncludedplan) {
          updatedFeatures[child.id] = newParentState;

          // If selecting, add to ever selected
          if (newParentState) {
            setEverSelectedFeatures((prev) => ({
              ...prev,
              [child.id]: true,
            }));
          }
        }
      });
    }

    // Add parent to ever selected if selecting
    if (newParentState) {
      setEverSelectedFeatures((prev) => ({
        ...prev,
        [parentId]: true,
      }));
    }

    setSelectedFeatures(updatedFeatures);

    // Auto-open the dropdown when parent is selected and it has children
    if (
      newParentState &&
      parentFeature.children &&
      parentFeature.children.length > 0
    ) {
      if (!propagationOpenFeatures.includes(parentId)) {
        setPropagationOpenFeatures((prev) => [...prev, parentId]);
      }
    }
  };

  // FIXED: Disable shows unchecked state, Enable restores previous state
  const handleDisableToggle = () => {
    if (!isDisabled) {
      // Going from enabled to disabled
      console.log("Disabling - saving current state and clearing checkboxes");
      setPrevSelectedFeatures({ ...selectedFeatures }); // Save current state

      // Clear all checkboxes to show unchecked state when disabled
      const clearedFeatures: Record<string, boolean> = {};
      Object.keys(selectedFeatures).forEach((key) => {
        clearedFeatures[key] = false;
      });
      setSelectedFeatures(clearedFeatures);
    } else {
      // Going from disabled to enabled
      console.log("Enabling - restoring previous state");
      setSelectedFeatures({ ...prevSelectedFeatures }); // Restore saved state
    }
    setIsDisabled((prev) => !prev);
  };

  const renderPropagationFeature = (
    parentId: string,
    data: { parent: Feature; children: ChildFeature[] }
  ) => {
    const { parent, children } = data;
    console.log("parent::", parent, "children::", children);

    const isParentSelected = selectedFeatures[parent.id];
    const wasParentEverSelected = everSelectedFeatures[parent.id];
    console.log("isParentSelected", isParentSelected);

    const isOpen = propagationOpenFeatures.includes(parent.id);
    const hasChildren = children.length > 0;
    console.log("Children:", hasChildren);

    return (
      <div key={parentId} className="mb-4 border border-gray-200 rounded-lg">
        <div
          className={`bg-gray-50 px-4 py-3 ${
            hasChildren ? "border-b border-gray-200" : ""
          } ${hasChildren ? "cursor-pointer" : ""}`}
          onClick={() => hasChildren && togglePropagationDropdown(parent.id)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={isParentSelected || false}
                onChange={(e) => {
                  e.stopPropagation();
                  handleParentToggle(parent.id);
                }}
                disabled={isDisabled}
                className="w-4 h-4 text-blue-500 bg-white border border-gray-300 rounded cursor-pointer disabled:cursor-not-allowed"
              />
              <span
                className={`font-semibold text-gray-800 text-sm ${
                  isDisabled ? "opacity-60" : ""
                }`}
              >
                {parent.label}
              </span>
            </div>

            {hasChildren && (
              <button
                type="button"
                
                onClick={(e) => {
                  e.stopPropagation();
                  togglePropagationDropdown(parent.id);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                {isOpen ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708l6-6z"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                    />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Children Features */}
        {isOpen && children.length > 0 && (
          <div className="p-3">
            <div className="space-y-2">
              {children.map((child) => {
                const isChildSelected = selectedFeatures[child.id];
                return (
                  <div key={child.id} className="flex items-center gap-3 pl-4">
                    <input
                      type="checkbox"
                      checked={isChildSelected || false}
                      onChange={() => handleChildToggle(child.id)}
                      disabled={isDisabled} // Only checkbox disabled
                      className="w-4 h-4 text-blue-500 bg-white border border-gray-300 rounded cursor-pointer disabled:cursor-not-allowed"
                    />
                    <span
                      className={`text-sm text-gray-700 ${
                        isDisabled ? "opacity-60" : ""
                      }`}
                    >
                      {child.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };
  const visibleHierarchy = getVisibleFeaturesHierarchy();
  console.log(visibleHierarchy);

  const hasVisibleFeatures = Object.keys(visibleHierarchy).length > 0;
  console.log(hasVisibleFeatures);

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-20 sm:pl-[272px]"
      onClick={handleOutModal}
    >
      {showRolePropagateModel ? (
        <div
          className="fixed inset-0 bg-black/50  md:pl-[272px] flex items-center justify-center z-50 px-4 sm:px-0"
          onClick={handleOutModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative bg-white p-4  sm:p-6 rounded-lg shadow-lg w-full max-w-md sm:max-w-lg transition-all duration-300 transform ${
              isClickedOutOfModal ? "scale-105" : "scale-100"
            }`}
          >
            {/* Header */}
            <div className="flex flex-row sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h2 className="text-base sm:text-xl font-semibold">
                Following Permission Propagate
              </h2>
              <button
                onClick={handleDisableToggle}
                className="self-start sm:self-auto px-3 py-1 sm:px-4 sm:py-2 bg-gray-200 text-gray-600 text-xs sm:text-sm rounded-md border hover:bg-gray-300 transition-all"
                aria-label="Toggle"
              >
                {isDisabled ? "Enable" : "Disable"}
              </button>
            </div>

            <p className="text-sm sm:text-base mb-4">Selected permissions</p>

            {/* Features Display */}
            <div
              className={`space-y-3 overflow-y-auto max-h-[60vh] pr-2 ${
                styles["hide-scrollbar"]
              } ${isDisabled ? "opacity-50" : ""}`}
            >
              {hasVisibleFeatures ? (
                Object.entries(visibleHierarchy).map(([parentId, data]) =>
                  renderPropagationFeature(parentId, data)
                )
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-gray-400">No features selected.</p>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end mt-6 space-x-2">
              <button
                onClick={handlePropagationCancel}
                className="px-4 py-2 bg-gray-200 rounded-[8px] hover:bg-gray-300 text-sm sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#285D76] rounded-[8px] text-white hover:bg-[#1e4a5f] text-sm sm:text-base"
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
          {showCreateRoleModal && (
            <CreateRoleForm
              roleToEdit={newRoleData || roleToEdit}
              onClose={handleCancel}
              onSave={handleSave}
              initialData={newRoleData || roleToEdit || undefined}
              onOpenPropagationModal={openPropagationModal}
              selectedFeatures={selectedFeatures}
              setSelectedFeatures={setSelectedFeatures}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default AddRole;

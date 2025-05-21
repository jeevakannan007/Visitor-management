import React, { useCallback, useEffect, useState } from 'react';
import { Dialog } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import ReactFlow, {
    Node,
    Edge,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    Position,
} from 'reactflow';
import 'reactflow/dist/style.css';

interface Role {
     roleId: number;
    roleSlug: string;
    roleName: string;
    roleDescription: string | null;
    roleParentId: number | null;
    parentRoleName: string | null;
    parentRoleDescription: string | null;
    isSystemRole: number;
    isAllowedToEdit: number;
    isOrganizationSuperAdmin: number;
    permissions: PermissionGroup[];
    numberOfUserAssociatedWithRole: number;
    userAssociatedWithRoleInfo: UserInfo[];
}

interface PermissionGroup {
    masterFeatureGroupId: number;
    groupName: string;
    featureGroupSlug: string;
    groupDescription: string | null;
    groupOrder: number;
    features: Feature[];
}

interface Feature {
    masterFeatureId: number;
    featureName: string;
    featureSlug: string;
    featureDescription: string | null;
    featureOrder: number;
}
interface UserInfo {
    userId: number;
    firstName: string;
    lastName: string;
    emailId: string;
}

interface RoleHierarchyViewProps {
    isOpen: boolean;
    onClose: () => void;
    roles: Role[];
}

const RoleHierarchyView: React.FC<RoleHierarchyViewProps> = ({ isOpen, onClose, roles }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState(false);

    const handleOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        
  if (e.target === e.currentTarget) {
    setIsClickedOutOfModal(true);
    setTimeout(() => {
      setIsClickedOutOfModal(false);
      
    }, 300); 
  }
};;

    const createHierarchy = useCallback(() => {
        const newNodes: Node[] = [];
        const newEdges: Edge[] = [];
        const levelMap = new Map<number, number>();
        const nodeMap = new Map<number, Node>();

        // First pass: create level mapping
        roles.forEach((role) => {
            const level = role.roleParentId ? (levelMap.get(role.roleParentId) || 0) + 1 : 0;
            levelMap.set(role.roleId, level);
        });

        // Second pass: create nodes
        roles.forEach((role) => {
            const level = levelMap.get(role.roleId) || 0;
            const node: Node = {
                id: role.roleId.toString(),
                position: { x: level * 250, y: 0 },
                data: {
                    label: (
                        <div className="px-4 py-2 bg-white rounded-lg shadow-md border  border-gray-200 max-w-xs break-words">
                            <div className="font-medium text-gray-900">{role.roleName}</div>
                            {role.roleDescription && (
                                <div className="text-sm sm:text-base text-gray-500 mt-1">{role.roleDescription}</div>
                            )}
                            <div className={`mt-2 px-2 py-1 text-xs sm:text-sm font-medium rounded-full inline-block ${
                                role.isSystemRole ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                                {role.isSystemRole ? 'Active' : 'Inactive'}
                            </div>
                        </div>
                    )
                },
                type: 'default',
                sourcePosition: Position.Right,
                targetPosition: Position.Left,
                draggable: false,
                selectable: false,
            };
            newNodes.push(node);
            nodeMap.set(role.roleId, node);
        });

        // Third pass: create edges
        roles.forEach((role) => {
             if (role.roleParentId !== null && nodeMap.has(role.roleId) && nodeMap.has(role.roleParentId)) {
                newEdges.push({
                    id: `${role.roleParentId}-${role.roleId}`,
                    source: role.roleParentId.toString(),
                    target: role.roleId.toString(),
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#94a3b8' },
                });
            }
        });

        // Fourth pass: adjust vertical positions to avoid overlap
        const levelCounts = new Map<number, number>();
        roles.forEach((role) => {
            const level = levelMap.get(role.roleId) || 0;
            const count = levelCounts.get(level) || 0;
            levelCounts.set(level, count + 1);

            const node = nodeMap.get(role.roleId);
            if (node) {
                node.position.y = count * 150;
            }
        });

        setNodes(newNodes);
        setEdges(newEdges);
    }, [roles]);

    useEffect(() => {
        if (isOpen) {
            createHierarchy();
        }
    }, [isOpen, createHierarchy]);

    return (
        <Dialog open={isOpen} onClose={() => onClose()} className="relative z-50">
<div className="fixed inset-0 bg-black/30 z-40" aria-hidden="true"onClick={ handleOutModal}

/>

<div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
  <Dialog.Panel
     className={`
    w-full max-w-[90%] sm:max-w-[480px] md:max-w-[550px] lg:max-w-[600px] xl:max-w-[700px]
    bg-white rounded-lg shadow-lg
    lg transition-all duration-300 transform
    ${isClickedOutOfModal ? 'scale-105' : 'scale-100'}
    max-h-[95vh] overflow-y-auto p-4 sm:p-6
  `}
  >
    <div className="flex flex-row justify-between items-center gap-2">
  <Dialog.Title className="text-base sm:text-lg md:text-xl font-semibold">
    Role Hierarchy
  </Dialog.Title>
  <button
    onClick={onClose}
    className="text-gray-400 hover:text-gray-500"
  >
    <XMarkIcon className="h-6 w-6" />
  </button>
</div>

                    <div className="h-[500px] w-full">
                        <ReactFlow
                            nodes={nodes}
                            edges={edges}
                            onNodesChange={onNodesChange}
                            onEdgesChange={onEdgesChange}
                            fitView
                            nodesDraggable={false}
                            nodesConnectable={false}
                            elementsSelectable={false}
                        >
                            <Background color="#f1f5f9" />
                            <Controls />
                            <MiniMap />
                        </ReactFlow>
                    </div>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
};

export default RoleHierarchyView;

import React, { useState } from 'react';

interface CommonModalComponentProps {
    children: (isClickedOutOfModal: boolean) => React.ReactNode;
}

function CommonModalComponent({ children }: CommonModalComponentProps) {
    const [isClickedOutOfModal, setIsClickedOutOfModal] = useState<boolean>(false);

    const handleProfileOutModal = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            e.stopPropagation();
            setIsClickedOutOfModal(true);
            setTimeout(() => {
                setIsClickedOutOfModal(false);
            }, 300);
        }
    };

    return (
        <div
            className="fixed inset-0 bg-[rgba(0,0,0,0.5)] flex justify-center items-center z-20 md:pl-[272px] box-border"
            onClick={handleProfileOutModal}
        >
            {children(isClickedOutOfModal)}
        </div>
    );
}

export default CommonModalComponent;

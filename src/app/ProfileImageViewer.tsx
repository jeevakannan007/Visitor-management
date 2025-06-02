import React from 'react';

interface ProfileImageViewerProps {
  onClose: () => void;
  profileSrc: string;
}

const ProfileImageViewer: React.FC<ProfileImageViewerProps> = ({ onClose, profileSrc }) => {
  return (
    <div
      className="fixed inset-0 bg-[rgba(0,0,0,0.5)] flex justify-center items-center z-20 md:pl-[272px] box-border"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div 
        className={`relative bg-white rounded-lg shadow-lg md:w-[400px] w-[300px] transition-all duration-300 overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute right-4 top-4 cursor-pointer bg-white p-1 rounded"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <img
            src="/closeIcon.svg"
            alt="Close icon"
            className="w-[14px] h-[14px]"
          />
        </div>
        <img 
          src={profileSrc} 
          className="w-full h-full object-cover"
          alt="Profile preview" 
        />
      </div>
    </div>
  );
};

export default ProfileImageViewer;
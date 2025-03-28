import React, { useState, useRef, useEffect } from "react";

const DropdownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, above: false });
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggleMenu = () => {
    if (isOpen) {
      setIsOpen(false);
    } else {
      const buttonRect = buttonRef.current?.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (buttonRect) {
        const menuHeight = 130; // approximate height of the menu
        const above = buttonRect.bottom + menuHeight > windowHeight;

        setPosition({
          top: above ? buttonRect.top - menuHeight - 10 : buttonRect.bottom + 5,
          left: buttonRect.left - 160,  // Slightly left of the three dots
          above,
        });
      }
      setIsOpen(true);
    }
  };

  // Close the menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node) && 
          buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative">
      {/* Three Dots Button */}
      <button ref={buttonRef} onClick={toggleMenu} className="p-2">
        ⋮
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className={`absolute w-[184px] bg-white shadow-lg rounded-lg border border-gray-300 z-50 transition-all`}
          style={{ top: `${position.top}px`, left: `${position.left}px` }}
        >
          <div className="p-2">
            <div className="hover:bg-blue-100 text-blue-600 font-medium px-4 py-2 cursor-pointer">
              Modify
            </div>
            <div className="hover:bg-gray-100 text-gray-800 px-4 py-2 cursor-pointer">
              Mark Checkout
            </div>
            <div className="hover:bg-red-100 text-red-600 px-4 py-2 cursor-pointer">
              Delete
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;

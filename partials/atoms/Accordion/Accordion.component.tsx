import React, { useState } from "react";

interface MenuItemProps {
  icon?: React.ReactNode;
  label: string;
  isExpanded?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

const MenuItem: React.FC<MenuItemProps> = ({
  icon,
  label,
  isExpanded = false,
  onClick,
  children,
}) => {
  return (
    <div className="w-full">
      <button
        onClick={onClick}
        className={`flex items-center w-full p-4 text-left transition-colors ${
          isExpanded
            ? "bg-purple-300 text-gray-800"
            : "bg-white hover:bg-gray-100 text-gray-700"
        }`}
      >
        {icon ? (
          <span className="mr-0">{icon}</span>
        ) : (
          <span className="mr-0">
            {/* Placeholder for icon */}
            <div className="w-5 h-5"></div>
          </span>
        )}
        <span className="flex-1">{label}</span>
        {children && (
          <svg
            className={`w-7 h-7 transition-transform ${isExpanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        )}
      </button>
      {children && isExpanded && <div className="bg-white">{children}</div>}
    </div>
  );
};

interface AccordionMenuProps {
  items: {
    id: string;
    icon?: React.ReactNode;
    label: string;
    children?: { id: string; icon?: React.ReactNode; label: string }[];
  }[];
}

const AccordionMenu: React.FC<AccordionMenuProps> = ({ items }) => {
  const [expandedId, setExpandedId] = useState<string | null>(
    items[0]?.id || null,
  );

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full max-w-md rounded-md overflow-hidden shadow-sm border border-gray-200">
      {items.map((item) => (
        <MenuItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          isExpanded={expandedId === item.id}
          onClick={() => handleToggle(item.id)}
        >
          {item.children && (
            <div className="border-t border-gray-100">
              {item.children.map((child) => (
                <MenuItem
                  key={child.id}
                  icon={child.icon}
                  label={child.label}
                />
              ))}
            </div>
          )}
        </MenuItem>
      ))}
    </div>
  );
};

export default AccordionMenu;

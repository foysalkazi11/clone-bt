import React from "react";

interface AdminMessageToggleProps {
  messageAsAdmin: boolean;
  setMessageAsAdmin: (value: boolean) => void;
}
//focus:ring-[var(--primary)] focus:ring-2 focus:ring-offset-0
const AdminMessageToggle: React.FC<AdminMessageToggleProps> = ({
  messageAsAdmin,
  setMessageAsAdmin,
}) => {
  return (
    <div className="flex items-center gap-3 px-4 py-2 border-t border-gray-200 bg-gray-50/50">
      <div className="flex items-center">
        <input
          type="checkbox"
          id="adminMessage"
          checked={messageAsAdmin}
          onChange={() => setMessageAsAdmin(!messageAsAdmin)}
          className="w-4 h-4 text-[var(--primary)] bg-white border-gray-300 rounded "
        />
        <label
          htmlFor="adminMessage"
          className="ml-2 text-sm font-medium text-gray-500 cursor-pointer hover:text-gray-900 transition-colors"
        >
          Send as admin message
        </label>
      </div>
      {messageAsAdmin && (
        <div className="flex items-center gap-1 px-2 py-1 bg-[var(--primary-light-10)] text-[var(--primary-dark-3)] text-xs font-medium rounded-full">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          Admin
        </div>
      )}
    </div>
  );
};

export default AdminMessageToggle;

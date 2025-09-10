import React, { useState } from "react";
import useInviteList from "./useInviteList";

// Example component showing how to use the useInviteList hook
const InviteListExample = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<any[]>([]);

  // Use the hook with default options
  const { users, loading, error, searchUsers, clearResults } = useInviteList(
    searchTerm,
    {
      debounceMs: 300,
      autoSearch: true,
      minSearchLength: 2,
    },
  );

  // Manual search example
  const handleManualSearch = () => {
    searchUsers({
      spaceId: "custom-space-id",
      searchTerm: "john doe",
      roomId: "custom-room-id",
    });
  };

  const handleUserSelect = (user: any) => {
    setSelectedUsers((prev) => [...prev, user]);
  };

  const handleRemoveUser = (userId: string) => {
    setSelectedUsers((prev) => prev.filter((user) => user._id !== userId));
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Invite Users</h2>

      {/* Search Input */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search users..."
        className="w-full p-2 border rounded mb-4"
      />

      {/* Manual Search Button */}
      <button
        onClick={handleManualSearch}
        className="px-4 py-2 bg-blue-500 text-white rounded mb-4"
      >
        Manual Search
      </button>

      {/* Clear Results Button */}
      <button
        onClick={clearResults}
        className="px-4 py-2 bg-gray-500 text-white rounded mb-4 ml-2"
      >
        Clear Results
      </button>

      {/* Loading State */}
      {loading && <div className="text-gray-500">Loading...</div>}

      {/* Error State */}
      {error && <div className="text-red-500">Error: {error.message}</div>}

      {/* Search Results */}
      <div className="mb-4">
        <h3 className="font-medium mb-2">Search Results:</h3>
        {users.map((user) => (
          <div
            key={user._id}
            className="p-2 border rounded mb-2 cursor-pointer hover:bg-gray-100"
            onClick={() => handleUserSelect(user)}
          >
            <div className="font-medium">
              {user.displayName || user.firstName}
            </div>
            <div className="text-sm text-gray-600">{user.email}</div>
          </div>
        ))}
      </div>

      {/* Selected Users */}
      <div>
        <h3 className="font-medium mb-2">Selected Users:</h3>
        {selectedUsers.map((user) => (
          <div
            key={user._id}
            className="p-2 bg-blue-100 rounded mb-2 flex justify-between items-center"
          >
            <div>
              <div className="font-medium">
                {user.displayName || user.firstName}
              </div>
              <div className="text-sm text-gray-600">{user.email}</div>
            </div>
            <button
              onClick={() => handleRemoveUser(user._id)}
              className="text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InviteListExample;

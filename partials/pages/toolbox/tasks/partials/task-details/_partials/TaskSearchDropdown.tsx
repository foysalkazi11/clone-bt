import React, { useState, useEffect, useRef } from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_ENTITIES } from "@graphql/tasks.graphql";
import { GetAllEntitiesQuery } from "@type/graphql";
import {
  faChevronDown,
  faSearch,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";

export type EntityType = GetAllEntitiesQuery["getAllEntities"][number];

interface TaskSearchDropdownProps {
  placeholder?: string;
  onTaskSelect: (entity: EntityType) => void;
  selectedTask?: EntityType | null;
  className?: string;
}

const TaskSearchDropdown: React.FC<TaskSearchDropdownProps> = ({
  placeholder = "Search tasks by ID or title...",
  onTaskSelect,
  selectedTask,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTasks, setFilteredTasks] = useState<EntityType[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Display value for the input
  const displayValue = selectedTask
    ? `${selectedTask.storyId} - ${selectedTask.title}`
    : searchTerm;

  // Fetch all entities
  const { data } = useQuery(GET_ALL_ENTITIES, {
    variables: {
      input: {
        limit: 10,
        searchText: searchTerm,
      },
    },
  });

  // Filter entities based on search term
  useEffect(() => {
    if (!data?.getAllEntities) {
      setFilteredTasks([]);
      return;
    }

    const entities = data.getAllEntities as EntityType[];

    if (!searchTerm.trim()) {
      setFilteredTasks(entities.slice(0, 10)); // Show first 10 entities when no search
      return;
    }

    const filtered = entities.filter((entity: EntityType) => {
      const searchLower = searchTerm.toLowerCase();
      const entityId = entity.storyId?.toLowerCase() || "";
      const title = entity.title?.toLowerCase() || "";

      return entityId.includes(searchLower) || title.includes(searchLower);
    });

    setFilteredTasks(filtered.slice(0, 10)); // Limit to 10 results
  }, [searchTerm, data]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTaskSelect = (entity: EntityType) => {
    onTaskSelect(entity);
    setSearchTerm("");
    setIsOpen(false);
  };

  const handleInputClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    // Clear selection if user starts typing
    if (selectedTask) {
      onTaskSelect(null as any);
    }
    if (!isOpen) setIsOpen(true);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
  };

  const handleClearSelection = () => {
    onTaskSelect(null as any);
    setSearchTerm("");
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div className="relative">
        <input
          type="text"
          value={displayValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleInputKeyDown}
          onClick={handleInputClick}
          placeholder={placeholder}
          className="w-full px-4 h-12 pr-8 border border-[var(--border)] rounded-md bg-white text-[var(--foreground)] placeholder-[var(--foreground-light)] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 group cursor-text"
        />

        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center">
          {selectedTask && (
            <button
              onClick={handleClearSelection}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-150 mr-1"
            >
              <Icon icon={faTimes} size={12} className="text-gray-400" />
            </button>
          )}
          <Icon
            icon={faChevronDown}
            size={12}
            className={`text-gray-400 transition-all duration-200 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-[var(--border)] rounded-md shadow-lg max-h-60 overflow-y-auto">
          {filteredTasks.length > 0 ? (
            <div className="py-1">
              {filteredTasks.map((entity: EntityType) => {
                const taskType = ISSUE_TYPES[entity.taskType as any];
                return (
                  <div
                    key={entity._id}
                    onClick={() => handleTaskSelect(entity)}
                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center space-x-3">
                      {taskType && (
                        <Icon
                          icon={taskType.icon}
                          color={taskType.color}
                          size={16}
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-[var(--foreground)]">
                            {entity.storyId}
                          </span>
                          <span className="text-sm text-[var(--foreground-light)] truncate">
                            {entity.title}
                          </span>
                        </div>
                        {entity.status && (
                          <div className="text-xs text-[var(--foreground-light)] mt-1">
                            Status: {entity.status}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-4 py-3 text-sm text-[var(--foreground-light)] text-center">
              {searchTerm ? "No tasks found" : "Type to search tasks..."}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskSearchDropdown;

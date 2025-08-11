"use client";
import {
  faPaperPlane,
  faTimes,
  faSearch,
} from "@fortawesome/pro-regular-svg-icons";
import React, { useState, useRef, useEffect } from "react";
import Modal from "@atomic/molecules/Modal/Modal.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { useParams } from "next/navigation";
import { useLazyQuery, useMutation } from "@apollo/client";
import { GET_SUPERVISORS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import { INVITE_SUPERVISOR } from "@graphql/user.graphql";
import {
  GetSupervisorsForSpaceInviteListQuery,
  InviteType,
  RoleType,
} from "@type/graphql";
import imagePaths from "configs/images";
import getUserName from "utils/string/userName";
import notification from "library/notification";
import { faCheckCircle } from "@fortawesome/pro-light-svg-icons";

interface InviteSupervisorProps {
  show: boolean;
  onClose: () => void;
  defaultSpace?: string;
  onSubmit?: (users: User[], message: string) => void;
}

const InviteSupervisor = (props: InviteSupervisorProps) => {
  const { show, onClose, defaultSpace, onSubmit } = props;

  const { tenant, space: spaceSlug, room } = useParams<Params>();
  const space = defaultSpace || spaceSlug;
  const isRoom = room !== "room";
  const inviteType = isRoom ? InviteType.Room : InviteType.Space;

  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [message, setMessage] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [getUsers, { data: userList }] = useLazyQuery(
    GET_SUPERVISORS_FOR_SPACE_INVITE_LIST,
  );
  const [inviteUsers, { loading: inviteLoading }] =
    useMutation(INVITE_SUPERVISOR);

  useEffect(() => {
    if (searchQuery && searchQuery.length > 2) {
      getUsers({
        variables: {
          input: {
            searchTerm: searchQuery,
            spaceId: space,
            roomId: isRoom ? room : "",
          },
        },
      });
    }
  }, [searchQuery, space, room, getUsers, isRoom]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const validateEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const handleUserSelect = (user: User) => {
    const isUserExist = selectedUsers.find(
      (selectedUser) => selectedUser._id === user._id,
    );

    if (!isUserExist) {
      setSelectedUsers((prev) => [...prev, user]);
    }

    setSearchQuery("");
    setShowDropdown(false);
  };

  const handleAddExternalEmail = () => {
    if (!searchQuery.trim()) return;

    if (!validateEmail(searchQuery)) {
      setIsValidEmail(false);
      return;
    }

    const isUserExist = selectedUsers.find(
      (selectedUser) => selectedUser.email === searchQuery,
    );

    if (isUserExist) {
      setIsValidEmail(false);
      return;
    }

    const emailParts = searchQuery.split("@");
    const displayName = emailParts[0];

    const externalUser: User = {
      _id: "",
      displayName: displayName,
      email: searchQuery,
      firstName: "",
      lastName: "",
      image: "",
      role: RoleType.Facilitator,
    };

    setSelectedUsers((prev) => [...prev, externalUser]);
    setSearchQuery("");
    setShowDropdown(false);
    setIsValidEmail(true);
  };

  const removeUser = (userId: string) => {
    setSelectedUsers((prev) => prev.filter((user) => user._id !== userId));
  };

  const handleInvite = async () => {
    if (selectedUsers.length === 0) {
      notification("error", "Please select at least one user to invite");
      return;
    }
    if (onSubmit) {
      onSubmit(selectedUsers, message);
      return;
    }

    try {
      const inviteUserPromises = selectedUsers.map((user) => {
        return inviteUsers({
          variables: {
            input: {
              inviteType,
              spaceId: space,
              tenantId: tenant,
              roomId: isRoom ? room : "",
              userId: user._id,
              email: user.email,
              message: message,
              role: RoleType.Facilitator,
            },
          },
        });
      });

      await Promise.all(inviteUserPromises);
      notification("success", "Invitation sent successfully");
    } catch (error) {
      notification("error", "Failed to invite users");
    } finally {
      setSelectedUsers([]);
      setMessage("");
      onClose();
    }
  };

  const filteredUsers =
    userList?.getSupervisorsForSpaceInviteList.filter(
      (user) => !selectedUsers.find((selected) => selected._id === user._id),
    ) || [];

  return (
    <Modal
      show={show}
      hideModal={onClose}
      overlay={true}
      //   isOpen={show}
      //   onClose={onClose}
      className="bg-white rounded-lg shadow-xl border border-gray-200"
      //   isBackdropCloseModal={true}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Icon
              icon={faPaperPlane}
              color="primary"
              className="text-primary"
            />
            Invite Supervisor
          </h2>
          <IconButton
            onClick={onClose}
            icon={faTimes}
            size={20}
            variant="secondary"
            className="text-gray-400 hover:text-gray-600"
          />
        </div>

        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          <div className="space-y-4">
            <div className="relative">
              <div className="relative">
                <Icon
                  icon={faSearch}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchQuery}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSearchQuery(value);
                    setShowDropdown(value.length > 2);
                    setIsValidEmail(true);
                  }}
                  onFocus={() => setShowDropdown(searchQuery.length > 2)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddExternalEmail();
                    }
                  }}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors ${
                    !isValidEmail
                      ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300"
                  }`}
                />
              </div>

              {!isValidEmail && searchQuery && (
                <div className="mt-1 text-sm text-red-500">
                  Please enter a valid email address
                </div>
              )}

              {showDropdown && (
                <div
                  ref={dropdownRef}
                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto"
                >
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => {
                      const isAlreadyIncluded = Boolean(user.isAlreadyIncluded);
                      return (
                        <div
                          key={user._id}
                          className={`flex items-center gap-3 p-3 border-b border-gray-100 last:border-b-0 ${
                            isAlreadyIncluded
                              ? "opacity-60 bg-gray-50 cursor-not-allowed"
                              : "hover:bg-secondary/10 cursor-pointer"
                          }`}
                          onClick={() => {
                            if (!isAlreadyIncluded) {
                              handleUserSelect(user);
                            }
                          }}
                          aria-disabled={isAlreadyIncluded}
                          role="button"
                        >
                          <Avatar
                            size={32}
                            src={imagePaths.profile(
                              tenant,
                              user._id,
                              "avatar",
                              true,
                            )}
                            className="flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="font-medium text-gray-900 truncate">
                              {getUserName(user)}
                            </div>
                            {user?.email && (
                              <div className="text-sm text-gray-500 truncate">
                                {user.email}
                              </div>
                            )}
                          </div>
                          {isAlreadyIncluded && (
                            <span className="ml-auto text-xs font-medium text-gray-500">
                              <Icon
                                icon={faCheckCircle}
                                color="success"
                                className="text-success"
                              />
                            </span>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      {searchQuery.length > 2 ? (
                        <div className="space-y-2">
                          <div>No users found</div>
                          {validateEmail(searchQuery) && (
                            <button
                              onClick={handleAddExternalEmail}
                              className="text-primary hover:text-primary/80 text-sm font-medium"
                            >
                              Add &quot;{searchQuery}&quot; as external user
                            </button>
                          )}
                        </div>
                      ) : (
                        "Start typing to search..."
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-medium text-gray-900">
              Selected Users
            </h3>
            <div className="border border-gray-200 rounded-lg min-h-32 max-h-48 overflow-y-auto">
              {selectedUsers.length > 0 ? (
                <div className="p-4 space-y-3">
                  {selectedUsers.map((user) => (
                    <div
                      key={user._id}
                      className="flex items-center justify-between p-3 bg-secondary/5 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar
                          size={32}
                          src={""}
                          // src={imagePaths.profile(
                          //   tenant,
                          //   user._id,
                          //   "avatar",
                          //   true,
                          // )}
                          className="flex-shrink-0"
                        />
                        <div>
                          <div className="font-medium text-gray-900">
                            {getUserName(user)}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user?.email}
                          </div>
                        </div>
                      </div>
                      <IconButton
                        onClick={() => removeUser(user._id)}
                        icon={faTimes}
                        size={16}
                        variant="secondary"
                        className="text-gray-400 hover:text-primary transition-colors"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-gray-500">
                  <Icon
                    icon={faSearch}
                    className="text-4xl mb-2 text-gray-300"
                  />
                  <p className="text-center">
                    No users selected. Search and select users to invite.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Textarea
              label="Invitation Message (Optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              //   placeholder="Add a personal message to your invitation..."
              className="w-full"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-secondary/10 transition-colors"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            onClick={handleInvite}
            disabled={selectedUsers.length === 0 || inviteLoading}
          >
            <Icon icon={faPaperPlane} className="text-sm" />
            Send <span className="hidden md:inline">Invitation</span> (
            {selectedUsers.length})
          </button>
        </div>
      </div>
    </Modal>
  );
};

export type User =
  GetSupervisorsForSpaceInviteListQuery["getSupervisorsForSpaceInviteList"][number];

export default InviteSupervisor;

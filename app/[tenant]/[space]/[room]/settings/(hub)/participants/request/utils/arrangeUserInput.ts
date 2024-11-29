import {
  FilterInviteInput,
  InviteStatusType,
  RoleType,
  JoinDateFilterObject,
} from "@type/graphql";

const arrangeUserInput = (allTags: TUserFilterCriteria[] = []) => {
  let userFilterInput: FilterInviteInput = {};
  allTags.forEach((tag) => {
    if (tag.filterCriteria === "Status") {
      if (userFilterInput?.status?.length) {
        userFilterInput.status.push(
          InviteStatusType[tag.value as keyof typeof InviteStatusType],
        );
      } else {
        userFilterInput.status = [
          InviteStatusType[tag.value as keyof typeof InviteStatusType],
        ];
      }
    }

    if (tag.filterCriteria === "Role") {
      if (userFilterInput?.inviteRole?.length) {
        userFilterInput.inviteRole.push(
          RoleType[tag.value as keyof typeof RoleType],
        );
      } else {
        userFilterInput.inviteRole = [
          RoleType[tag.value as keyof typeof RoleType],
        ];
      }
    }

    if (tag.filterCriteria === "Join Date") {
      userFilterInput.inviteSentDate = tag.value as JoinDateFilterObject;
    }

    if (tag.filterCriteria === "Search Text") {
      userFilterInput.searchText = tag.value as string;
    }
  });

  return userFilterInput;
};

export default arrangeUserInput;

import { AdminMessageFilter } from "@type/graphql";

function getFilter(tags: TUserFilterCriteria[]): AdminMessageFilter {
  const filter: AdminMessageFilter = {};
  tags.forEach((tag) => {
    // filter.status = [...filter.status, tag.value as InviteStatusType];
  });
  return filter;
}

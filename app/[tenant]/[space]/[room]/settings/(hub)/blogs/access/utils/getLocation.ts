import { InviteType, RequestsQuery } from "@type/graphql";
import routes from "routes";
import { TRequestList } from "..";

export default function getInheritance(
  data: TRequestList,
  params: Params,
): { source: string; link: string; breadcrumb: string } {
  return {
    source: "",
    link: "",
    breadcrumb: "",
  };
}

import { useParams, useRouter } from "next/navigation";
import routes from "routes";

interface NavigationParams {
  tenant?: string;
  spaceType?: string;
  space?: string;
  page?: string;
  extension?: string[];
  queryParams?: {
    [key: string]: string;
  };
}

const useNavigation = () => {
  const params = useParams<{ tenant: string; spaceType: string; space: string }>();

  return {
    /** URL params */
    ...params,
    /** To navigate to tenant level pages */
    toTenant: (page?: string) => `/${params.tenant}/${page ?? ""}`,
    /** To navigate to space level pages */
    toSpace: (url: NavigationParams) => {
      const tenant = url.tenant ?? params.tenant;
      const spaceType = url.spaceType?.toLowerCase() ?? params.spaceType;
      const space = url.space ?? params.space;
      const page = url.page ?? routes.library.participants;
      const extension = url.extension ? url.extension.join("/") : "";

      const queries = url.queryParams
        ? Object.keys(url.queryParams).map((key) => `${key}=${url.queryParams![key]}`)
        : [];
      const queryParams = queries.length ? `?${queries.join("&")}` : "";

      return `/${tenant}/${spaceType}/${space}/${page}/${extension}${queryParams}`;
    },
  };
};

export default useNavigation;

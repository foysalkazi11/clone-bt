import { useParams, useRouter, useSearchParams } from "next/navigation";
import routes from "routes";

type QueryParams = {
  [key: string]: string;
};
interface NavigationParams {
  tenant?: string;
  spaceType?: string;
  space?: string;
  page?: string;
  extension?: string[];
  queryParams?: QueryParams;
}

const useNavigation = () => {
  const params = useParams<{
    tenant: string;
    spaceType: string;
    space: string;
  }>();

  return {
    /** URL params */
    ...params,
    /** To navigate to tenant level pages */
    toTenant: (page?: string) => `/${params.tenant}/${page ?? ""}`,
    /** To navigate to space level pages */
    toSpace: (url: NavigationParams) => {
      const tenant = url.tenant ?? params.tenant;
      const space = url.space ?? params.space;
      const page = url.page ?? routes.library.participants;
      const extension = url.extension ? url.extension.join("/") : "";

      const searchParams = url.queryParams
        ? Object.entries(url.queryParams).map(
            ([key, value]) => `${key}=${value}`,
          )
        : [];

      return `/${tenant}/${space}/${page}/${extension}${searchParams.length ? `?${searchParams.join("&")}` : ""}`;
    },
  };
};

export default useNavigation;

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
  const searchParam = useSearchParams();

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

      // Object.entries(url.queryParams!).forEach(([key, value]) => {
      //   searchParam.append();
      // });
      const qParams: QueryParams = {};
      for (const [key, value] of searchParam.entries()) {
        qParams[key] = value;
      }

      const queries = Object.entries({ ...qParams, ...url.queryParams }).map(
        ([key, value]) => `${key}=${value}`,
      );

      const queryParams = queries.length ? `?${queries.join("&")}` : "";

      return `/${tenant}/${spaceType}/${space}/${page}/${extension}${queryParams}`;
    },
  };
};

export default useNavigation;

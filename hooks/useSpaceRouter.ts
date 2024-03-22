import { useParams, useRouter } from "next/navigation";
import routes from "routes";

const useNavigation = () => {
  const params = useParams<{ tenant: string; spaceType: string }>();

  return {
    /** URL params */
    ...params,
    /** To navigate to tenant level pages */
    toTenant: (page?: string) => `/${params.tenant}/${page ?? ""}`,
    /** To go to a specific space details home page */
    toSpace: (spaceSlug: string, page?: string) =>
      `/${params.tenant}/${params.spaceType}/${spaceSlug}/${page ?? routes.library.participants}`,
  };
};

export default useNavigation;

import { useEffect, useState } from "react";
import { addons } from "library/axios";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";
import cookie from "js-cookie";
interface IPages {
  id: string;
  icon: string;
  title: string;
  children: IPages[];
}
const usePages = () => {
  const { token } = useUser();
  const { slug: tenant } = useTenant();
  const [pages, setPages] = useState<IPages[]>([]);

  useEffect(() => {
    addons
      .get("notion/pages", {
        headers: {
          Authorization: token,
          Tenant: tenant,
          "x-notion-access-token": cookie.get("notion_token"),
        },
      })
      .then((res) => setPages(res.data.data));
  }, [tenant, token]);
  console.log(pages);
  return pages;
};

export default usePages;

import { useEffect, useState } from "react";
import { PAGE_DATA } from "data/page";
import axios from "library/axios";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";

const usePages = () => {
  const { token } = useUser();
  const { slug: tenant } = useTenant();
  const [pages, setPages] = useState(null);
  useEffect(() => {
    axios
      .get("notion/pages", {
        headers: {
          Authorization: token,
          Tenant: tenant,
          "x-notion-access-token": localStorage.getItem("notion_token"),
        },
      })
      .then((res) => setPages(res.data.data));
  }, [tenant, token]);
  console.log(pages);
  return PAGE_DATA;
};

export default usePages;

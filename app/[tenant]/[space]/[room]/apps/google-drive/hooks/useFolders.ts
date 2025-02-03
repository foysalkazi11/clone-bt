import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { addons } from "library/axios";

interface TreeNode {
  id: string;
  name: string;
  isLeaf?: boolean;
  icon?: TFontawesomeIcon;
}

const useFolders = (email: string) => {
  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const fetchChildren = async (nodeId: string): Promise<TreeNode[]> => {
    return await addons
      .get(`google-drive/folders/${nodeId}?queryType=folders`, {
        headers: {
          Authorization: token,
          Tenant: tenant,
          "x-service-account-id": email,
        },
      })
      .then((res) => {
        const folders = res.data.data.folder?.items;
        return folders.length === 0
          ? []
          : folders?.map((item: any) => ({
              id: item.id,
              name: item.name,
            }));
      });
  };

  return fetchChildren;
};

export default useFolders;

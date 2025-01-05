import { useUser } from "context/Auth.context";
import { addons } from "library/axios";
import React, { useCallback, useEffect, useState } from "react";

interface IUseAccount {
  slug: string;
  onCompleted?: (accounts: Account[]) => void;
}
const useAccounts = (props?: IUseAccount) => {
  const { slug, onCompleted } = props || {};
  const { token, tenant } = useUser();
  const [users, setUsers] = useState<Account[]>([]);

  useEffect(() => {
    if (!token) return;
    addons
      .get(`${slug}/accounts`, {
        headers: {
          Authorization: token,
          Tenant: tenant,
        },
      })
      .then((res) => {
        setUsers(res.data.data.accounts);
        onCompleted && onCompleted(res.data.data.accounts);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return [users, setUsers] as const;
};

export default useAccounts;

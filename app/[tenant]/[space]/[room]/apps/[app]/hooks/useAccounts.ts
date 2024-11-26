import { useUser } from "context/Auth.context";
import axios from "library/axios";
import React, { useCallback, useEffect, useState } from "react";

export interface Account {
  accountId: string;
  appName: string;
}
interface IUseAccount {
  slug: string;
  onCompleted?: (accounts: Account[]) => void;
}
const useAccounts = (props?: IUseAccount) => {
  const { slug, onCompleted } = props || {};
  const { token } = useUser();
  const [users, setUsers] = useState<Account[]>([]);

  useEffect(() => {
    if (!token) return;
    axios
      .get(`${slug}/accounts`, {
        headers: {
          Authorization: token,
        },
      })
      .then((res) => {
        setUsers(res.data.data.accounts);
        onCompleted && onCompleted(res.data.data.accounts);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return users;
};

export default useAccounts;

import { useUser } from "context/Auth.context";
import axios from "library/axios";
import React, { useCallback, useEffect, useState } from "react";

export interface Account {
  appId: string;
  workspaceName: string;
}
interface IUseAccount {
  onCompleted?: (accounts: Account[]) => void;
}
const useAccounts = (props?: IUseAccount) => {
  const { token } = useUser();
  const [users, setUsers] = useState<Account[]>([]);

  useEffect(() => {
    if (!token) return;
    axios
      .get("notion/accounts", {
        headers: {
          Authorization: token,
        },
      })
      .then((res) => {
        setUsers(res.data.data.accounts);
        props && props.onCompleted && props.onCompleted(res.data.data.accounts);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return users;
};

export default useAccounts;

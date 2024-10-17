import { useUser } from "context/Auth.context";
import axios from "library/axios";
import React, { useCallback, useEffect, useState } from "react";

export interface Account {
  email: string;
}
interface IUseAccount {
  onCompleted: (accounts: Account[]) => void;
}
const useAccounts = (props: IUseAccount) => {
  const { onCompleted } = props;

  const { token } = useUser();
  const [users, setUsers] = useState<Account[]>([]);

  useEffect(() => {
    if (!token) return;
    axios
      .get("drive/accounts", {
        headers: {
          Authorization: token,
        },
      })
      .then((res) => {
        setUsers(res.data.data.accounts);
        onCompleted(res.data.data.accounts);
      });
  }, [token]);

  return users;
};

export default useAccounts;

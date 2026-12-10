import { useEffect, useState } from "react";
import type { UserData } from "../types.ts";

const USERS_STORAGE_KEY = "carpon_market_users";

export function useUsers() {
  const [users, setUsers] = useState<UserData[]>(() => {
    try {
      const userDataFromStorage = localStorage.getItem(USERS_STORAGE_KEY);
      return userDataFromStorage
        ? (JSON.parse(userDataFromStorage) as UserData[])
        : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);
  const addUser = (userData: UserData) => {
    setUsers((prev) => {
      const newUser: UserData = {
        ...userData,
        userId: Date.now(),
      };
      const usersUpdated: UserData[] = [...prev, newUser];
      console.log(`user added, now all users:`, usersUpdated);
      return usersUpdated;
    });
  };
  const deleteUser = (userIdToDelete: number) => {
    setUsers((prev) => {
      return prev.filter((item) => item.userId !== userIdToDelete);
    });
  };
  return {
    users,
    addUser,
    deleteUser,
  };
}

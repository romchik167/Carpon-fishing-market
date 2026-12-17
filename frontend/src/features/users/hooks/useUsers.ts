import type { UserData } from "../types.ts";
import { useLocalStorage } from "../../../hooks/useLocalStorage.ts";

const USERS_STORAGE_KEY = "carpon_market_users";

export function useUsers() {
  const [users, setUsers] = useLocalStorage<UserData[]>(USERS_STORAGE_KEY, []);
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

export interface UserData {
  userId: number;
  userName: string;
  userEmail: string;
  userAge: number;
}
export interface UserFormProps {
  onAddUser: (userData: UserData) => void;
}

export interface UserItemProps {
  user: UserData;
  onDelete: (userIdToDelete: number) => void;
}

export interface UsersListProps {
  users: UserData[];
  onDelete: (userIdToDelete: number) => void;
}

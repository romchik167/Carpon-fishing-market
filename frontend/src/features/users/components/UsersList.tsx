import type { UsersListProps } from "../types";
import { UserItem } from "./UserItem";

export function UsersList({ onDelete, users }: UsersListProps) {
  if (users.length === 0) {
    return (
      <div className="alert alert-secondary w-100 mb-0">
        <span>Список користувачів наразі порожній</span>
      </div>
    );
  }
  return (
    <ul className="list-group d-flex ">
      {users.map((user) => {
        return <UserItem key={user.userId} user={user} onDelete={onDelete} />;
      })}
    </ul>
  );
}

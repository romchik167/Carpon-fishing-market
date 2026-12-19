import { useTranslation } from "react-i18next";
import type { UsersListProps } from "../types";
import { UserItem } from "./UserItem";

export function UsersList({ onDelete, users }: UsersListProps) {
  const { t } = useTranslation();
  if (users.length === 0) {
    return (
      <div className="alert alert-secondary w-100 mb-0">
        <span>{t("admin.usersEmpty")}</span>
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

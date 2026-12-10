import { Button } from "../../../components/ui/Button";
import type { UserItemProps } from "../types";

export function UserItem({
  user: { userId, userName, userEmail, userAge },
  onDelete,
}: UserItemProps) {
  return (
    <li
      className="list-group-item d-flex flex-column justify-content-center gap-3 w-100 text-break" 
      style={{ minHeight: "100px" }}
    >
      <h3>Користувач</h3>
      <span>Ідентифікатор: {userId}</span>
      <span>Ім'я: {userName}</span>
      <span>Електронна адреса: {userEmail}</span>
      <span>Вік: {userAge}</span>
      <Button
        onClick={() => onDelete(userId)}
        variant="danger"
        size="sm"
        className="align-self-start"
      >
        Видалити користувача
      </Button>
    </li>
  );
}

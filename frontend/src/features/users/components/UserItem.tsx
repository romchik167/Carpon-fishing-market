import { useTranslation } from "react-i18next";
import { Button } from "../../../components/ui/Button";
import type { UserItemProps } from "../types";

export function UserItem({
  user: { userId, userName, userEmail, userAge },
  onDelete,
}: UserItemProps) {
  const { t } = useTranslation();
  return (
    <li
      className="list-group-item d-flex flex-column justify-content-center gap-3 w-100 text-break"
      style={{ minHeight: "100px" }}
    >
      <h3>{t("admin.userCardTitle")}</h3>
      <span>{t("admin.userId")}: {userId}</span>
      <span>{t("auth.name")}: {userName}</span>
      <span>{t("auth.email")}: {userEmail}</span>
      <span>{t("auth.userAge")}: {userAge}</span>
      <Button
        onClick={() => onDelete(userId)}
        variant="danger"
        size="sm"
        className="align-self-start"
      >
        {t("admin.delete")}
      </Button>
    </li>
  );
}

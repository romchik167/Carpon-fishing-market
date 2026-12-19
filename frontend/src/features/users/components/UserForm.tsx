import { useForm } from "react-hook-form";
import type { UserData, UserFormProps } from "../types";
import { Button } from "../../../components/ui/Button";
import { useTranslation } from "react-i18next";
export function UserForm({ onAddUser }: UserFormProps) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserData>({
    defaultValues: {
      userId: 0,
      userName: "",
      userEmail: "",
      userAge: undefined,
    },
  });

  const handleFormSubmit = (userData: UserData) => {
    onAddUser(userData);
    reset();
  };
  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="p-4 border rounded bg-body-tertiary"
    >
      <div className="mb-3">
        <label className="form-label">{t("auth.name")}</label>
        <input
          type="text"
          placeholder={t("auth.namePlaceholder")}
          className={`form-control ${errors.userName ? "is-invalid" : ""}`}
          {...register("userName", {
            required: t("auth.nameRequired"),
            minLength: { value: 2, message: `${t("auth.minLength")}: 2` },
            maxLength: { value: 30, message: `${t("auth.maxLength")}: 30` },
            validate: (value) =>
              value.trim().length >= 2 || t("auth.nameOnlySpaces"),
          })}
        />
        {errors.userName && (
          <div className="invalid-feedback">{errors.userName.message}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">{t("auth.email")}</label>
        <input
          type="email"
          placeholder={t("auth.emailPlaceholder")}
          className={`form-control ${errors.userEmail ? "is-invalid" : ""}`}
          {...register("userEmail", {
            required: t("auth.emailRequired"),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: `${t("common.invalidEmail")} (user@gmail.com)`,
            },
          })}
        />
        {errors.userEmail && (
          <div className="invalid-feedback">{errors.userEmail.message}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">{t("auth.userAge")}</label>
        <input
          type="number"
          placeholder={t("auth.agePlaceholder")}
          className={`form-control ${errors.userAge ? "is-invalid" : ""}`}
          {...register("userAge", {
            valueAsNumber: true,
            required: t("auth.ageRequired"),
            min: { value: 14, message: t("auth.ageMin") },
            max: { value: 100, message: t("auth.ageMax") },
          })}
        />
        {errors.userAge && (
          <div className="invalid-feedback">{errors.userAge.message}</div>
        )}
      </div>
      <Button type="submit" variant="primary" className="w-100">
        {t("auth.addUser")}
      </Button>
    </form>
  );
}

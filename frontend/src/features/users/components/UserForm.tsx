import { useForm } from "react-hook-form";
import type { UserData, UserFormProps } from "../types";
import { Button } from "../../../components/ui/Button";
export function UserForm({ onAddUser }: UserFormProps) {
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
        <label className="form-label">Введіть ваше ім'я</label>
        <input
          type="text"
          placeholder="example"
          className={`form-control ${errors.userName ? "is-invalid" : ""}`}
          {...register("userName", {
            required: "Ім'я обов'язкове",
            minLength: { value: 2, message: "Мінімум 2 символи" },
            maxLength: { value: 30, message: "Максимум 30 символів" },
            validate: (value) =>
              value.trim().length >= 2 || "Не можна вводити лише пробіли",
          })}
        />
        {errors.userName && (
          <div className="invalid-feedback">{errors.userName.message}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">Введіть електронну адресу</label>
        <input
          type="email"
          placeholder="example@gmail.com"
          className={`form-control ${errors.userEmail ? "is-invalid" : ""}`}
          {...register("userEmail", {
            required: "Email обов'язковий",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Введіть коректний email (наприклад, user@gmail.com)",
            },
          })}
        />
        {errors.userEmail && (
          <div className="invalid-feedback">{errors.userEmail.message}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">Введіть ваш вік</label>
        <input
          type="number"
          placeholder="18"
          className={`form-control ${errors.userAge ? "is-invalid" : ""}`}
          {...register("userAge", {
            valueAsNumber: true,
            required: "Вкажіть вік",
            min: { value: 14, message: "Вік має бути не менше 14 років" },
            max: { value: 100, message: "Введіть реальний вік (до 100)" },
          })}
        />
        {errors.userAge && (
          <div className="invalid-feedback">{errors.userAge.message}</div>
        )}
      </div>
      <Button type="submit" variant="primary" className="w-100">
        Додати користувача
      </Button>
    </form>
  );
}

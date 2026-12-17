import { UserForm } from "../features/users/components/UserForm";
import { UsersList } from "../features/users/components/UsersList";
import { useUsers } from "../features/users/hooks/useUsers";

export function UsersPage() {
  const { users, addUser, deleteUser } = useUsers();
  return (
    <div className="row g-4 align-items-start">
      <div className="col-12 col-md-5 col-lg-4">
        <UserForm onAddUser={addUser} />
      </div>
      <div className="col-12 col-md-7 col-lg-8">
        <UsersList users={users} onDelete={deleteUser} />
      </div>
    </div>
  );
}

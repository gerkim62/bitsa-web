import { getUsers } from "../server/users/get-users";
import UsersTable from "../components/users";

const UsersTab = async ({
  page,
  limit = 10,
  searchParams,
}: {
  page: number;
  limit?: number;
  searchParams: Record<string, string | string[] | undefined>;
}) => {
  const q = typeof searchParams.q === "string" ? searchParams.q : undefined;

  const usersResponse = await getUsers({
    page,
    limit,
    q,
  });

  const users = usersResponse.data?.payload || [];
  const pagination = usersResponse.data?.pagination;

  return (
    <div className="max-w-7xl mx-auto">
      <UsersTable
        users={users}
        pagination={pagination || { page: 1, limit: 10, total: 0, totalPages: 0, hasNext: false, hasPrev: false }}
        searchParams={searchParams}
      />
    </div>
  );
};

export default UsersTab;
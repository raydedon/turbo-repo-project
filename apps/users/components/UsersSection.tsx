import Link from "next/link";
import { gql } from "@apollo/client/core";
import { apolloClient } from "../lib/apollo-client";
import type { User } from "../lib/types";

const GET_USERS = gql`
  query GetUsers {
    users {
      id
      name
      username
      email
      phone
      website
      address {
        city
      }
      company {
        name
      }
    }
  }
`;

interface QueryData {
  users: User[];
}

const PER_PAGE = 10;
const TH_CLASS =
  "px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted";
const TD_CLASS = "px-4 py-3.5 align-middle";

interface IUsersPageProps {
  page: number;
}

const UsersSection = async ({ page }: IUsersPageProps) => {
  let data: QueryData | undefined;
  let failed = false;

  try {
    const result = await apolloClient.query<QueryData>({
      query: GET_USERS,
      fetchPolicy: "no-cache",
    });
    data = result.data;
  } catch {
    failed = true;
  }

  if (failed) {
    return <p className="text-[0.9rem] text-muted">Failed to load users.</p>;
  }

  const allUsers = data?.users ?? [];
  const totalPages = Math.ceil(allUsers.length / PER_PAGE);
  const users = allUsers.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Users</h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-[0.9rem]">
          <thead>
            <tr className="border-b-2 border-border text-left">
              <th className={TH_CLASS}>Name</th>
              <th className={TH_CLASS}>Username</th>
              <th className={TH_CLASS}>Email</th>
              <th className={TH_CLASS}>Phone</th>
              <th className={TH_CLASS}>City</th>
              <th className={TH_CLASS}>Company</th>
              <th className={TH_CLASS}>Website</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="cursor-pointer border-b border-border"
              >
                <td className={TD_CLASS}>
                  <Link
                    href={`/${user.id}`}
                    className="font-semibold text-accent"
                  >
                    {user.name}
                  </Link>
                </td>
                <td className={`${TD_CLASS} text-muted`}>@{user.username}</td>
                <td className={TD_CLASS}>
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </td>
                <td className={`${TD_CLASS} whitespace-nowrap`}>
                  {user.phone}
                </td>
                <td className={TD_CLASS}>{user.address.city}</td>
                <td className={TD_CLASS}>{user.company.name}</td>
                <td className={TD_CLASS}>
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {user.website}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-[0.8rem] text-muted">
          {allUsers.length} users — click a name to view details
        </p>

        {totalPages > 1 && (
          <nav className="flex gap-2">
            {page > 1 && (
              <PageLink href={`/?page=${page - 1}`}>← Prev</PageLink>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <PageLink key={p} href={`/?page=${p}`} active={p === page}>
                {p}
              </PageLink>
            ))}
            {page < totalPages && (
              <PageLink href={`/?page=${page + 1}`}>Next →</PageLink>
            )}
          </nav>
        )}
      </div>
    </div>
  );
};

function PageLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-md border border-border px-3 py-[0.4rem] text-sm ${
        active ? "bg-accent font-semibold text-white" : "text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}

export default UsersSection;

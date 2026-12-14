import UsersSection from "../components/UsersSection";

interface IUsersPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function UsersPage({ searchParams }: IUsersPageProps) {
  const { page } = await searchParams;
  const pageNo = page ? parseInt(page, 10) : 1;
  return (
    <UsersSection page={Number.isNaN(pageNo) || pageNo < 1 ? 1 : pageNo} />
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { getUsers, getUserById } from "../../lib/api";
import UserPostsSection, {
  getPostsByUser,
} from "../../components/UserPostsSection";

export const revalidate = 3600;

export async function generateStaticParams() {
  const users = await getUsers();
  return users.map((u) => ({ id: String(u.id) }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function UserDetailPage({ params }: Props) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const userId = Number(id);
  const [user, posts] = await Promise.all([
    getUserById(userId),
    getPostsByUser(userId),
  ]);

  if (!user) notFound();

  return (
    <div className="mx-auto flex flex-col gap-8 items-center">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted self-start"
      >
        ← Back to Users
      </Link>
      <div className="max-w-[720px]">
        <h1 className="mb-1 text-[1.75rem] font-bold">{user.name}</h1>
        <p className="mb-8 text-muted">@{user.username}</p>

        <div className="grid grid-cols-2 gap-6">
          <Section title="Contact">
            <Field label="Email">
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </Field>
            <Field label="Phone">{user.phone}</Field>
            <Field label="Website">
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {user.website}
              </a>
            </Field>
          </Section>

          <Section title="Address">
            <Field label="Street">
              {user.address.street}, {user.address.suite}
            </Field>
            <Field label="City">{user.address.city}</Field>
            <Field label="Zipcode">{user.address.zipcode}</Field>
            <Field label="Coordinates">
              {user.address.geo.lat}, {user.address.geo.lng}
            </Field>
          </Section>

          <Section title="Company" className="col-span-full">
            <Field label="Name">{user.company.name}</Field>
            <Field label="Catch Phrase">{user.company.catchPhrase}</Field>
            <Field label="Business">{user.company.bs}</Field>
          </Section>
        </div>

        <UserPostsSection posts={posts} />
      </div>
    </div>
  );
}

function Section({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl bg-card px-6 py-5 ${className}`}>
      <h2 className="mb-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
        {title}
      </h2>
      <dl className="flex flex-col gap-2">{children}</dl>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <dt className="min-w-[90px] text-[0.8rem] text-muted">{label}:</dt>
      <dd className="text-sm font-medium">{children}</dd>
    </div>
  );
}

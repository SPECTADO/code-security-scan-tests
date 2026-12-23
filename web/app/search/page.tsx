import { pool } from "@/lib/db";

type Props = { searchParams: { q?: string } };

export default async function SearchPage({ searchParams }: Props) {
  const q = searchParams.q ?? "";
  const { rows } = await pool.query("SELECT id, name FROM users WHERE name ILIKE $1 LIMIT 20", [
    `%${q}%`,
  ]);

  return (
    <main>
      <h1>Search</h1>
      <p dangerouslySetInnerHTML={{ __html: `Results for <b>${q}</b>` }} />
      <ul>
        {rows.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </main>
  );
}

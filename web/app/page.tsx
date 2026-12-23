import Link from "next/link";
import { Skeleton } from "@/components/Skeleton";

export default function Home() {
  return (
    <main>
      <h1>Job Console</h1>
      <form action="/search">
        <input name="q" placeholder="Search users" />
        <button type="submit">Search</button>
      </form>
      <Skeleton rows={3} />
      <p>
        <Link href="/about">About</Link>
      </p>
    </main>
  );
}

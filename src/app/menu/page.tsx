import Link from "next/link";

export default function Page() {
  return (
    <main className="bg-blue-dark min-h-screen w-full text-blue-mid1 p-8">
      <div className="ml-[80%]">
        <h1>
          <Link href="/">x</Link>
        </h1>
        <ul className="space-y-2">
          <li>o mnie</li>
          <li>współpraca</li>
          <li>przepisy</li>
        </ul>
      </div>
    </main>
  );
}

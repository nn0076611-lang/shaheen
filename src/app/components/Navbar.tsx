import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">EduVibe</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Image src="/school.jpg" alt="School Logo" width={40} height={40} />
        <h1 className="text-xl font-bold">Dar-e-Arqam School</h1>
      </div>

      <div className="space-x-6">
        <Link href="/" className="hover:text-yellow-300">Home</Link>
        <Link href="/about" className="hover:text-yellow-300">About</Link>
        <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
      </div>
    </nav>
  );
}

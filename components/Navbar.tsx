import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-6 py-4">
      <ul className="flex gap-6 items-center">
        <li>
          <Link href="/" className="hover:text-gray-400 transition">
            Home
          </Link>
        </li>

        <li>
          <Link href="/about" className="hover:text-gray-400 transition">
            About
          </Link>
        </li>

        <li>
          <Link href="/communities" className="hover:text-gray-400 transition">
            Communities
          </Link>
        </li>

        <li>
          <Link href="/topics" className="hover:text-gray-400 transition">
            Topics
          </Link>
        </li>

        <li>
          <Link href="/developers" className="hover:text-gray-400 transition">
            Developers
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
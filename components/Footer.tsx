import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-black text-white p-4 text-center mt-auto">
      <p>&copy; 2023 My App. All rights reserved.</p>

      <Link
        href="/"
        className="inline-block mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
      >
        Go Home
      </Link>
    </footer>
  );
};

export default Footer;
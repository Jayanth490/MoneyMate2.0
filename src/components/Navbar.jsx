import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-black flex justify-between px-20 py-5 items-center">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-white cursor-pointer hover:text-green-400 transition duration-300"
      >
        MoneyMate
      </Link>

      {/* Navigation Links */}
      <div className="flex space-x-10 items-center text-xl text-white">
        <Link
          to="/"
          className="hover:text-green-400 transition duration-300 hover:scale-105"
        >
          Home
        </Link>

        <Link
          to="/login"
          className="hover:text-green-400 transition duration-300 hover:scale-105"
        >
          Signup/Login
        </Link>

        <Link
          to="/contact"
          className="hover:text-green-400 transition duration-300 hover:scale-105"
        >
          Contact
        </Link>

        <Link
          to="/demo"
          className="hover:text-green-400 transition duration-300 hover:scale-105"
        >
          Demo
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
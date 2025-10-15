const Footer = () => {
  return (
    <div className="flex flex-col">
      <div className="p-10 flex justify-around bg-gray-600 text-white">
        <div className="w-1/4">
          <p className="text-2xl mb-3 font-semibold text-blue-300">MoneyMate</p>
          <p className="text-l">
            MoneyMate helps you manage your finances effortlessly — track your
            expenses, set savings goals, monitor budgets, and gain insights into
            your spending patterns.
          </p>
        </div>
        <div>
          <p className="text-2xl mb-3 font-semibold text-blue-300">Useful Links</p>
          <p className="text-l hover:text-blue-400 cursor-pointer">Home</p>
          <p className="text-l hover:text-blue-400 cursor-pointer">About</p>
          <p className="text-l hover:text-blue-400 cursor-pointer">Profile</p>
          <p className="text-l hover:text-blue-400 cursor-pointer">Login / Signup</p>
        </div>
        <div>
          <p className="text-2xl mb-3 font-semibold text-blue-300">Contact</p>
          <p className="text-l">Janga Jayanth</p>
          <p className="text-l">jangajayanth1234@gmail.com</p>
          <p className="text-l">+91 8688584790</p>
          <p className="text-l">Visakhapatnam</p>
        </div>
      </div>
      <div className="text-center bg-gray-700 text-gray-300 py-3">
        &#169; {new Date().getFullYear()} MoneyMate — All rights reserved.
      </div>
    </div>
  );
};

export default Footer;

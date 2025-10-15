
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      {/* Title */}
      <h2 className="text-4xl font-bold mb-4 text-gray-800">Contact Us</h2>
      <p className="text-lg mb-8 text-gray-600 text-center max-w-md">
        Have a question or feedback? We'd love to hear from you!  
        You can also <a href="mailto:support@budgetbuddy.com" className="text-blue-600 hover:underline">email us</a>.
      </p>

      {/* Contact Form */}
      <form className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Message</label>
          <textarea
            placeholder="Write your message..."
            rows="4"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition duration-300"
        >
          Send Message
        </button>
      </form>

      {/* Back to Home */}
      <p className="mt-6 text-gray-600">
        Go back to{" "}
        <Link to="/" className="text-blue-600 hover:underline">
          Home
        </Link>
      </p>
    </div>
  );
};

export default Contact;

import finance from '../images/investi.svg'
import goals from '../images/goals.svg'
import security from '../images/security.svg'
import tips from '../images/tips.svg'
import tracking from '../images/tracking.svg'
import Navbar from './Navbar';
import Footer from './Footer'
import Tele from './tele'
import Form from './form'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      img: tracking,
      title: "Smart Expense Tracking",
      desc: "Effortlessly record and categorize your daily expenses. Visualize your spending habits and take control of your financial wellness."
    },
    {
      img: security,
      title: "Secure Data Protection",
      desc: "Your privacy matters. Enjoy encrypted data storage, secure login, and strict confidentiality for all your financial information."
    },
    {
      img: tips,
      title: "Personalized Financial Tips",
      desc: "Receive actionable tips based on your unique spending patterns. Unlock smarter ways to save and grow your money with expert advice."
    },
    {
      img: goals,
      title: "Custom Savings Goals",
      desc: "Set personalized savings targets—whether for travel, emergencies, or future investments. Monitor your progress and celebrate every milestone."
    },
  ];

  const handleGetStarted = () => {
    navigate('/signup'); // Navigate to signup page
  };

  const handleSeeDemo = () => {
    navigate('/demo'); 
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="text-black flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-orange-400 to-yellow-300 rounded-xl py-12 px-6 md:px-20 shadow-lg">
        <div className="flex flex-col items-center md:items-start w-full md:w-3/4 space-y-6 md:space-y-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold">Take Control of Your Financial Future</h1>
          <p className="text-lg md:text-xl text-gray-900">Track smarter. Save faster. Live better.</p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={handleGetStarted}
              className="px-6 py-3 bg-blue-500 text-white rounded-2xl hover:bg-white hover:text-blue-500 transition-all duration-300"
            >
              Get Started
            </button>
            <button
              onClick={handleSeeDemo}
              className="px-6 py-3 bg-white text-black rounded-2xl hover:bg-black hover:text-white transition-all duration-300"
            >
              See Demo
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/4 mt-8 md:mt-0">
          <img src={finance} className="w-full h-auto rounded-lg shadow-lg" alt="Finance Illustration" />
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-20 px-6 md:px-20">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img src={feature.img} className="mb-5 w-36 h-36" alt={feature.title} />
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-700">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="mt-20 px-6 md:px-20">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">Demo</h2>
        {/* Replace with your demo content */}
        <p className="text-center text-gray-700">Here’s a quick demo of how our app works!</p>
      </section>

      {/* Telegram Section */}
      <Tele />
      <section className="my-20 bg-gradient-to-r from-purple-500 to-pink-500 py-16 px-8 rounded-3xl text-center shadow-xl transform transition duration-500 hover:scale-105">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 drop-shadow-lg">
          Manage Your Savings on Telegram
        </h2>
        <p className="text-purple-100 text-lg md:text-xl mb-8">
          Chat with our MoneyMate bot and track your expenses instantly. Secure, simple, and always with you!
        </p>
        <a href="https://t.me/MoneyMateBot" target="_blank" rel="noopener noreferrer">
          <button className="px-10 py-4 bg-white text-purple-600 font-semibold rounded-full hover:bg-purple-100 hover:text-purple-700 shadow-lg transition-all duration-300 flex items-center justify-center space-x-3 mx-auto">
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" alt="Telegram Logo" className="w-6 h-6"/>
            <span>Open Telegram</span>
          </button>
        </a>
      </section>

      {/* Quote Section */}
      <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-2xl flex flex-col items-center text-center space-y-6 mb-20">
        <p className="text-lg font-semibold text-gray-800">
          “Do not save what is left after spending, but spend what is left after saving.”
        </p>
      </div>

      {/* Form Section */}
      <Form />

      <Footer />
    </>
  )
};

export default Home;

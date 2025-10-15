import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import image from '../images/signup.png';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone }),
      });

      const data = await response.json();
      if (response.ok) {
        alert('Signup successful!');
        navigate('/login'); // redirect to login page
      } else {
        alert(data.msg || 'Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  return (
    <div className="flex justify-around bg-gray-900 min-h-screen items-center">
      <div className="flex justify-center items-center w-1/2 ml-20">
        <form className="flex flex-col w-[500px] space-y-5" onSubmit={handleSubmit}>
          <legend className="text-center text-3xl p-4 font-bold">SIGNUP</legend>

          <input
            className="rounded-xl w-[70%] h-[35px] p-5 self-center bg-gray-600"
            placeholder="Full Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="rounded-xl w-[70%] h-[35px] p-5 self-center bg-gray-600"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="rounded-xl w-[70%] h-[35px] p-5 self-center bg-gray-600"
            placeholder="Phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            className="rounded-xl w-[70%] h-[35px] p-5 self-center bg-gray-600"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            className="rounded-xl w-[70%] h-[35px] p-5 self-center bg-gray-600"
            placeholder="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <p className='underline self-center hover:cursor-pointer'>
            <Link to="/login">Have an account? Login</Link>
          </p>

          <button
            className="mt-4 rounded-2xl font-bold w-[30%] h-[50px] self-center bg-violet-700"
            type="submit"
          >
            Signup
          </button>
        </form>
      </div>

      <div className="w-1/2 mr-20 flex justify-center items-center">
        <img src={image} alt="Signup" height={500} width={500} />
      </div>
    </div>
  );
};

export default Signup;

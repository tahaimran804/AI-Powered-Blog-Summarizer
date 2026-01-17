import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../Firebase/firebase';
import { signOut } from 'firebase/auth';

const Home = ({ user }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const LogoutYourSelf = () => {
    signOut(auth)
      .then(() => {
        navigate('/login');
      })
      .catch((err) => {
        setError(err);
      });
  };
  return (
    <>
      <div className="flex items-center justify-between gap-4 py-4 px-4 border-b border-gray-100 w-full">
        <h1 className="text-2xl capitalize font-semiblod">
          Wellcome, {user?.displayName || 'As Guest'}
        </h1>
        {user ? (
          <button
            onClick={LogoutYourSelf}
            className="px-6 py-2 rounded-md text-sm bg-blue-700 text-white"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 rounded-md text-sm bg-blue-700 text-white"
          >
            Login
          </button>
        )}
      </div>
      <section>
        <p className="text-sm text-red-600">{error}</p>
      </section>
    </>
  );
};
export default Home;

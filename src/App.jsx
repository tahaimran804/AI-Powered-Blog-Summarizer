import raect, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SingUp from './pages/SingUp';
import { auth } from './Firebase/firebase';
function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    auth.onAuthStateChanged((Curruser) => {
      setUser(Curruser);
    });
  }, []);
  return (
    <>
      <Routes>
        <Route path="/" element={<Home user={user} />} />
        <Route path="/register" element={<SingUp />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;

import React, { useContext } from 'react';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router';
import { UserContext } from '../context/UserContext';

export const UserDashboard = () => {
  const { setUser } = useContext(UserContext);
  const [cookies, setCookie , removeCookie] = useCookies(['token', 'rol']);
  const navigate = useNavigate();

  const handleLogout = () => {
    removeCookie('token', { path: '/' });
    removeCookie('rol', { path: '/' });
    setUser(null);
    navigate('/login');
  };

  return (
    <>
      <div>UserDashboard</div>
      <p>Has iniciado sesión como: USER</p>
      <button onClick={handleLogout} className="btn">
        Logout
      </button>
    </>
  );
};

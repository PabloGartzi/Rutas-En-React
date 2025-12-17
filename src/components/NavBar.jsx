import { Link } from 'react-router';
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useCookies } from 'react-cookie';

export const NavBar = () => {
  const { user } = useContext(UserContext);

  const [cookies] = useCookies(['rol', 'token']);
  const rol = cookies.rol;

  return (
    <nav>
      <ul className="nav">
        <li className="nav-link"><Link to="/">Home</Link></li>
        
        {!cookies.token && (
          <>
            <li className="nav-link"><Link to="/login">Login</Link></li>
            <li className="nav-link"><Link to="/register">Register</Link></li>
          </>
        )}

        {rol == 2 && (<li className="nav-link"><Link to="/admin/dashboard">Admin</Link></li>)}

        {rol == 1 && (<li className="nav-link"><Link to="/user/dashboard">User</Link></li>)}
      </ul>
    </nav>
  );
};

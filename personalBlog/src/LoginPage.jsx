import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) =>{
    e.preventDefault();
    if(password ==='admin1234'){
      localStorage.setItem('isAuth','true');
      navigate('/create');
    }else{
      alert('wrong password');
    }
  };

  return(
  <div className="login-container">
    <div className="login-card">
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input 
          className="login-input"
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e)=> setPassword(e.target.value)}
        />
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  </div>
  );
}

export default LoginPage;

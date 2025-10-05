import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';   // ✅ Import navigate
import bgImage from './images/bg-image.jpg';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate(); // ✅ hook for navigation

  const validateForm = () => {
    const newErrors = {};
    if (!username) {
      newErrors.username = "Username is required";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSuccess(true);

      // ✅ Redirect to home after 1 second
      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } else {
      setSuccess(false);
    }
  };

  const handleGoogleSignIn = () => {
    window.location.href = "https://accounts.google.com/signin"; 
  };

  // --- styles (same as yours) ---
  const containerStyle = {
    height: "100vh",
    width: "100%",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
  };

  const formStyle = {
    backgroundColor: "rgba(16, 16, 16, 0.6)",
    padding: "40px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    width: "300px",
  };

  const inputStyle = {
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
    border: "none",
  };

  const errorStyle = {
    color: "red",
    fontSize: "13px",
    marginBottom: "10px",
  };

  const successStyle = {
    color: "lightgreen",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "10px",
  };

  const buttonStyle = {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "#fff",
    cursor: "pointer",
    marginBottom: "10px",
  };

  const googleButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#DB4437",
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleLogin}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>

        {success && <div style={successStyle}>Login Successful! Redirecting...</div>}

        <input
          style={inputStyle}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        {errors.username && <div style={errorStyle}>{errors.username}</div>}

        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <div style={errorStyle}>{errors.password}</div>}

        <button style={buttonStyle} type="submit">Login</button>
        <button type="button" style={googleButtonStyle} onClick={handleGoogleSignIn}>
          Sign in with Google
        </button>
      </form>
    </div>
  );
}

export default Login;

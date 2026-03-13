import { useState } from "react";
import "./Login.css";
import { useAuth } from "../context/authContext";
import { useLocation, useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({ name: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  function handleUserInput(e) {
    setUser((prevUser) => {
      return { ...prevUser, [e.target.name]: e.target.value };
    });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const { name, password } = user;
    const result = login(name, password);
    if (result.ok) {
      const from = location.state?.from?.pathname ?? "/list";
      navigate(from, { replace: true });
    } else {
      setError("Error: " + result.error);
    }
    setIsLoading(false);
  };
  return (
    <div className="login-container">
      <h1 className="login-header">Welcome User</h1>
      <form onSubmit={handleSubmit} className="input-form">
        <div className="input-container">
          <label htmlFor="name">Enter your username</label>
          <input
            className="login-input"
            type="text"
            name="name"
            placeholder="Please enter your username here"
            onChange={(e) => handleUserInput(e)}
            value={user.name}
          />
        </div>
        <div className="input-container">
          <label htmlFor="password">Enter your password</label>
          <input
            className="login-input"
            type="password"
            name="password"
            placeholder="Please enter your password here"
            onChange={(e) => handleUserInput(e)}
            value={user.password}
          />
        </div>
        <button type="submit" className="login-button" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Submit"}
        </button>
        {!!error && <p className="error-message">{error}</p>}
      </form>
    </div>
  );
}

export default Login;

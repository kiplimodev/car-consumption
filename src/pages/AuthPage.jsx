import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser, signupUser, logoutUser } from "../slices/authSlice";
import { useSelector } from "react-redux";

export default function AuthPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    dispatch(loginUser({ email, password }));
  };

  const handleSignup = () => {
    dispatch(signupUser({ email, password }));
  };

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  if (user) {
    return (
      <div>
        <p>Logged in as {user.email}</p>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Auth</h1>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />

      <button onClick={handleLogin}>Login</button>
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}

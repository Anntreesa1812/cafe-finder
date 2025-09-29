// src/components/Login.jsx
import { useState } from "react";
import { auth, provider } from "../firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  // Email/Password Login or Signup
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin(true); // Notify parent that login succeeded
    } catch (err) {
      alert(err.message);
    }
  };

  // Google Sign-In
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      onLogin(true);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="login-page" style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "100px" }}>
      <h2>{isSignup ? "Sign Up" : "Login"}</h2>
      <form onSubmit={handleEmailLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{ padding: "8px", width: "250px", borderRadius: "6px", border: "1px solid #ccc" }} />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required style={{ padding: "8px", width: "250px", borderRadius: "6px", border: "1px solid #ccc" }} />
        <button type="submit" style={{ padding: "8px", borderRadius: "6px", border: "none", backgroundColor: "#2c7be5", color: "white", cursor: "pointer" }}>
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </form>

      <button onClick={handleGoogleLogin} style={{ marginTop: "15px", padding: "8px 12px", borderRadius: "6px", border: "none", backgroundColor: "#db4437", color: "white", cursor: "pointer" }}>
        Sign in with Google
      </button>

      <p onClick={()=>setIsSignup(!isSignup)} style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}>
        {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
      </p>
    </div>
  );
}

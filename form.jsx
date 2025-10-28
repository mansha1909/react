import React, { useState } from "react";

function App() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && (!name || !email || !password)) {
      setMessage("Please fill in all fields");
      return;
    }

    if (!isSignup && (!email || !password)) {
      setMessage("Please fill in all fields");
      return;
    }

    setMessage(isSignup ? "Signup successful!" : "Login successful!");
  };

  return (
    <div>
      <h1>{isSignup ? "Signup Form" : "Login Form"}</h1>

      <form onSubmit={handleSubmit}>
        {isSignup && (
          <div>
            <label>Name: </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">{isSignup ? "Signup" : "Login"}</button>
      </form>

      <p>
        {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
        <button onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "Login" : "Signup"}
        </button>
      </p>

      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
signup/login
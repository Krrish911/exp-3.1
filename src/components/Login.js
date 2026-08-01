import React, { useState } from "react";
import { generateToken } from "../utils/auth";

function Login({ onLogin }) {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const login = () => {

    if (username === "admin" && password === "1234") {

      generateToken(username);

      onLogin();

    } else {

      alert("Invalid Username or Password");

    }

  };

  return (

    <div style={{ textAlign: "center" }}>

      <h1>JWT Login</h1>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>Login</button>

    </div>

  );

}

export default Login;
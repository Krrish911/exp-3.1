import React from "react";

import { decodeToken, logout } from "../utils/auth";

function Dashboard({ onLogout }) {

  const user = decodeToken();

  return (

    <div style={{ textAlign: "center" }}>

      <h1>Dashboard</h1>

      <h3>Welcome {user.username}</h3>

      <p>Role : {user.role}</p>

      <p>Login Time : {user.time}</p>

      <button onClick={() => {

        logout();

        onLogout();

      }}>

        Logout

      </button>

    </div>

  );

}

export default Dashboard;
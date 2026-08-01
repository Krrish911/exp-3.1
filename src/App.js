import React, { useState } from "react";

import Login from "./components/Login";

import Dashboard from "./components/Dashboard";

import { getToken } from "./utils/auth";

function App() {

  const [loggedIn, setLoggedIn] = useState(getToken());

  return (

    <div>

      {

        loggedIn ?

        <Dashboard onLogout={() => setLoggedIn(false)} />

        :

        <Login onLogin={() => setLoggedIn(true)} />

      }

    </div>

  );

}

export default App;
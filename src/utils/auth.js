export const generateToken = (username) => {

  const payload = {
    username,
    role: "Student",
    time: new Date().toLocaleString()
  };

  const token = btoa(JSON.stringify(payload));

  localStorage.setItem("token", token);

  return token;
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const decodeToken = () => {

  const token = getToken();

  if (!token) return null;

  return JSON.parse(atob(token));
};
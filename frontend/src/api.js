// Things that I need in every file that uses axios

const configuredServer = process.env.REACT_APP_API_URL;
export const SERVER = configuredServer
  ? configuredServer.replace(/\/+$/, "")
  : process.env.NODE_ENV === "development"
    ? "http://localhost:4000"
    : "";
export const API = SERVER + "/api";

// The backend needs the token in the headers of every request.
// How to use it: axios.get(url, config())
export const config = () => {
  return {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  };
};

// remove the data of the user and go to the login page
export const cleanSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};

// I call this in every catch
export const handleError = (err) => {
  // 401 = the token is expired or wrong, so the user must login again
  if (err.response && err.response.status === 401) {
    cleanSession();
    return;
  }
  console.log(err);
};

// returns the error message that came from the backend
export const getMessage = (err) => {
  if (err.response && err.response.data.data) {
    return err.response.data.data.message;
  }
  return "Something went wrong, please try again";
};

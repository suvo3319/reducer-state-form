import { useState } from "react";

export const StateForm = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (userName === "suvo1234" && password === "password") {
            resolve();
          } else {
            reject();
          }
        }, 1000);
      });
      setIsLoggedIn(true);
    } catch (err) {
      setError("Incorrect username or password");
      setIsLoading(false);
      setUserName("");
      setPassword("");
    }
  };

  const handleLogout = (e) => {
    e.preventDefault();
    setIsLoggedIn(false);
    setIsLoading(false);
  };
  return (
    <div className="App">
      <div className="login-container">
        {isLoggedIn ? (
          <>
            <h2>Welcome {userName}!</h2>
            <button type="submit" onClick={handleLogout}>
              Log Out
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <p className="error">{error}</p>}
            <p>Please Login!</p>
            <input
              type="text"
              placeholder="User Name"
              value={userName}
              onChange={(e) => setUserName(e.currentTarget.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.currentTarget.value)}
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in" : "login"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

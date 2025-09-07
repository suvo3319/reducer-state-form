import { useReducer } from "react";
import { loginReducer } from "./loginReducer";

export const ReducerForm = () => {
  const initialState = {
    userName: "",
    password: "",
    error: "",
    isLoading: false,
    isLoggedIn: false,
  };

  const [state, dispatch] = useReducer(loginReducer, initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({ type: "login" });
    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (state.userName === "suvo1234" && state.password === "password") {
            resolve();
          } else {
            reject();
          }
        }, 1000);
      });
      dispatch({ type: "success" });
    } catch (err) {
      dispatch({ type: "error" });
    }
  };

  const handleLogout = (e) => {
    e.preventDefault();
    dispatch({ type: "logout" });
  };
  return (
    <div className="App">
      <div className="login-container">
        {state.isLoggedIn ? (
          <>
            <h2>Welcome {state.userName}!</h2>
            <button type="submit" onClick={handleLogout}>
              Log Out
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            {state.error && <p className="error">{state.error}</p>}
            <p>Please Login!</p>
            <input
              type="text"
              placeholder="User Name"
              value={state.userName}
              onChange={(e) =>
                dispatch({
                  type: "field",
                  fieldName: "userName",
                  payload: e.currentTarget.value,
                })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={state.password}
              onChange={(e) =>
                dispatch({
                  type: "field",
                  fieldName: "password",
                  payload: e.currentTarget.value,
                })
              }
            />
            <button type="submit" disabled={state.isLoading}>
              {state.isLoading ? "Logging in" : "login"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const loginReducer = (state, action) => {
  switch (action.type) {
    case "field":
      return {
        ...state,
        [action.fieldName]: action.payload,
      };
    case "login":
      return {
        ...state,
        error: "",
        isLoading: true,
      };
    case "success":
      return {
        ...state,
        isLoggedIn: true,
        isLoading: false,
      };
    case "error":
      return {
        ...state,
        error: "Invalid user name or password",
        isLoading: false,
        isLoggedIn: false,
        userName: "",
        password: "",
      };
    case "logout":
      return {
        ...state,
        isLoggedIn: false,
      };
    default:
      return state;
  }
};

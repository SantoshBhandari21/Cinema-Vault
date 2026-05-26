import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { UserDataProvider } from "./context/UserDataContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <UserDataProvider>
    <App />
  </UserDataProvider>,
);

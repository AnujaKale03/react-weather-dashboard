import ReactDOM from "react-dom/client";
import App from "./App";
import { WeatherProvider } from "./context/WeatherContext";
import { BrowserRouter } from "react-router-dom";
import "./styles/App.css";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>
    <WeatherProvider>
      <App />
    </WeatherProvider>
  </BrowserRouter>

);
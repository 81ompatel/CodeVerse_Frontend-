import AppRouter from "./router/AppRouter";
import "./index.css";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  axios.defaults.baseURL = "http://localhost:3000/"
  return (
  <>
  <AppRouter />;

     <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        toastStyle={{
          borderRadius: "12px",
          fontSize: "14px",
        }}
      />
      </>
)

}

export default App;

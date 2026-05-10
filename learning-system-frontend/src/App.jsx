import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import store from "./redux/store";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 800,
          success: {
            style: { background: "#52c41a", color: "#fff" },
          },
          error: {
            style: { background: "#ff4d4f", color: "#fff" },
          },
        }}
      />
    </Provider>
  );
}

export default App;
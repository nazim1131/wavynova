import { Toaster } from "react-hot-toast";
import AppRouter from "./routes/AppRouter";
import ErrorBoundary from "./components/common/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#131316",
            color: "#fafafa",
            border: "1px solid #27272a",
            borderRadius: "0.625rem",
            fontSize: "0.875rem",
          },
        }}
      />
      <AppRouter />
    </ErrorBoundary>
  );
}

export default App;

import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

// Performance optimization: Add error boundary and loading fallback
const LoadingFallback = () => (
  <div className="flex justify-center items-center h-screen bg-primary">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#915EFF]"></div>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Suspense fallback={<LoadingFallback />}>
      <App />
    </Suspense>
  </React.StrictMode>
);

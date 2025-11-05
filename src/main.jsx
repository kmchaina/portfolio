import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";

// Performance optimization: Add error boundary and loading fallback
const LoadingFallback = () => (
  <div className="flex justify-center items-center h-screen bg-primary" role="status" aria-label="Loading">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#915EFF]" aria-hidden="true"></div>
    <span className="sr-only">Loading application...</span>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Suspense fallback={<LoadingFallback />}>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1a1a2e',
            color: '#fff',
            border: '1px solid #00cea8',
          },
          success: {
            iconTheme: {
              primary: '#00cea8',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#f12711',
              secondary: '#fff',
            },
          },
        }}
      />
    </Suspense>
  </React.StrictMode>
);

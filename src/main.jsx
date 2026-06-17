import React from "react";
import ReactDOM from "react-dom/client";

import App, { AppWrapper } from "./App";
import "./index.css";
import "react-loading-skeleton/dist/skeleton.css";

import { Provider } from "react-redux";
import { store } from "./app/store";

import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <Provider store={store}>
    <Toaster
      position="top-right"
      reverseOrder={false}
    />
    <AppWrapper>
      <App />
      </AppWrapper>
      
    </Provider>
  </React.StrictMode>
);
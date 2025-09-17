import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "@/components/ui/provider";

import App from "./App";
//import "@radix-ui/themes/styles.css";
//import "./index.css";

const queryClient = new QueryClient();

// const theme = extendTheme({
//   colors: {
//     brand: {
//       50: "#f7f7f7",
//       500: "#000000", // Black primary
//       900: "#000000",
//     },
//   },
//   styles: {
//     global: {
//       body: {
//         bg: "white",
//         color: "black",
//       },
//     },
//   },
// });

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Provider>
          <App />
        </Provider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);

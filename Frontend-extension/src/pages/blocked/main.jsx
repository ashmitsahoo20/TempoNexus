import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Storeprovider from "@/app/provider";
import BlockedPage from "./BlockedPage";
import "../../index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Storeprovider>
      <BlockedPage />
    </Storeprovider>
  </StrictMode>,
);

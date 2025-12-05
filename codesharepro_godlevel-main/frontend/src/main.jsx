import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { FileProvider } from "./contexts/FileProvider.jsx";
import { UserProvider } from "./contexts/UserProvider.jsx";
import { MeetingProvider } from "./contexts/MeetingProvider.jsx";
import { SocketProvider } from "./contexts/SocketProvider.jsx";

createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId="519070209418-ht9hi5co8hf6o6no6o4lpu6q4c0g1n6r.apps.googleusercontent.com">
  
    <SocketProvider>
      <MeetingProvider>
        <UserProvider>
          <FileProvider>
            <App />
          </FileProvider>
        </UserProvider>
      </MeetingProvider>
    </SocketProvider>
  
  </GoogleOAuthProvider>
);

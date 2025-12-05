import {io} from "socket.io-client";
import { useContext, createContext,useMemo } from "react";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const socket = useMemo(() => io("http://localhost:3000"),[]); 
  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};

export const useSocket = () => {

 const socket=useContext(SocketContext);
 return socket;
}

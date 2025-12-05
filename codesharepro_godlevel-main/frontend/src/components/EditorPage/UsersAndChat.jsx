import React, { useState, useEffect, useRef } from "react";
import { FaUserPlus } from "react-icons/fa6";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import { PiPaperPlaneTiltFill } from "react-icons/pi";
import io from "socket.io-client";

const UsersAndChat = () => {
  const currentUser = sessionStorage.getItem("email");
  const currentRoomCode = sessionStorage.getItem("joincode");
  const storageKey = `chat-messages-${currentRoomCode}`;

  const [chatWith, setChatWith] = useState("Everyone");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(() => {
    const saved = sessionStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });
  const [roomUsers, setRoomUsers] = useState([]);

  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:3000");
    const socket = socketRef.current;

    socket.on("connect", () => {
      socket.emit("join-room", {
        email: currentUser,
        roomcode: currentRoomCode,
        isAdmin: false,
      });
    });

    socket.on("users", (data) => {
      const users = data[currentRoomCode];
      if (users) setRoomUsers(users);
    });

    socket.on("chat-message", (msg) => {
      setMessages((prev) => {
        const updated = [...prev, msg];
        sessionStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    });

    return () => socket.disconnect();
  }, [currentRoomCode, currentUser]);

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify(messages));
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = {
      sender: currentUser,
      text: input,
      to: chatWith,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    socketRef.current.emit("chat-message", { ...newMsg, roomcode: currentRoomCode });
    setMessages((prev) => {
      const updated = [...prev, newMsg];
      sessionStorage.setItem(storageKey, JSON.stringify(updated));
      return updated;
    });
    setInput("");
  };

  const filteredMessages = messages.filter(
    (msg) =>
      (msg.to === "Everyone" && chatWith === "Everyone") ||
      (msg.sender === chatWith && msg.to === currentUser) ||
      (msg.sender === currentUser && msg.to === chatWith)
  );

  return (
    <div className="flex flex-col items-center gap-4 w-1/4 m-4 p-4 shadow-sm shadow-gray-600 relative h-screen">
      {/* People */}
      <div className="w-full">
        <h1 className="font-semibold flex justify-between">
          People
          <MdClose size={22} />
        </h1>
        <button className="btn bg-[#3333cc] text-white w-full mt-2">
          Add People <FaUserPlus />
        </button>
        <div className="flex flex-col w-full overflow-y-auto max-h-[200px] mt-2">
          {roomUsers.map((email, idx) => (
            <UserListItem key={idx} email={email} currentUser={currentUser} />
          ))}
        </div>
      </div>

      {/* Chat */}
      <div className="absolute bottom-24 left-2 right-10 w-full">
      <div className="w-[350px]">
        <h1 className="font-bold">Meeting Chat</h1>
        <div className="border rounded-box p-4 overflow-y-auto bg-base-200 mt-1 h-[175px]">
          {filteredMessages.map((msg, idx) => (
            <div key={idx} className={`chat ${msg.sender === currentUser ? "chat-end" : "chat-start"}`}>
              <div className="chat-header text-xs">{msg.sender}</div>
              <div className="chat-bubble">{msg.text}</div>
              <div className="chat-footer opacity-50 text-xs">{msg.time}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-start gap-4 mt-2">
          <p className="font-semibold m-2">To:</p>
          <select
            value={chatWith}
            className="select focus:outline-none border-gray-300"
            onChange={(e) => setChatWith(e.target.value)}
          >
            <option value="Everyone">Everyone</option>
            {roomUsers.filter((email) => email !== currentUser).map((email, index) => (
              <option key={index} value={email}>
                {email}
              </option>
            ))}
          </select>
        </div>
        <div className="flex mt-2 gap-2">
          <input
            type="text"
            placeholder="Type here..."
            className="input w-full focus:outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button className="btn bg-white text-gray-500" onClick={handleSend}>
            <PiPaperPlaneTiltFill />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

const UserListItem = ({ email }) => {
  const [open, setOpen] = useState(false);

  return (
    <li className="list-none flex items-center justify-between w-full p-2 border-b">
      <div className="flex items-center space-x-2">
        <img className="size-10 rounded-box" src="/src/assets/image.png" alt={email} />
        <div>
          <div className="font-medium">{email}</div>
          <div className="text-xs uppercase font-semibold opacity-60">Active</div>  
        </div>
      </div>
      <div className="relative">
        <button className="btn p-2" onClick={() => setOpen((prev) => !prev)}>
          <BsThreeDotsVertical />
        </button>
        {open && (
          <ul className="absolute right-0 mt-2 w-32 bg-white border rounded-lg shadow-lg z-10">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Remove User</li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Share Screen</li>
          </ul>
        )}
      </div>
    </li>
  );
};

export default UsersAndChat;

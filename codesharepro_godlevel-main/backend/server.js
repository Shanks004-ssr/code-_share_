const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const http = require("http");

const app = express();
const server = http.createServer(app);

app.use(cors());

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

const files = ["one.js", "two.py", "three.cpp"];
let currentSelectedFile = "one.js"; // Optional default
const fileContents = {
  "one.js": "//This is one.js file",
  "two.py": "#This is two.py file",
  "three.cpp": "//This is three.cpp file",
};
let globalOutput = "";
const emailToSocketIdMap = new Map();
const socketIdToEmailMap = new Map();

const meetingdata=new Map();
  
const serializeMeetingData = () => {
  const result = {};
  for (const [roomcode, userMap] of meetingdata.entries()) {
    result[roomcode] = {};
    for (const [email, userInfo] of userMap.entries()) {
      result[roomcode][email] = userInfo;
    }
  }
  return result;
};


io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);
  // console.log('cur file backend : ',currentSelectedFile);

  // socket.on("request-init", () => {
  //   io.emit("init-files", {files,fileContents});
  //   io.emit("file-selected", {fileName: currentSelectedFile,files,fileContents });
  // });

  socket.on("join-room", (data) => {
    const { email, roomcode, isAdmin } = data;
    console.log(data)
    if (!meetingdata.has(roomcode)) {
      meetingdata.set(roomcode, new Map());
    }
    meetingdata.get(roomcode).set(email, {socketid:socket.id , isAdmin });

    socket.join(roomcode)

    io.to(roomcode).emit("join-room", { email, roomcode, isAdmin });

    const roomUsers = Array.from(meetingdata.get(roomcode).keys());
    io.to(roomcode).emit("users", { [roomcode]: roomUsers });
    
  });

  

  socket.on("chat-message", ({ roomcode, ...message }) => {
    socket.broadcast.to(roomcode).emit("chat-message", message);  
  });
  

  socket.on("request-init", () => {
    socket.emit("init-files", { files });
    socket.emit("file-selected", {
      fileName: currentSelectedFile,
      fileContents: fileContents[currentSelectedFile] || "",
    });
    io.emit("output-display", globalOutput);
  });

  socket.on("create-file", (data) => {
    const newFile = data.fileName;
    if (!files.includes(newFile)) {
      files.push(newFile);
      fileContents[newFile] = ""; // Initialize empty content
      currentSelectedFile = newFile;
      io.emit("file-created", files);
      io.emit("file-selected", {
        fileName: currentSelectedFile,
        fileContents: fileContents[currentSelectedFile],
      });
    }
  });

  socket.on("file-send", (data) => {
    socket.broadcast.emit("file-recieved", data);
  });


  socket.on("file-selected", (data) => {
    currentSelectedFile = data.fileName;
    const content = fileContents[data.fileName] || "";
    io.emit("file-selected", {
      fileName: data.fileName,
      fileContents: content,
    });
  });

  socket.on("code-send", (data) => {
    // console.log('code updated :',data);  //{updatedcode,filename}
    fileContents[data.curFile] = data.code;
    socket.broadcast.emit("code-recieved", data);
  });

  socket.on("output-display", (output) => {
    globalOutput = output;
    console.log(output)
    io.emit("output-display", output); //backend to frontend
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
    
  });
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});

import React, { useEffect, useState, useRef } from "react";
import { AiOutlineFileAdd } from "react-icons/ai";
import io from "socket.io-client";
import { useFile } from "../../contexts/FileProvider";

function SideBar({ handleExtensionChange, }) {
  const [files, setFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState("");
  const [isAddingFile, setIsAddingFile] = useState(false);
  const [newFileName, setNewFileName] = useState("");
  
  const socketRef = useRef(null);
  const {curFile,setCurFile,fileContents,setFileContents}=useFile();
  // console.log('global state : ',curFile);
  
  useEffect(() => {
    socketRef.current = io("http://localhost:3000");

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("Connected as", socket.id);

      // Ask server for current state
      socket.emit("request-init");
    });

    socket.on("init-files", (data) => {
      // console.log(data);
      setFiles(data.files);
    });

    socket.on("file-created", (updatedFileList) => {
      setFiles(updatedFileList);
      setCurrentFile(updatedFileList[updatedFileList.length - 1]);
    });

    socket.on("file-recieved", (data) => {
      setCurrentFile(data.fileName);
    });

    socket.on("file-selected", (data) => {
      setCurrentFile(data.fileName);
      setCurFile(data.fileName);
      setFileContents(prev => ({
        ...prev,
        [data.fileName]: data.fileContents || ""
      }));
      handleExtensionChange(data.fileName.split(".").pop());
    });
    

    return () => {
      socket.disconnect();
    };
  }, []);
  // console.log(currentFile);
  const handleFileAdd = () => {
    setIsAddingFile(true);
  };

  const handleInputChange = (e) => {
    setNewFileName(e.target.value);
  };

  const handleFileCreate = (e) => {
    if (e.key === "Enter" && newFileName.trim()) {
      socketRef.current.emit("create-file", { fileName: newFileName });
      setCurFile(newFileName)
      setNewFileName("");
      setIsAddingFile(false);
    }
  };

  const handleBlur = () => {
    if (!newFileName.trim()) {
      setIsAddingFile(false);
    }
  };

  const handleFileClick = (fileName) => {
    setCurrentFile(fileName);
    setCurFile(fileName)
    socketRef.current.emit("file-selected", { fileName });
    
    handleExtensionChange(fileName.split(".").pop());
  };
  

  return (
    <div className="m-1 h-[89vh] bg-gray-800 w-1/6  sidebar rounded-xl">
      <ul className="menu rounded-box w-full">
        <li>
          <div className="flex justify-between gap-2 bg-slate-200">
            <a>Project name</a>
            <AiOutlineFileAdd size={20} onClick={handleFileAdd} />
          </div>
        </li>

        {isAddingFile && (
          <li className="ml-2">
            <input
              type="text"
              value={newFileName}
              onChange={handleInputChange}
              onKeyPress={handleFileCreate}
              onBlur={handleBlur}
              placeholder="Enter file name"
              className="input input-bordered w-full mt-2"
              autoFocus
            />
          </li>
        )}

        {files?.map((fileName, index) => (
          <li
            key={index}
            className={`mt-1 ${
              currentFile === fileName ? "bg-blue-500 text-white" : ""
            }`}
          >
            <a className="text-white" onClick={() => handleFileClick(fileName)}>{fileName}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SideBar;

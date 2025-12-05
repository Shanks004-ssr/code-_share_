import React, { useState } from "react";
import NavBar from "../homepage/NavBar";
import CodeEditor from "./CodeEditor";
import SideBar from "./SideBar";
import Terminal from "./Terminal";
import UsersAndChat from "./UsersAndChat";
import EditorNavBar from "./EditorNavBar";
import { Editor } from "@monaco-editor/react";
// import { useUser } from "../../contexts/UserProvider";

function EditorMain() {
  const [extension, setExtension] = useState("");
  const handleExtensionChange = (newExtension) => {
    setExtension(newExtension);
  };
  // const {user} = useUser();
  // console.log(user.name)
  return (
    <>
      <div className="">
        <EditorNavBar/>
        <div className="flex ">
          <SideBar handleExtensionChange={handleExtensionChange} />
          {console.log(extension)}
          <CodeEditor extension={extension} />
          <UsersAndChat />
        </div>
      </div>
    </>
  );
}

export default EditorMain;

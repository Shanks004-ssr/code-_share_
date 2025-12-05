import React, { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";
import Terminal from "./Terminal";
import LANGUAGE_VERSIONS from "./constants";
// import io from "socket.io-client";
import socket from "./socket";
import { useFile } from "../../contexts/FileProvider";

function CodeEditor({ extension }) {
  const [output, setOutput] = useState("");
  const [lang, setLang] = useState("");
  const [version, setVersion] = useState("");
  const [code, setCode] = useState("");

  const isUpdating = useRef(false);
  const editorRef = useRef(null);
  const monacoRef = useRef(null);
  const { curFile, fileContents, setFileContents } = useFile();

  useEffect(() => {
    if (extension && LANGUAGE_VERSIONS[extension]) {
      setLang(LANGUAGE_VERSIONS[extension].language);
      setVersion(LANGUAGE_VERSIONS[extension].version);
    } else {
      setLang("");
      setVersion("");
    }
  }, [extension]);

  useEffect(() => {
    socket.on("code-recieved", (data) => {
      if (editorRef.current && data.curFile === curFile) {
        const currentValue = editorRef.current.getValue();
        if (data.code !== currentValue) {
          isUpdating.current = true;
          editorRef.current.setValue(data.code);
          setCode(data.code);
          setFileContents((prev) => ({
            ...prev,
            [data.curFile]: data.code,
          }));
          setTimeout(() => (isUpdating.current = false), 100);
        }
      }
    });

    return () => {
      socket.off("code-recieved");
    };
  }, [curFile]);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    editor.onDidChangeCursorPosition((event) => {
      const position = event.position;
      socket.emit("cursor-move", position); // Send cursor position
    });
  };

  const handleEditorChange = (newValue) => {
    if (!isUpdating.current) {
      setCode(newValue);
      socket.emit("code-send", { code: newValue, curFile });
      setFileContents((prev) => ({
        ...prev,
        [curFile]: newValue,
      }));
    }
  };

  const handleRunClick = async () => {
    if (editorRef.current) {
      const codeToRun = editorRef.current.getValue();

      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: lang,
          version: version,
          files: [{ content: codeToRun }],
        }),
      });

      if (!response.ok) {
        console.error("Error:", response.status, response.statusText);
      } else {
        const data = await response.json();
        setOutput(data.run.output);
        socket.emit("output-display", data?.run.output); //frontend to backend
      }
    }
  };

  return (
    <div className="w-3/5 ">
      <div className="bg-gray-300 mt-1 w-full h-3/5 relative rounded-xl overflow-hidden">
        <button onClick={handleRunClick} className="absolute top-2 right-2 z-10 btn bg-green-500 hover:bg-green-600 text-white rounded border-none">
          Run Code
        </button>
        <Editor
          height="70vh"
          language={lang}
          theme="vs-dark"
          value={fileContents?.[curFile] || ""}
          onMount={handleEditorDidMount}
          onChange={handleEditorChange}
      
          className="rounded-xl "
        />
      </div>
      
      <Terminal output={output} />
      
    </div>
  );
}

export default CodeEditor;

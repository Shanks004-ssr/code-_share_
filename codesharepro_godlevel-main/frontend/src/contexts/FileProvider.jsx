import React,{createContext, useContext, useState} from 'react'

const FileContext = createContext();

export const FileProvider = ({children}) => {
    const [files,setFiles]=useState([]);
    const [curFile,setCurFile]=useState('');
    const [fileContents,setFileContents]=useState({});

  return (
    <FileContext.Provider value={{files,setFiles,curFile,setCurFile,fileContents,setFileContents}}>
        {children}
    </FileContext.Provider>
  )
}

export const useFile = ()=>useContext(FileContext);
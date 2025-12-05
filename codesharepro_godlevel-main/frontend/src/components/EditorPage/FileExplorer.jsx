import React, { useState } from "react";

const initialData = [
  { id: 1, name: "src", type: "folder", children: [
      { id: 2, name: "App.js", type: "file" },
      { id: 3, name: "components", type: "folder", children: [] }
    ] 
  },
  { id: 4, name: "package.json", type: "file" }
];

function FileExplorer() {
  const [files, setFiles] = useState(initialData);

  const handleAdd = (parentId, type) => {
    const name = prompt(`Enter ${type} name:`).trim();
    if (!name) return;

    const newItem = {
      id: Date.now(),
      name,
      type,
      children: type === "folder" ? [] : undefined
    };

    setFiles((prevFiles) => addItem(prevFiles, parentId, newItem));
  };

  const handleDelete = (id) => {
    setFiles((prevFiles) => deleteItem(prevFiles, id));
  };

  const addItem = (list, parentId, newItem) => {
    return list.map((item) => {
      if (item.id === parentId && item.type === "folder") {
        return { ...item, children: [...item.children, newItem] };
      } else if (item.children) {
        return { ...item, children: addItem(item.children, parentId, newItem) };
      }
      return item;
    });
  };

  const deleteItem = (list, id) => {
    return list.filter((item) => item.id !== id)
               .map((item) => item.children ? { ...item, children: deleteItem(item.children, id) } : item);
  };

  return (
    <div className="p-2 text-sm">
      <h2 className="text-lg font-bold">Explorer</h2>
      <ul className="mt-2">
        {files.map((item) => (
          <TreeNode key={item.id} item={item} onAdd={handleAdd} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}

function TreeNode({ item, onAdd, onDelete }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <li className="pl-2">
      <div className="flex items-center space-x-2">
        {item.type === "folder" && (
          <span onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
            {isOpen ? "📂" : "📁"}
          </span>
        )}
        <span>{item.type === "file" ? "📄" : ""} {item.name}</span>
        <button onClick={() => onDelete(item.id)} className="text-red-500 text-xs">✖</button>
        {item.type === "folder" && (
          <>
            <button onClick={() => onAdd(item.id, "folder")} className="text-green-500 text-xs">+ 📁</button>
            <button onClick={() => onAdd(item.id, "file")} className="text-blue-500 text-xs">+ 📄</button>
          </>
        )}
      </div>

      {item.children && isOpen && (
        <ul className="ml-4">
          {item.children.map((child) => (
            <TreeNode key={child.id} item={child} onAdd={onAdd} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default FileExplorer;

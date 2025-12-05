import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { ChevronRight, ChevronLeft, FileText, Settings, Folder, Search, GitBranch, Play } from 'lucide-react';

const MonacoEditorWithSidebars = () => {
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  const [activeLeftTab, setActiveLeftTab] = useState('explorer');
  const [activeRightTab, setActiveRightTab] = useState('outline');
  const [editorValue, setEditorValue] = useState('// Write your code here...');
  const [theme, setTheme] = useState('vs-dark');
  const [language, setLanguage] = useState('javascript');

  // Sample file structure for explorer
  const fileStructure = [
    { name: 'src', type: 'folder', children: [
      { name: 'components', type: 'folder', children: [
        { name: 'App.js', type: 'file' },
        { name: 'Sidebar.js', type: 'file' },
      ]},
      { name: 'styles', type: 'folder', children: [
        { name: 'main.css', type: 'file' },
      ]},
      { name: 'index.js', type: 'file' },
    ]},
    { name: 'package.json', type: 'file' },
    { name: 'README.md', type: 'file' },
  ];

  // Sample document outline
  const documentOutline = [
    { name: 'import statements', line: 1 },
    { name: 'MonacoEditorWithSidebars', line: 5 },
    { name: 'useState hooks', line: 6 },
    { name: 'fileStructure', line: 15 },
    { name: 'documentOutline', line: 30 },
    { name: 'return statement', line: 45 },
  ];

  const handleEditorChange = (value) => {
    setEditorValue(value);
  };

  // Render file/folder tree recursively
  const renderTree = (items, level = 0) => {
    return items.map((item, index) => (
      <div key={index} className="pl-4">
        <div className="flex items-center py-1 hover:bg-base-300 rounded cursor-pointer">
          {item.type === 'folder' ? (
            <>
              <Folder size={16} className="mr-2 text-amber-400" />
              <span>{item.name}</span>
            </>
          ) : (
            <>
              <FileText size={16} className="mr-2 text-blue-400" />
              <span>{item.name}</span>
            </>
          )}
        </div>
        {item.children && renderTree(item.children, level + 1)}
      </div>
    ));
  };

  return (
    <div className="flex h-screen bg-base-100">
      {/* Left sidebar */}
      <div className={`flex ${leftSidebarOpen ? 'w-64' : 'w-12'} transition-all duration-300 border-r border-base-300`}>
        {/* Tab icons */}
        <div className="w-12 bg-base-200 flex flex-col items-center py-4 border-r border-base-300">
          <button 
            className={`p-2 mb-2 ${activeLeftTab === 'explorer' ? 'bg-base-300 text-primary' : 'text-base-content'} rounded hover:bg-base-300`}
            onClick={() => setActiveLeftTab('explorer')}
          >
            <Folder size={20} />
          </button>
          <button 
            className={`p-2 mb-2 ${activeLeftTab === 'search' ? 'bg-base-300 text-primary' : 'text-base-content'} rounded hover:bg-base-300`}
            onClick={() => setActiveLeftTab('search')}
          >
            <Search size={20} />
          </button>
          <button 
            className={`p-2 mb-2 ${activeLeftTab === 'git' ? 'bg-base-300 text-primary' : 'text-base-content'} rounded hover:bg-base-300`}
            onClick={() => setActiveLeftTab('git')}
          >
            <GitBranch size={20} />
          </button>
        </div>
        
        {/* Tab content */}
        {leftSidebarOpen && (
          <div className="flex-grow p-2 overflow-auto">
            {activeLeftTab === 'explorer' && (
              <div>
                <h3 className="font-bold mb-2">EXPLORER</h3>
                {renderTree(fileStructure)}
              </div>
            )}
            {activeLeftTab === 'search' && (
              <div>
                <h3 className="font-bold mb-2">SEARCH</h3>
                <input type="text" placeholder="Search..." className="input input-bordered input-sm w-full" />
                <div className="mt-2">No results</div>
              </div>
            )}
            {activeLeftTab === 'git' && (
              <div>
                <h3 className="font-bold mb-2">SOURCE CONTROL</h3>
                <div className="text-sm">No changes detected</div>
              </div>
            )}
          </div>
        )}
        
        {/* Toggle button */}
        <button 
          className="absolute top-1/2 left-64 transform -translate-y-1/2 bg-base-300 p-1 rounded-r-md z-10"
          onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
          style={{ left: leftSidebarOpen ? '16rem' : '3rem' }}
        >
          {leftSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
      
      {/* Main editor area */}
      <div className="flex-grow relative">
        <div className="absolute top-0 left-0 right-0 bg-base-200 px-4 py-2 flex items-center justify-between border-b border-base-300">
          <div className="flex space-x-2">
            <button className="btn btn-sm btn-ghost">File</button>
            <button className="btn btn-sm btn-ghost">Edit</button>
            <button className="btn btn-sm btn-ghost">View</button>
            <button className="btn btn-sm btn-ghost">Help</button>
          </div>
          <div>
            <button className="btn btn-sm btn-primary">
              <Play size={16} className="mr-1" /> Run
            </button>
          </div>
        </div>
        
        <div className="pt-12 h-full">
          <Editor
            height="100%"
            language={language}
            theme={theme}
            value={editorValue}
            onChange={handleEditorChange}
            options={{
              minimap: { enabled: true },
              scrollBeyondLastLine: false,
              fontSize: 14,
              lineNumbers: 'on',
            }}
          />
        </div>
      </div>
      
      {/* Right sidebar */}
      <div className={`flex ${rightSidebarOpen ? 'w-64' : 'w-12'} transition-all duration-300 border-l border-base-300`}>
        {/* Toggle button */}
        <button 
          className="absolute top-1/2 right-64 transform -translate-y-1/2 bg-base-300 p-1 rounded-l-md z-10"
          onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
          style={{ right: rightSidebarOpen ? '16rem' : '3rem' }}
        >
          {rightSidebarOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        
        {/* Tab content */}
        {rightSidebarOpen && (
          <div className="flex-grow p-2 overflow-auto">
            {activeRightTab === 'outline' && (
              <div>
                <h3 className="font-bold mb-2">OUTLINE</h3>
                {documentOutline.map((item, index) => (
                  <div key={index} className="flex items-center py-1 hover:bg-base-300 rounded cursor-pointer">
                    <span className="text-sm">{item.name}</span>
                    <span className="text-xs text-base-content/50 ml-auto">:{item.line}</span>
                  </div>
                ))}
              </div>
            )}
            {activeRightTab === 'properties' && (
              <div>
                <h3 className="font-bold mb-2">PROPERTIES</h3>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Language</span>
                  </label>
                  <select 
                    className="select select-bordered select-sm" 
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option>javascript</option>
                    <option>typescript</option>
                    <option>html</option>
                    <option>css</option>
                    <option>python</option>
                  </select>
                  
                  <label className="label mt-2">
                    <span className="label-text">Theme</span>
                  </label>
                  <select 
                    className="select select-bordered select-sm"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                  >
                    <option>vs-dark</option>
                    <option>vs-light</option>
                    <option>hc-black</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Tab icons */}
        <div className="w-12 bg-base-200 flex flex-col items-center py-4 border-l border-base-300">
          <button 
            className={`p-2 mb-2 ${activeRightTab === 'outline' ? 'bg-base-300 text-primary' : 'text-base-content'} rounded hover:bg-base-300`}
            onClick={() => setActiveRightTab('outline')}
          >
            <FileText size={20} />
          </button>
          <button 
            className={`p-2 mb-2 ${activeRightTab === 'properties' ? 'bg-base-300 text-primary' : 'text-base-content'} rounded hover:bg-base-300`}
            onClick={() => setActiveRightTab('properties')}
          >
            <Settings size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MonacoEditorWithSidebars;
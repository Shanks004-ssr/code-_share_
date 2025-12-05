import React, { useState } from 'react';

function FormDemo() {
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  

  return (
    <div className="flex items-center justify-center bg-slate-700 border border-slate-400">
      <div className="card w-96  text-white shadow-xl p-6 ">
        <h1 className="text-2xl font-bold text-center mb-6">Start Coding</h1>
        
        <div className="form-control mb-4 bg-slate-800">
          <input
            type="text"
            placeholder="Please enter a username"
            className="input input-bordered bg-transparent  text-white w-full"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-2">Your Name</div>
          <input
            type="text"
            placeholder="Enter your name"
            className="input input-bordered bg-gray-800 text-white w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        
        <div className="flex gap-4 mb-6">
          <button className="btn btn-primary flex-1" >Create Room</button>
          <div className="flex items-center justify-center text-gray-400">OR</div>
          <button className="btn bg-gray-700 hover:bg-gray-600 text-white flex-1">Join Room</button>
        </div>
        
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-2">Room ID</div>
          <input
            type="text"
            placeholder="Enter room ID"
            className="input input-bordered bg-gray-800 text-white w-full"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />
        </div>
        
        <div className="form-control mb-6">
          <label className="cursor-pointer flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox checkbox-sm bg-gray-800"
              checked={isAdmin}
              onChange={() => setIsAdmin(!isAdmin)}
            />
            <span className="text-gray-400">Join as Admin</span>
          </label>
        </div>
        
        <button className="btn btn-primary w-full">Join</button>
      </div>
    </div>
  );
}

export default FormDemo;
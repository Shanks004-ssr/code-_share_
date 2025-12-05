import React, { useCallback, useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import FormDemo from "./FormDemo";
import { useUser } from "../../contexts/UserProvider";
import {Toaster,toast} from 'react-hot-toast'
import { useSocket } from "../../contexts/SocketProvider";
import {useNavigate} from 'react-router-dom'
import { useMeeting } from "../../contexts/MeetingProvider";
// Enhanced HomeBody component with Google sign-in
function HomeBody() {
  const {allMeetings, setAllMeetings} = useMeeting();
  const socket = useSocket();
  const [joinCode, setJoinCode] = useState('');
  const [email,setEmail] = useState('');

  console.log("room code ",joinCode)

  const navigate = useNavigate();
  const user = useUser();
  const handleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    user.setUser({ name: decoded.name, email: decoded.email, isAdmin: false });
    toast.success("Signed in successfully.");
  };

  
  
  //generate room code
  const generateRoomCode = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let code = '';
    for (let i = 0; i < 10; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
      if(code.length===3||code.length===8){
        code+="-"
      }
    }
    return code;
  };
  
  const handleNewMeeting = () => {
    const roomcode = generateRoomCode();
    // if (!user.user) {
    //   toast.error("Please sign in first.");
    //   return;
    // }

    // user.setUser({ ...user.user, isAdmin: true , meetingId: roomcode });
    // setAllMeetings([...allMeetings, roomcode]);

    navigator.clipboard.writeText(roomcode);
    toast.success("Meeting code copied to clipboard.");
    
    sessionStorage.setItem("email", email);
  sessionStorage.setItem("joincode", roomcode);
  sessionStorage.setItem("isAdmin", "true");
    
    navigate(`/editor/${roomcode}`);
    socket.emit("join-room",{email,roomcode,isAdmin:true});
  };


  
  const handleJoinMeeting = useCallback((e) => {
    
    e.preventDefault();
    if(!joinCode){
      toast.error("Please enter a valid room code.");
      return;
    }
    // console.log(joinCode,email);
    socket.emit("join-room",{email,roomcode:joinCode,isAdmin:false});
    navigate(`/editor/${joinCode}`);

    sessionStorage.setItem("email",email)
    sessionStorage.setItem("joincode",joinCode)

  },[joinCode,email,socket,navigate])

  useEffect(()=>{
    socket.on("join-room",(data)=>{
      console.log(`data from backend ${data}`);
    })
  },[socket])
  
  const handleError = (error) => {
    console.log(error);
  };



  return (
    <div className="lg:m-16">
    <div className="mt-16">
      <Toaster position="top-center"  reverseOrder={false} />
    </div>
      <div className="flex-1 flex flex-col md:flex-row items-center justify-evenly px-6 py-12 md:py-16 bg-gray-50">
        <div className="w-[45%]">
          <div className="w-full">
            <h1 className="text-5xl font-normal text-gray-800 mb-4">
              Seamless coding and live collaboration for everyone
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Join meetings, code together, and stay connected with
              CodeSharePro.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6 ">
            <button className="btn bg-blue-600 hover:bg-blue-700 text-white border-none flex items-center gap-2 rounded-full py-2 px-4"
            onClick={handleNewMeeting}
            >
              New meeting
            </button>

            <div className="flex">
              <div className="flex items-center border rounded-l-full px-4 bg-white">
                <input
                  type="text"
                  placeholder="Enter a code or link"
                  value={joinCode}
                  className="input border-none focus:outline-none w-48"
                  onChange={(e) => setJoinCode(e.target.value)}
                />
              </div>
              <button onClick={handleJoinMeeting} className="px-4 py-2 bg-white border border-l-0 rounded-r-full hover:bg-gray-50">
                Join
              </button>
            </div>
            <div className="flex items-center border rounded-l-full px-4 bg-white">
                <input
                  type="text"
                  placeholder="Enter email"
                  value={email}
                  className="input border-none focus:outline-none w-48"
                  onChange={(e)=>setEmail(e.target.value)}
                />
              </div>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-md text-gray-600">Dont have an account?</p>
            <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeBody;

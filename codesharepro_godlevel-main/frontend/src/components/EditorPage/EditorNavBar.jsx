import { React, useEffect } from "react";
import { FaLaptopCode } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { RxAvatar } from "react-icons/rx";
import { useUser } from "../../contexts/UserProvider";
import { MdOutlineContentCopy } from "react-icons/md";
import { Toaster, toast } from "react-hot-toast";
import { useMeeting } from "../../contexts/MeetingProvider";
export default function NavBar() {
  const { user, setUser } = useUser();
  const { allMeetings, setAllMeetings } = useMeeting();
  // console.log(allMeetings);
  useEffect(() => {
    // console.log(user);
  }, [user]);

  const handleCopyRoomCode = () => {
    navigator.clipboard.writeText(user.meetingId);
    toast.success("Meeting code copied to clipboard.");
  };

  return (
    <div className="navbar bg-base-100 shadow-sm ">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">
          <FaLaptopCode /> CodeSharePro
        </a>
      </div>

      <div className="flex gap-3 rounded-md px-2">
        <div>
          <button className="btn btn-circle" onClick={handleCopyRoomCode}>
            <MdOutlineContentCopy size="18" />
          </button>
        </div>
        <div>
          <p>Room code: {user ? user.meetingId : ""}</p>
        </div>
      </div>
    </div>
  );
}

import {React, useEffect} from "react";
import { FaLaptopCode } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { RxAvatar } from "react-icons/rx";
import { useUser, } from "../../contexts/UserProvider";
export default function NavBar() {
  
  const {user,setUser} = useUser(); 

  useEffect(() => {
    // console.log(user)
  
  }, [user])
  
  return (
    <div className="navbar bg-base-100 shadow-sm ">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">
          <FaLaptopCode /> CodeSharePro
        </a>
      </div>

      <div className="flex-none">
        <div>
          <p>Hello {user?user.name:""}</p>
        </div>
        {/* Settings Icon */}
        <div className="btn btn-ghost btn-circle">
          <IoIosSettings className="w-7 h-7" />
        </div>

        {/* Profile Dropdown */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle "
          >
            <div className="rounded-full">
              <RxAvatar className="w-7 h-7" />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <button onClick={() => setUser(null)}>Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}



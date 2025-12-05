import React from "react";
import { createContext, useContext, useState } from "react";

const MeetingContext = createContext();

function MeetingProvider({ children }) {
  const [allMeetings, setAllMeetings] = useState([]);
  return (
    <MeetingContext.Provider
      value={{ allMeetings, setAllMeetings }}
    >
        {children}
    </MeetingContext.Provider>
  );
}
const useMeeting = () => useContext(MeetingContext);
export {useMeeting, MeetingProvider};

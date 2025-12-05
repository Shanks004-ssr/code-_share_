
import React from "react";
import {BrowserRouter, Route, Routes} from "react-router-dom"
import EditorMain from "./components/EditorPage/EditorMain.jsx";
import Home from "./components/homepage/Home.jsx";
// import { useUser } from "./contexts/UserProvider.jsx"; 
export default function App() {
	
  return (
	<>
	<BrowserRouter>
		<Routes>
		<Route path="/" element={<Home />} />
		<Route path="/editor/:meetingId" element={<EditorMain />} />
		</Routes>
	</BrowserRouter>
	{/* <EditorMain/> */}
	</>
  );
}

import './App.css';
import ChatWindow from './chatWindow.jsx';
import Sidebar from './sidebar.jsx';
import {MyContext} from './MyContext.jsx';
import { useState } from 'react';
import {v4 as uuidv4} from "uuid";


function App() {
  const [prompt,setPrompt]=useState("");
  const [reply,setReply]=useState(null);
  //for generating new threadId
  const [currThreadId,setCurrThreadId]=useState(uuidv4());

  //For loading chats
  const [prevChat,setPrevChat]=useState([]);
  const [newChat,setNewChat]=useState(true);

  //For displaying all chats on sidebar
  const [allChats,setAllChats]=useState([]);

  // provider values
  const providerValues={
    prompt,setPrompt,
    reply,setReply,
    currThreadId,setCurrThreadId,
    prevChat,setPrevChat,
    newChat,setNewChat,
    allChats,setAllChats
  };
  
  return (
    <div className='app'>
      <MyContext.Provider value={providerValues}>
        <Sidebar/>
        <ChatWindow/>
      </MyContext.Provider>
    </div>

  )
}

export default App

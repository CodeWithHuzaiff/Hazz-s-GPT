import "./chatWindow.css"
import Chat from './chat.jsx';
import {MyContext} from './MyContext.jsx';
import { useContext, useState ,useEffect} from "react";
import { RingLoader } from "react-spinners";

function chatWindow(){
    const {prompt,setPrompt,reply,setReply,currThreadId,prevChat,setPrevChat}=useContext(MyContext);
    //for the time period of getting a responce
    const [loading,setLoading]=useState(false);

    const getReply = async() =>{
        setLoading(true);//set Loading true as response is generated
        const options ={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                message:prompt,
                threadId:currThreadId
            })
        }
        try{
            const response=await fetch("http://localhost:3000/api/chat",options);
            const res = await response.json()
            console.log(res.reply);
            setReply(res.reply);
        }catch(err){
            console.log(err);
        }
        setLoading(false);//as Response is Generated
    }

    // Append new newChats to prevC using useEffect
    useEffect(()=>{
        if(prompt && reply){
            setPrevChat(prevChat => (
                [...prevChat,{
                        role:"user",
                        content:prompt
                    },{
                        role:"assistant",
                        content:reply
                }]
            ))
        }
        setPrompt("");
    },[reply])

    return(
        <div className="chatWindow">
            
            <div className="navbar">
                <span>Hazz's GPT<i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv">
                    <span className="userIcon"><i className="fa-solid fa-user"></i></span>
                </div>
            </div>

            <Chat></Chat>

            {loading?<RingLoader color="#fff" size={40} />:''}

            <div className="chatInput">
                <div className="userInput">
                    <input 
                        type="text" 
                        placeholder="Type your message..." 
                        value={prompt} 
                        onChange={(e)=>setPrompt(e.target.value)} 
                        onKeyDown={(e)=> e.key === 'Enter' ? getReply() : ''}
                    />
                    <div id="submit" onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>
                </div>
                <p className="info">Hazz's GPT can make mistakes. Check important info.</p>
            </div>
        </div>
    )
}
export default chatWindow;
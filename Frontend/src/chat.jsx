import "./chat.css"
import {MyContext} from './MyContext.jsx';
import { useContext,useState,useEffect} from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighligt from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat(){
    const {newChat,prevChat,reply}=useContext(MyContext);
    const [latestReply,setLatestReply]=useState(null);

    //for latest reply we create typing effect
    useEffect(()=>{
        if(!prevChat?.length) return;
        const content=reply.split(" ");//word by word split - it formed an array of the AI generated reply
        let idx=0;
        const interval=setInterval(()=>{
            setLatestReply(content.slice(0,idx+1).join(" "));//takes the array from start to idx and joins them with space
            idx++;
            if(idx >= content.length){
                clearInterval(interval);
            }
        },50)
        return ()=>clearInterval(interval);

    },[prevChat,reply]);

    return(
        <>
            {newChat && <h1>Whats in your mind</h1>}
            <div className="chat">
                {
                    prevChat?.slice(0,-1).map((chat,idx)=>
                        <div className={chat.role == "user" ? "userDiv" : "assistantDiv"} key={idx}>
                            {
                                chat.role==="user" ?
                                <p className="userMessage">{chat.content}</p> :
                                //formating code block
                                <ReactMarkdown rehypePlugins={rehypeHighligt}>{chat.content}</ReactMarkdown>
                            }
                        </div>

                    )
                }
                {/* Latest Reply with typing Effect*/}
                {
                    prevChat. length > 0 && latestReply !== null &&
                    <div className="assistantDiv" key={"typing"}>
                        <ReactMarkdown rehypePlugins={rehypeHighligt}>{latestReply}</ReactMarkdown>
                    </div>

                }
            </div>
        </>
    )
}

export default Chat;
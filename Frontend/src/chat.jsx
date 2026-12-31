import "./chat.css"
import {MyContext} from './MyContext.jsx';
import { useContext} from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighligt from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat(){
    const {newChat,prevChat}=useContext(MyContext);
    return(
        <>
            {newChat && <h1>Whats in your mind</h1>}
            <div className="chat">
                {
                    prevChat?.map((chat,idx)=>
                        <div className={chat.role == "user" ? "userDiv" : "assistantDiv"} key={idx}>
                            {
                                chat.role==="user" ?
                                <p className="userMessage">{chat.content}</p> :
                                <ReactMarkdown rehypePlugins={rehypeHighligt}>{chat.content}</ReactMarkdown>
                            }
                        </div>

                    )
                }
            </div>
        </>
    )
}

export default Chat;
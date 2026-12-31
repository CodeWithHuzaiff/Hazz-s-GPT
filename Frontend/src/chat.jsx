import "./chat.css"
import {MyContext} from './MyContext.jsx';
import { useContext} from "react";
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
                                <p className="assistantMessage">{chat.content}</p>
                            }
                        </div>

                    )
                }
            </div>
        </>
    )
}

export default Chat;
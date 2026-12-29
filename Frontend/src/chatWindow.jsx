import "./chatWindow.css"
import Chat from './chat.jsx';
function chatWindow(){
    return(
        <div className="chatWindow">
            
            <div className="navbar">
                <span>Hazz's GPT<i class="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv">
                    <span className="userIcon"><i class="fa-solid fa-user"></i></span>
                </div>
            </div>

            <Chat></Chat>

            <div className="chatInput">
                <div className="userInput">
                    <input type="text" placeholder="Type your message..." />
                    <div id="submit"><i class="fa-solid fa-paper-plane"></i></div>
                </div>
                
                <p className="info">Hazz's GPT can make mistakes. Check important info.</p>
            </div>
        </div>
    )
}
export default chatWindow;
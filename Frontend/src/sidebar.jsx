import "./sidebar.css"
import { MyContext} from "./MyContext";
import { useContext ,useEffect} from "react";
function Sidebar(){
    const {allChats,setAllChats,currThreadId}=useContext(MyContext);
    const getAllChats=async()=>{
        const response=await fetch("http://localhost:3000/api/thread")
        const data=await response.json()
        const filteredData= data.map(thread=>({threadId:thread.threadId,title:thread.title}));
        // console.log(data)
        // console.log(filteredData)
        setAllChats(filteredData)
    }
    useEffect(()=>{
        getAllChats();
    },[])

    return(
        <section className="sidebar">
            {/* new chat button */}
            <button className="logo-btn">
                <img className="gpt logo" src="src/assets/logo.png" alt="Hazz's GPT LOGO"></img>
                <i className="fa-regular fa-pen-to-square"></i>
            </button>
            
            {/* history */}
            <ul className="history">
                {
                    allChats?.map((thread,idx)=>(
                        <li key={idx} className="history">
                            {thread.title}
                        </li>
                    ))
                }
            </ul>

            {/* sign */}
            <div className="sign">
                <p>Developed by Huzaif with &hearts;</p>
            </div>

        </section>  
    )
}

export default Sidebar;
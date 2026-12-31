import "./sidebar.css"
function Sidebar(){
    return(
        <section className="sidebar">
            {/* new chat button */}
            <button className="logo-btn">
                <img className="gpt logo" src="src/assets/logo.png" alt="Hazz's GPT LOGO"></img>
                <i className="fa-regular fa-pen-to-square"></i>
            </button>
            
            {/* history */}
            <ul className="history">
                <li>Thread 1</li>
                <li>Thread 2</li>
                <li>Thread 3</li>
            </ul>

            {/* sign */}
            <div className="sign">
                <p>Developed by Huzaif with &hearts;</p>
            </div>

        </section>  
    )
}

export default Sidebar;
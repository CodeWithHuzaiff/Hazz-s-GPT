import './App.css';
import ChatWindow from './chatWindow.jsx';
import Sidebar from './sidebar.jsx';
import {MyContext} from './MyContext.jsx';


function App() {
  // provider values
  const providerValues={};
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

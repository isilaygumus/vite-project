import './App.css'
import LoginPage from './pages/LoginPage'
import TaskPage from './pages/TaskPage'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import TokenControl from './components/TokenControl'


const App = () => {
 
  return (
    <BrowserRouter>
      <Routes>
        <Route path = "/" element = {<LoginPage />} />
        <Route path ="/tasks" element = {<TokenControl>
          <TaskPage />
        </TokenControl>} />
        
      </Routes>
      
    </BrowserRouter>
  )
}

export default App

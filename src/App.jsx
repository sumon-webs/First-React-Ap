import './App.css'
import Students from './ToDo.jsx'
import Singers from './singer.jsx'
import Counter from './counter.jsx'

function App() {
  const clickFunc = () => {
    alert ("Clicked")
  }

  return (
    <>
      <h1>Vite + React</h1>
      
      <Counter></Counter>
    </>
  )
}


export default App

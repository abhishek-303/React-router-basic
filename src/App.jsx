import { Link, Route, Routes } from "react-router"
import Home from "./Home"
import About from "./About"

function App() {
  return (
    <>
      <Link to='/'>Home Page</Link>
      <Link to='/about'>about Page</Link>
      <section >
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
        </Routes>
     </section>
    </>
  )
}

export default App

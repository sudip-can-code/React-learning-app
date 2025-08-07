import { useState } from 'react'
import Topupdiamond from './topupdiamond.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Topupdiamond />
        <h3>This is the official site to topup the diamond in the game.</h3>
    </>
  )
}

export default App

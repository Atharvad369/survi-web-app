import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Button } from './components/ui/button'
import { Alert } from './components/ui/alert'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Alert> Warning</Alert>
    <Button>Save</Button>
    </>
  )
}

export default App

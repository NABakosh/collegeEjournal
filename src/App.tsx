import { useState } from 'react'
import './App.scss'
import Table from './components/Table'

function App() {
  const [groupName,setGroupName] = useState<number>(107)
  return (
    <div className='App'>
      <h1 style={{paddingBottom:"10px"}}>{groupName} группа</h1>
        <div>
         <Table/>
        </div>
    </div>
  )
}

export default App

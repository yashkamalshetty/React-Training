import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import NameList from './Components/NameList'
import NameList2 from './Components/NameList2'


function App() {

  return (
    <div className="App" style={{ textAlign: 'center', marginTop: '50px', backgroundColor: '#f8f9fa', padding: '20px' }}>
      <NameList />
      <NameList2 />
    </div>
  )
}

export default App

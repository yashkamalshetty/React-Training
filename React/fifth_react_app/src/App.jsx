import { useState } from 'react'
import './App.css'
// import FirstForm from './Form/FirstForm'
// import SecondForm from './Form/SecondForm'
// import ThirdForm from './Form/ThirdForm'

// import FormValid from './external_form/FormValid'
import RegistrationForm from './external_form/RegistrationForm'
import Task1 from './external_form/Task1'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <FirstForm /> */}
      {/* <SecondForm /> */}
      {/* <ThirdForm /> */}

      {/* <FormValid /> */}
      <RegistrationForm />

      {/* <Task1 /> */}
    </div>
  )
}

export default App

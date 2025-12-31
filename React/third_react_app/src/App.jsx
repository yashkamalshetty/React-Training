import { useState, useEffect } from 'react'
// import { UserContext } from './context/UserContext';
// import { UserContext } from './context/UserContext';
// import FirstComponent from './context/FirstComponent';
import ThemeToggleContext from './new_context/ThemeToggleContext'
import ThemeProvider from './new_context/ThemeContext'
// import LocalStorage from './storage/LocalStorage';
// import SessionStorage from './storage/SessionStorage';
// import Form from './storage/Form';




function App() {
  // const userName = "Sachin";

  return (
    // <UserContext.Provider value={userName}>
    //   <div>
    //     <FirstComponent />
    //   </div>
    // </UserContext.Provider>

    // // <div>
    //   {/* <LocalStorage/> */}
    //   {/* <SessionStorage /> */}
    //   {/* <Form />
    // </div> */}
    <ThemeProvider>
      <h1>Theme toggle application :</h1>
      <ThemeToggleContext/>
    </ThemeProvider>
  )
}

export default App

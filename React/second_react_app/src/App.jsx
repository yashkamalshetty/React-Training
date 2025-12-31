import { useState } from "react"
// import First from "./First.jsx"
// import Second from "./Second.jsx"
// import Third from "./Third.jsx"
// import Fourth from "./Fourth.jsx"
// import Card from "./Card.jsx"
// import Store from "./Store.jsx"
// import Counter from "./Counter.jsx"
// import Para from "./Para.jsx"
// import Comp1 from "./Comp1.jsx"
// import Comp2 from "./Comp2.jsx"
// import FirstEvent from "./FirstEvent.jsx"
// import SecondEvent from "./SecondEvent.jsx"
// import FirstList from "./Component/FirstList.jsx"
// import SecondList from "./Component/Secondlist.jsx"
// import EmployeeList from "./Component/EmployeeList.jsx"
// import CourseList from "./Component/CourseList.jsx"
// import TableList from "./Component/TableList.jsx"
// import 'bootstrap/dist/css/bootstrap.min.css'
// import BootStrapTable from "./Component/BootStrapTable.jsx"
// import LifeCycleFirst from "./life_cycle_component/LifeCycleFirst"
// import LifeCycleSecond from "./life_cycle_component/LifeCycleSecond"
// import LifeCycleThird from "./life_cycle_component/LifeCycleThird"
import FirstComp from "./hooks/FirstComp"
import SecondComp from "./hooks/SecondComp"
import ThirdComp from "./hooks/ThirdComp"
import FourthComp from "./hooks/FourthComp"
import FifthComp from "./hooks/FifthComp"
import SixthComp from "./hooks/SixthComp"
import FirstCounter from "./custom_hooks/FirstCounter"
import SecondCounter from "./custom_hooks/SecondCounter"
import ThirdCounter from "./custom_hooks/ThirdCounter"



function App() {

  // function handleClick(){
  //   alert("Function From Parent Component :");
  // }

  // const [show, setShow] = useState(true);
  
  return (
    <div>
      {/* <h1>React App With Vite Tool...</h1> */}
      {/* <First />
      <Second />
      <Third />
      <Fourth /> */}
      {/* <Card name ="Pranava" city ="Uppinangadi"/>
      <Card name ="Akarsh" city = "Mangalore"/>
      <Card name = "Swasthik" city = "Karkala"/> */}

      {/* <Card label="Click Me" onClick={handleClick} /> */}

      {/* <Store /> */}
      {/* <Counter /> */}
      {/* <Para /> */}

      {/* <button onClick={()=>setShow(!show)}>
        {show ? "Comp1" : "Comp2"}
      </button>
      {
        show ? <Comp1 /> : <Comp2 />

      }    */}

      {/* <FirstEvent /> */}

      {/* <SecondEvent /> */}

      {/* <FirstList /> */}
      {/* <SecondList /> */}
      {/* <EmployeeList /> */}

      {/* <CourseList /> */}

      {/* <TableList /> */}

      {/* <BootStrapTable /> */}

        {/* <LifeCycleFirst /> */}

        {/* <LifeCycleSecond /> */}

        {/* <LifeCycleThird /> */}

        {/* <FirstComp /> */}
        {/* <SecondComp /> */}
        {/* <ThirdComp /> */}
        {/* <FourthComp /> */}
        {/* <FifthComp /> */}
        {/* <SixthComp /> */}

        <FirstCounter />
        <SecondCounter />
        <ThirdCounter />
    </div>
  )
}

export default App


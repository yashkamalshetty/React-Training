// import Data from './component/Data'
import './App.css'
// import PropComp from './component/PropComp'
// import Button from './component/Button';
// import Card from './component/Card';
// import StateComp from './component/StateComp';
import FormComp from './component/FormComp';

function App() {

  // const handleClick = () =>{
  //   alert("Button Clicked")
  // }

  return (
    <div>
      <h1>React With TypeScript</h1>
      {/* <Data /> */}
      {/* <PropComp name='Akarsh'/> */}

      {/* <Button label='Click' onClick={handleClick} />
      <Button label='Disabled Button' onClick={handleClick} disabled/> */}

      {/* <Card>
        <h3>Card Title</h3>
        <p>This is a simple card with Custom Styles</p>
      </Card>

      <Card style={{background: 'cyan', marginTop: '20px', color: 'red'}}>
        <h3>Styled Card</h3>
        <p>This is a styled card with Styles passed from props</p>
      </Card> */}

      {/* <StateComp /> */}

      <FormComp />
    </div>
  )
}

export default App;

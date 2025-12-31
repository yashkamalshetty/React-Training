import './App.css'
// import Counter from './components/Counter'
// import ProductList from './components/ProductList'
// import Cart from './components/Cart'

import UserList from './api/UserList'
import SecondUserList from './api/SecondUserList'
import UserListAxios from './api/UserListAxios'
import Fetch from './middleware/Fetch'

import FirstError from './error/FirstError'
import ErrorBoundary from './error/ErrorBoundary'

function App() {


  return (
    <div>
      {/* <h1>Redux : State Management</h1> */}
      {/* <Counter /> */}
      {/* <ProductList />
      <Cart /> */}

      <h1>API Fetching in React</h1>
      {/* <UserList /> */}
      {/* <SecondUserList /> */}
      {/* <UserListAxios /> */}
      {/* <Fetch /> */}
      {/* <ErrorBoundary>
        <FirstError />
      </ErrorBoundary> */}
    </div>
  )
}

export default App

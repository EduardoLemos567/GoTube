import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import styles from './App.module.css'

import Loginbar from './components/Loginbar';
import Logobar from './components/Logobar';
import SearchBar from './components/SearchBar';

import Watch from './pages/Watch';
import Home from './pages/Home';
import Login from './pages/Login';
import Account from './pages/Account';

const browserRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/watch/:videoId",
    element: <Watch />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/account",
    element: <Account />,
  },
]);

function App() {
  return (
    <div className={styles.app}>
      <header>
        <Logobar />
        <SearchBar />
        <Loginbar />
      </header>
      <RouterProvider router={browserRouter} />
    </div>
  )
}

export default App

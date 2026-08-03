import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom'
import styles from './App.module.css'

import Loginbar from './components/Loginbar';
import Logobar from './components/Logobar';
import SearchBar from './components/SearchBar';

import Watch from './pages/Watch';
import Home from './pages/Home';
import Login from './pages/Login';
import Account from './pages/Account';
import Sidebar from './components/Sidebar';
import { useState } from 'react';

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
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <div id={styles.app} className={darkTheme ? styles.dark_theme : styles.light_theme}>
      <header>
        <Logobar />
        <SearchBar />
        <Loginbar />
      </header>
      <div id={styles.content}>
        <Sidebar />
        <RouterProvider router={browserRouter} />
      </div>
    </div>
  )
}

export default App

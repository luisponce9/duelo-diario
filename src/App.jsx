import 'bootstrap/dist/css/bootstrap.min.css'

import MiNavbar from "./components/MiNavbar"
import Home from "./pages/Home"
import Stats from "./pages/Stats"
import NotFound from "./pages/NotFound"

import RegistrosProvider from "./context/RegistrosContext"

import { Route, Routes } from 'react-router-dom'

function App() {

  return (
    <RegistrosProvider>
      <MiNavbar />
      <Routes>
        <Route
          path="/"
          element={<Home />} />
        <Route
          path="/stats"
          element={<Stats />} />
        <Route
          path="*"
          element={<NotFound />} />
      </Routes>
    </RegistrosProvider>
  )
}

export default App

import { BrowserRouter, Route, Routes } from "react-router";
import Homepage from "./pages/Homepage"
import Login from "./pages/login"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage/>} />
        <Route path="/connexion" element={<Login/>} />
        <Route path="*" element={<p>Page introuvable</p>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

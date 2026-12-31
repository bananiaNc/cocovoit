import { BrowserRouter, Route, Routes } from "react-router";
import AuthProvider from "./context/AuthProvider"
import Homepage from "./pages/Homepage"
import Login from "./pages/login"

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Homepage/>} />
          <Route path="/connexion" element={<Login/>} />
          <Route path="*" element={<p>Page introuvable</p>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

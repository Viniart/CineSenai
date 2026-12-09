import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/filme/Home";
import { Rodape } from "./components/Rodape"
import DetalheFilme from "./pages/filme/DetalheFilme"
import Login from "./pages/user/Login";
import Sessoes from "./pages/sessao/Sessoes"
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

function App() {

  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmes/:id" element={<DetalheFilme />} />
          <Route path="*" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sessoes" element={<Sessoes />} />

          <Route path="/minhas-reservas" element={
            <ProtectedRoute><h1 className="container">Em breve</h1></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute somenteAdmin><h1 className="container">Em breve</h1></ProtectedRoute>
          } />
        </Routes>

        <Rodape />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
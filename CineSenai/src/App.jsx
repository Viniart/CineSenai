import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Rodape } from "./components/Rodape"
import DetalheFilme from "./pages/DetalheFilme"
import Login from "./pages/Login";
import Sessoes from "./pages/Sessoes"
import { AuthProvider } from "./context/AuthContext"
import { ProtectedRoute } from './components/ProtectedRoute';
import MinhasReservas from "./pages/MinhasReservas";
import Cadastro from './pages/Cadastro';


import ReservaAssentos from './pages/ReservaAssentos';
import { ToastProvider } from "./context/ToastContext";

function App() {

  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/filmes/:id" element={<DetalheFilme />} />
            <Route path="*" element={<Home />} />
            <Route path="/sessoes" element={<Sessoes />} />

            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastro />} />

            <Route path="/minhas-reservas" element={
              <ProtectedRoute><MinhasReservas /></ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute somenteAdmin><h1 className="container">Em breve</h1></ProtectedRoute>
            } />

            <Route path="/reservas/nova/:sessaoId"
              element={<ProtectedRoute>  <ReservaAssentos />  </ProtectedRoute>}
            />

          </Routes>


          <Rodape />
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
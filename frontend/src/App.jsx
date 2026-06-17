import RegisterPage from "./pages/RegisterPage";
import useAuthInit from "./hooks/useAuthInit";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import LoginPage from "./pages/LoginPage";
import ChatPage from "./pages/ChatPage";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  useAuthInit();
  return <BrowserRouter>
  <Routes>
    <Route path="/login" element={<LoginPage></LoginPage>}/>
    <Route path="/register" element={<RegisterPage></RegisterPage>}/>
    <Route path="/chat" element={<ProtectedRoute><ChatPage></ChatPage></ProtectedRoute>}/>
  </Routes>
  
  </BrowserRouter>
}

export default App;

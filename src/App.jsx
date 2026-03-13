import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthContextProvider } from "./context/authContext";
import Login from "./page/Login";
import ProtectedRoute from "./component/ProtectedRoutes";
import ListPage from "./page/ListPage";
import Header from "./component/Header";

function App() {
  return (
    <div className="main-container">
      <BrowserRouter>
        <AuthContextProvider>
          <Header />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/list"
              element={
                <ProtectedRoute>
                  <ListPage />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthContextProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;

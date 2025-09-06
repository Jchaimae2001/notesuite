import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/auth/Signup";
import Login from "./components/auth/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { NotesProvider } from "./context/NotesContext";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import NoteEditor from "./pages/NoteEditor";
import NoteViewer from "./pages/NoteViewer";
import PublicNote from "./pages/PublicNote";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <NotesProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/p/:token" element={<PublicNote />} />

              {/* Protected routes */}
              <Route
                path="/*"
                element={
                  <ProtectedRoute>
                    <>
                      <Navbar />
                      <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/editor" element={<NoteEditor />} />
                        <Route path="/editor/:id" element={<NoteEditor />} />
                        <Route path="/note/:id" element={<NoteViewer />} />
                      </Routes>
                    </>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </Router>
      </NotesProvider>
    </AuthProvider>
  );
};

export default App;

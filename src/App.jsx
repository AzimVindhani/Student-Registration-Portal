import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import StudentList from "./pages/StudentList.jsx";
import StudentRegistration from "./pages/StudentRegistration.jsx";

function App() {
  const [students, setStudents] = useState([]);

  const handleAddStudent = (student) => {
    setStudents((currentStudents) => [
      ...currentStudents,
      {
        ...student,
        id: crypto.randomUUID()
      }
    ]);
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home totalStudents={students.length} />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/register"
            element={<StudentRegistration onAddStudent={handleAddStudent} />}
          />
          <Route
            path="/students"
            element={<StudentList students={students} />}
          />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

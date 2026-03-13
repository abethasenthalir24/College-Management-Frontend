import { useEffect, useState } from "react";

import Studentgrid from "./Components/Studentgrid";
import Student from "./Components/Student";

import Facultygrid from "./Faculty/Facultygrid";
import FacultyTable from "./Faculty/FacultyTable";

import "./Components/Regform.css";

export default function App() {

  const [module, setModule] = useState("student");
  const [view, setView] = useState("grid");

  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  // Fetch data
  useEffect(() => {

    if (module === "student") {

      fetch("http://localhost:8080/api/student")
        .then(res => res.json())
        .then(data => {
          setData(data);
          setFilteredData(data);
        });

    }

    if (module === "faculty") {

      fetch("http://localhost:8080/api/faculty")
        .then(res => res.json())
        .then(data => {
          setData(data);
          setFilteredData(data);
        });

    }

  }, [module]);



  // Search function
  const handleNameChange = (e) => {

    const value = e.target.value.toLowerCase();
    setSearch(value);

    const result = data.filter((val) =>
      val.name?.toLowerCase().includes(value)
    );

    setFilteredData(result);
  };



  return (
    <div>

      <h1>College Portal</h1>

      {/* Module Buttons */}

      <button onClick={() => setModule("student")}>Student</button>
      <button onClick={() => setModule("faculty")}>Faculty</button>


      {/* Search */}

      <br /><br />

      <input
        type="text"
        placeholder="Search name..."
        value={search}
        onChange={handleNameChange}
      />


      {/* View Buttons */}

      <br /><br />

      <button onClick={() => setView("grid")}>Grid</button>
      <button onClick={() => setView("table")}>Table</button>


      {/* Student Components */}

      {module === "student" && view === "grid" && (
        <Studentgrid data={filteredData} />
      )}

      {module === "student" && view === "table" && (
        <Student data={filteredData} />
      )}


      {/* Faculty Components */}

      {module === "faculty" && view === "grid" && (
        <Facultygrid data={filteredData} />
      )}

      {module === "faculty" && view === "table" && (
        <FacultyTable data={filteredData} />
      )}

    </div>
  );
}

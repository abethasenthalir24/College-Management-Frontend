import { useState } from "react";
import "./Regform.css";

export default function FacultyRegform() {

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const faculty = {
      name,
      department,
      designation,
      experience
    };

    console.log(faculty);

    // Clear form after submit
    setName("");
    setDepartment("");
    setDesignation("");
    setExperience("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Faculty Registration</h2>

      <input
        type="text"
        placeholder="Faculty Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <input
        type="text"
        placeholder="Designation"
        value={designation}
        onChange={(e) => setDesignation(e.target.value)}
      />

      <input
        type="text"
        placeholder="Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
      />

      <button type="submit">Submit</button>

    </form>
  );
}

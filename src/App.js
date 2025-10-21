import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [marks, setMarks] = useState("");
  const [editing, setEditing] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = { name, grade, marks };

    if (editing) {
      
      const updated = [...students];
      updated[currentIndex] = newStudent;
      setStudents(updated);
      setEditing(false);
      setCurrentIndex(null);
    } else {
      
      setStudents([...students, newStudent]);
    }

    
    setName("");
    setGrade("");
    setMarks("");
  };

  const handleEdit = (index) => {
    const s = students[index];
    setName(s.name);
    setGrade(s.grade);
    setMarks(s.marks);
    setEditing(true);
    setCurrentIndex(index);
  };

  const handleDelete = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="boxx">
    <div className="App">
      <h1>🏫 Student Record</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          required
        />
        <button type="submit">{editing ? "Update" : "Add"}</button>
      </form>

      {students.length === 0 ? (
        <p>No students yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>SI No</th>
              <th>Name</th>
              <th>Grade</th>
              <th>Marks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.grade}</td>
                <td>{s.marks}</td>
                <td>
                  <button onClick={() => handleEdit(i)} className="edit">✏️ Edit</button>
                  <button onClick={() => handleDelete(i)} 
                    className="delete">🗑 Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    </div>
  );
}

export default App;

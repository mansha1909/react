import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add new item
  const handleAdd = () => {
    if (name.trim() === "") return;
    if (editIndex !== null) {
      // Update existing
      const updated = [...data];
      updated[editIndex] = name;
      setData(updated);
      setEditIndex(null);
    } else {
      // Add new
      setData([...data, name]);
    }
    setName("");
  };

  // Edit item
  const handleEdit = (index) => {
    setName(data[index]);
    setEditIndex(index);
  };

  // Delete item
  const handleDelete = (index) => {
    const filtered = data.filter((_, i) => i !== index);
    setData(filtered);
  };

  return (
    <>
      <h1>Simple CRUD App</h1>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAdd}>{editIndex !== null ? "Update" : "Add"}</button>

      <ul>
        {data.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button onClick={() => handleEdit(index)}>Edit</button>{" "}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
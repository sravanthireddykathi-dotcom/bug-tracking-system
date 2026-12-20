import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const API = "http://localhost:5000/api/bugs";

  const [bugs, setBugs] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchBugs = async () => {
    try {
      const response = await axios.get(API);
      setBugs(response.data.data);
    } catch (error) {
      console.log("Error fetching bugs:", error);
    }
  };

  useEffect(() => {
    fetchBugs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please enter title and description");
      return;
    }

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, {
          title,
          description,
          priority
        });
        setEditId(null);
      } else {
        await axios.post(API, {
          title,
          description,
          priority
        });
      }

      setTitle("");
      setDescription("");
      setPriority("Medium");
      fetchBugs();
    } catch (error) {
      alert("Something went wrong");
    }
  };

  const editBug = (bug) => {
    setEditId(bug._id);
    setTitle(bug.title);
    setDescription(bug.description);
    setPriority(bug.priority);
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/${id}`, { status });
      fetchBugs();
    } catch (error) {
      alert("Unable to update status");
    }
  };

  const deleteBug = async (id) => {
    if (window.confirm("Are you sure you want to delete this bug?")) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchBugs();
      } catch (error) {
        alert("Unable to delete bug");
      }
    }
  };

  const filteredBugs = bugs.filter((bug) =>
    bug.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Bug Tracking System</h1>

      <form className="bug-form" onSubmit={handleSubmit}>
        <h2>{editId ? "Edit Bug" : "Add New Bug"}</h2>

        <input
          type="text"
          placeholder="Enter bug title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter bug description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button type="submit">
          {editId ? "Update Bug" : "Add Bug"}
        </button>
      </form>

      <input
        type="text"
        placeholder="Search bugs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>All Bugs ({filteredBugs.length})</h2>

      {filteredBugs.map((bug) => (
        <div className="bug-card" key={bug._id}>
          <h3>{bug.title}</h3>
          <p>{bug.description}</p>
          <p>Priority: {bug.priority}</p>
          <p>Status: {bug.status}</p>

          <select
            value={bug.status}
            onChange={(e) =>
              updateStatus(bug._id, e.target.value)
            }
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Closed</option>
          </select>

          <button type="button" onClick={() => editBug(bug)}>
            Edit
          </button>

          <button type="button" onClick={() => deleteBug(bug._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;

// Edit a bug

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

  // Fetch all bugs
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

  // Add a new bug
  const addBug = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(API, {
        title,
        description,
        priority,
      });

      alert("Bug added successfully!");

      setTitle("");
      setDescription("");
      setPriority("Medium");

      fetchBugs();
    } catch (error) {
      console.log(error);
      alert("Failed to add bug");
    }
  };

  // Edit a bug
  const editBug = async (bug) => {
    const newTitle = prompt("Enter new title:", bug.title);

    if (newTitle === null || !newTitle.trim()) return;

    const newDescription = prompt(
      "Enter new description:",
      bug.description
    );

    if (newDescription === null || !newDescription.trim()) return;

    try {
      await axios.put(`${API}/${bug._id}`, {
        title: newTitle.trim(),
        description: newDescription.trim(),
        priority: bug.priority,
        status: bug.status,
      });

      await fetchBugs();
      alert("Bug updated successfully!");
    } catch (error) {
      console.log(error);
      alert("Edit failed");
    }
  };

  // Change bug status
  const updateStatus = async (id, currentStatus) => {
    const newStatus =
      currentStatus === "Open" ? "Closed" : "Open";

    try {
      await axios.put(`${API}/${id}`, {
        status: newStatus,
      });

      fetchBugs();
    } catch (error) {
      console.log(error);
      alert("Status update failed");
    }
  };

  // Delete a bug
  const deleteBug = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bug?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      fetchBugs();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  // Search bugs
  const filteredBugs = bugs.filter((bug) =>
    bug.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Bug Tracker System</h1>
      <p>Manage and track your software bugs</p>

      <form onSubmit={addBug} className="bug-form">
        <input
          type="text"
          placeholder="Bug Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Bug Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button type="submit">Add Bug</button>
      </form>

      <input
        type="text"
        placeholder="Search bugs by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Reported Bugs ({filteredBugs.length})</h2>

      {filteredBugs.length === 0 ? (
        <p>No bugs found.</p>
      ) : (
        filteredBugs.map((bug) => (
          <div className="bug-card" key={bug._id}>
            <h3>{bug.title}</h3>
            <p>{bug.description}</p>
            <p>Priority: {bug.priority}</p>
            <p>Status: {bug.status}</p>

            <button onClick={() => editBug(bug)}>
              Edit Bug
            </button>

            <button
              onClick={() =>
                updateStatus(bug._id, bug.status)
              }
            >
              Change Status
            </button>

            <button onClick={() => deleteBug(bug._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";
import "./App.css"

const API_URL = "http://localhost:3000/alerts";

function App() {
  const [alerts, setAlerts] = useState([]);
  const [form, setForm] = useState({
    country: "",
    city: "",
    visaType: "Tourist",
  });

  // fetch all alerts
  const fetchAlerts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setAlerts(data);
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  // create alert
  const createAlert = async () => {
    if (!form.country || !form.city) {
      alert("All fields required");
      return;
    }

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ country: "", city: "", visaType: "Tourist" });
    fetchAlerts();
  };

  // update status
  const updateStatus = async (id, status) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchAlerts();
  };

  // delete alert
  const deleteAlert = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchAlerts();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Visa Slot Alerts</h2>

      <div>
        <input
          placeholder="Country"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
        />
        <input
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <select
          value={form.visaType}
          onChange={(e) => setForm({ ...form, visaType: e.target.value })}
        >
          <option>Tourist</option>
          <option>Business</option>
          <option>Student</option>
        </select>

        <button onClick={createAlert}>Create Alert</button>
      </div>

      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Country</th>
            <th>City</th>
            <th>Visa</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a) => (
            <tr key={a.id}>
              <td>{a.country}</td>
              <td>{a.city}</td>
              <td>{a.visaType}</td>
              <td>{a.status}</td>
              <td>
                <button onClick={() => updateStatus(a.id, "Booked")}>
                  Book
                </button>
                <button onClick={() => updateStatus(a.id, "Expired")}>
                  Expire
                </button>
                <button onClick={() => deleteAlert(a.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

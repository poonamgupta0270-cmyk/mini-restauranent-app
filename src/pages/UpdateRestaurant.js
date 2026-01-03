import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getData, saveData } from "../utils/storage";

export default function UpdateRestaurant() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = getData();

  const restaurant = data.find(r => r.restaurantID === Number(id));

  const [form, setForm] = useState({ ...restaurant });

  const handleUpdate = () => {
    if (!form.restaurantName) return alert("Empty form not allowed");

    if (!window.confirm("Are you sure you want to update?")) return;

    const updated = data.map(r =>
      r.restaurantID === form.restaurantID ? form : r
    );

    saveData(updated);
    alert("Updated Successfully");
    navigate("/admin/dashboard");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Update Restaurant</h2>

      <input
        value={form.restaurantName}
        onChange={e =>
          setForm({ ...form, restaurantName: e.target.value })
        }
      />

      <select
        value={form.type}
        onChange={e => setForm({ ...form, type: e.target.value })}
      >
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

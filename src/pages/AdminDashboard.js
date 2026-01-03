import { useState } from "react";
import { getData, saveData } from "../utils/storage";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(getData());

  const [form, setForm] = useState({
    restaurantName: "",
    address: "",
    type: "Rajasthani",
    parkingLot: "true"
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [parkingFilter, setParkingFilter] = useState("");

  const addRestaurant = () => {
    if (!form.restaurantName || !form.address)
      return alert("Fill all fields");

    const newRes = {
      restaurantID: Date.now(),
      ...form,
      parkingLot: form.parkingLot === "true",
      image:
        "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
    };

    const updated = [...data, newRes];
    saveData(updated);
    setData(updated);
    alert("Restaurant Added");

    setForm({
      restaurantName: "",
      address: "",
      type: "Rajasthani",
      parkingLot: "true"
    });
  };

  const deleteRes = id => {
    if (!window.confirm("Delete restaurant?")) return;
    const updated = data.filter(r => r.restaurantID !== id);
    saveData(updated);
    setData(updated);
    alert("Deleted");
  };

  const filtered = data.filter(r =>
    (r.restaurantName + r.address)
      .toLowerCase()
      .includes(search.toLowerCase()) &&
    (typeFilter ? r.type === typeFilter : true) &&
    (parkingFilter
      ? r.parkingLot === (parkingFilter === "true")
      : true)
  );

  return (
    <div className="container">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <h4>Add Restaurant</h4>

        <input
          placeholder="Restaurant Name"
          value={form.restaurantName}
          onChange={e =>
            setForm({ ...form, restaurantName: e.target.value })
          }
        />

        <input
          placeholder="Address"
          value={form.address}
          onChange={e =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <select
          value={form.type}
          onChange={e =>
            setForm({ ...form, type: e.target.value })
          }
        >
          <option>Rajasthani</option>
          <option>Gujarati</option>
          <option>Mughlai</option>
          <option>Jain</option>
          <option>Thai</option>
          <option>North Indian</option>
          <option>South Indian</option>
        </select>

        <select
          value={form.parkingLot}
          onChange={e =>
            setForm({ ...form, parkingLot: e.target.value })
          }
        >
          <option value="true">Parking Yes</option>
          <option value="false">Parking No</option>
        </select>

        <button onClick={addRestaurant}>Add Restaurant</button>
      </div>

      {/* RIGHT SIDE */}
      <div className="main">
        <h3>Admin Dashboard</h3>

        <Navbar
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          parkingFilter={parkingFilter}
          setParkingFilter={setParkingFilter}
        />

        <div className="card-grid">
          {filtered.map(r => (
            <div key={r.restaurantID} className="card">
              <img src={r.image} />
              <h4>{r.restaurantName}</h4>
              <p>{r.address}</p>
              <p>{r.type}</p>
              <p>Parking: {r.parkingLot ? "Yes" : "No"}</p>

              <button
                onClick={() =>
                  navigate(`/admin/restaurants/update/${r.restaurantID}`)
                }
              >
                Update
              </button>
              <button onClick={() => deleteRes(r.restaurantID)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

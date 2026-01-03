import { useState } from "react";
import { getData } from "../utils/storage";
import Navbar from "../components/Navbar";

export default function CustomerDashboard() {
  const data = getData();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [parkingFilter, setParkingFilter] = useState("");

  const filtered = data.filter(r => {
    return (
      (r.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
        r.address.toLowerCase().includes(search.toLowerCase())) &&
      (typeFilter ? r.type === typeFilter : true) &&
      (parkingFilter
        ? r.parkingLot === (parkingFilter === "true")
        : true)
    );
  });

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        parkingFilter={parkingFilter}
        setParkingFilter={setParkingFilter}
      />

      <div style={{ padding: 20 }}>
        <h2>Customer Dashboard</h2>

        {filtered.map(r => (
          <div key={r.restaurantID}>
            <img src={r.image} width="150" />
            <h4>{r.restaurantName}</h4>
            <p>{r.address}</p>
            <p>{r.type}</p>
          </div>
        ))}
      </div>
    </>
  );
}

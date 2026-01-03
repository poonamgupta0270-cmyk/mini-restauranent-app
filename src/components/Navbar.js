import { useContext, useRef, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  parkingFilter,
  setParkingFilter
}) {
  const { logout } = useContext(AuthContext);
  const searchRef = useRef();

  useEffect(() => {
    searchRef.current.focus();
  }, []);

  return (
    <div style={{ padding: 10, borderBottom: "1px solid gray" }}>
      <input
        ref={searchRef}
        placeholder="Search name or address"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
        <option value="">All Types</option>
        <option value="Rajasthani">Rajasthani</option>
        <option value="Gujarati">Gujarati</option>
        <option value="Mughlai">Mughlai</option>
        <option value="Jain">Jain</option>
        <option value="Thai">Thai</option>
        <option value="North Indian">North Indian</option>
        <option value="South Indian">South Indian</option>
      </select>

      <select
        value={parkingFilter}
        onChange={e => setParkingFilter(e.target.value)}
      >
        <option value="">All Parking</option>
        <option value="true">Parking</option>
        <option value="false">No Parking</option>
      </select>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

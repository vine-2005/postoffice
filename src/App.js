import React, { useState } from "react";

function PincodeSearch() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (pincode.length !== 6) {
      setError("Please enter a valid 6 digit pincode");
      setData([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
      const result = await response.json();

      if (result[0].Status === "Error") {
        setError("Invalid Pincode");
        setData([]);
      } else {
        setData(result[0].PostOffice);
      }

    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h2>Pincode Search</h2>

      <div className="search-box">
        <input
          type="number"
          placeholder="Enter Pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {data.length > 0 && (
        <div className="result-box">
          {data.map((office, index) => (
            <div className="card" key={index}>
              <h3>{office.Name}</h3>
              <p>District: {office.District}</p>
              <p>State: {office.State}</p>
              <p>Branch Type: {office.BranchType}</p>
              <p>Delivery Status: {office.DeliveryStatus}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PincodeSearch;

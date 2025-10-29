import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const [geoData, setGeoData] = useState(null);
  const [ip, setIp] = useState("");
  const [errors, setErrors] = useState("");
  const navigate = useNavigate();

  const fetchUserGeoData = async () => {
    try {
      const res = await fetch("https://ipinfo.io/geo");
      if (!res.ok) throw new Error("Failed to fetch geo data");
      const data = await res.json();
      setGeoData(data);
    } catch (err) {
      console.error(err);
      setErrors("Unable to fetch your geolocation.");
    }
  };

  const fetchSearchGeoData = async (ip) => {
    try {
      const ipRegex = /^(?:\d{1,3}\.){3}\d{1,3}$/;
      if (!ipRegex.test(ip)) {
        setErrors("Please enter a valid IP address.");
        return;
      }

      const res = await fetch(`https://ipinfo.io/${ip}/geo`);
      if (!res.ok) throw new Error("Failed to fetcch IP info");

      const data = await res.json();
      setGeoData(data);
      setErrors("");
    } catch (err) {
      console.error(err);
      setErrors("Could not find geolocation for this IP.");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    } else {
      fetchUserGeoData();
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!geoData) {
    return <p className="text-white text-center mt-10">Loading...</p>;
  }

  return (
    <div className="bg-neutral-800 h-screen text-white">
      <nav className="bg-yellow-500 h-20 p-5">
        <div className="flex justify-end">
          <button
            onClick={handleLogout}
            className="font-semibold text-white bg-neutral-800 p-2 px-5 rounded-md hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="p-5 max-w-xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Your IP & Geolocation</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchSearchGeoData(ip);
          }}
          className="flex gap-2 mb-4"
        >
          <input
            type="text"
            placeholder="Enter IP address"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            className="flex-1 p-2 rounded text-black bg-white"
          />
          <button
            type="submit"
            className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 cursor-pointer"
          >
            Search
          </button>
        </form>

        {errors && <p className="text-red-500 mb-3">{errors}</p>}

        <div className="space-y-1 bg-neutral-700 p-4 rounded-lg shadow-lg">
          <p>
            IP: <strong>{geoData.ip}</strong>
          </p>
          <p>
            Hostname: <strong>{geoData.hostname || "N/A"}</strong>
          </p>
          <p>
            Region: <strong>{geoData.region || "N/A"}</strong>
          </p>
          <p>
            Country: <strong>{geoData.country || "N/A"}</strong>
          </p>
          <p>
            Location: <strong>{geoData.loc || "N/A"}</strong>
          </p>
          <p>
            Org: <strong>{geoData.org || "N/A"}</strong>
          </p>
          <p>
            Postal: <strong>{geoData.postal || "N/A"}</strong>
          </p>
          <p>
            Timezone: <strong>{geoData.timezone || "N/A"}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

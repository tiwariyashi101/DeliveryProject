// LocationPage.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import locationImage from "./image/locationimage.jpeg";

const LocationPage = () => {
  const [searchAddress, setSearchAddress] = useState("");
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [coords, setCoords] = useState(null);
  const [resolvedAddress, setResolvedAddress] = useState("");
  const navigate = useNavigate();
  const redirectTimeoutRef = useRef(null);

  const handleSearchChange = (event) => {
    setSearchAddress(event.target.value);
  };

  useEffect(() => {
    // cleanup on unmount: clear any pending redirect timeout
    return () => {
      if (redirectTimeoutRef.current) {
        clearTimeout(redirectTimeoutRef.current);
      }
    };
  }, []);

  const handleEnableLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        setLocationEnabled(true);

        // OpenStreetMap Nominatim API to reverse geocode coordinates
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          const address = data.display_name || "Address not found";
          setResolvedAddress(address);

          // save to localStorage so Navbar can read it
          localStorage.setItem("userAddress", address);

          // dispatch a custom event so Navbar (same window) updates immediately
          window.dispatchEvent(
            new CustomEvent("addressUpdated", { detail: address })
          );

          // redirect to home after 5 seconds
          redirectTimeoutRef.current = setTimeout(() => {
            navigate("/");
          }, 2000);
        } catch (error) {
          console.error("Error fetching location:", error);
          setResolvedAddress("Unable to fetch address");
          alert("Unable to fetch address. Please try again.");
        }
      },
      (error) => {
        console.error(error);
        alert("Permission denied or unable to fetch location.");
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
      <div className="bg-white rounded-xl shadow-lg w-11/12 max-w-md p-6 box-border">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h3 className="m-0 text-xl font-semibold text-gray-800">
            Your Location
          </h3>
          <button
            onClick={() => navigate("/")}
            className="bg-transparent border-none text-3xl text-gray-500 cursor-pointer p-0 leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        {/* Search input */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search a new address"
            value={searchAddress}
            onChange={handleSearchChange}
            className="w-full py-3 pl-10 pr-3 border border-gray-300 rounded-lg text-base outline-none focus:border-purple-600"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            🔍
          </span>
        </div>

        {/* Enable location / Success message */}
        {!locationEnabled ? (
          <div className="flex items-center justify-between bg-pink-100 rounded-lg p-4 mb-6">
            <div className="flex flex-col">
              <div className="flex items-center mb-1">
                <span className="text-pink-600 text-xl mr-2">📍</span>
                <span className="font-bold text-gray-800 text-lg">
                  Use My Current Location
                </span>
              </div>
              <p className="m-0 text-sm text-gray-600">
                Enable your current location for better services.
              </p>
            </div>
            <button
              className="bg-purple-600 text-white border-none rounded-md py-2.5 px-4 text-base cursor-pointer transition duration-300 hover:bg-purple-800"
              onClick={handleEnableLocation}
            >
              Enable
            </button>
          </div>
        ) : (
          <div className="bg-green-100 rounded-lg p-4 mb-6 text-center text-green-700 font-bold">
            <p className="m-0">Your current location is enabled.</p>
            {coords && (
              <p className="text-sm mt-1 text-gray-700">
                Latitude: {coords.latitude.toFixed(5)}, Longitude:{" "}
                {coords.longitude.toFixed(5)}
              </p>
            )}
            {resolvedAddress && (
              <>
                <p className="text-sm mt-1 text-gray-700">
                  Address: {resolvedAddress}
                </p>
                <p className="text-xs mt-1 text-gray-600">
                  You will be redirected to Home in 2 seconds...
                </p>
              </>
            )}
          </div>
        )}

        {/* Map / illustration */}
        <div className="flex justify-center pt-5">
          <img
            src={locationImage}
            alt="Location Map"
            className="max-w-full h-auto rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default LocationPage;

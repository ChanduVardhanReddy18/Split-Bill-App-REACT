import React, { useState, useRef, useEffect } from "react";
import Profileimg from "../assets/me.jpg"; // adjust path if necessary

export default function Navbar() {
  const [showProfile, setShowProfile] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav
      className="navbar navbar-dark bg-primary px-3"
      style={{
        height: "50px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: 0,
        paddingBottom: 0,
        position: "relative",
      }}
    >
      <span className="text-white fw-semibold" style={{ fontSize: "1.1rem" }}>
        💰 Split Bill App
      </span>

      {/* wrap clickable/profile + dropdown in one ref container */}
      <div ref={containerRef} style={{ position: "relative" }}>
        <div
          className="d-flex align-items-center"
          style={{ gap: "8px", lineHeight: 1, cursor: "pointer" }}
          onClick={() => setShowProfile((s) => !s)}
        >
          <span
            className="text-white fw-semibold"
            style={{ fontSize: "0.95rem", marginTop: "2px" }}
          >
            Chandu Vardhan
          </span>
          <img
            src={Profileimg}
            alt="Profile"
            className="rounded-circle border border-light"
            style={{ width: 28, height: 28, objectFit: "cover" }}
          />
        </div>

        {showProfile && (
          <div
            className="card position-absolute end-0 mt-2 shadow"
            style={{
              width: 230,
              top: 50,
              zIndex: 1000,
              borderRadius: 10,
              right: 12,
            }}
          >
            <div className="card-body py-2">
              <h6 className="card-title mb-2 text-center fw-bold">👤 Chandu Vardhan</h6>
              <p className="mb-1 text-center" style={{ fontSize: "0.9rem" }}>
                📧 chanduvardhanreddy1@gmail.com
              </p>
              <p className="mb-2 text-center" style={{ fontSize: "0.9rem" }}>
                📞 7729935011
              </p>
              <div className="text-center">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setShowProfile(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

import React, { useEffect, useState } from "react";

export default function Alert({ message, setAllowed, allowed }) {
  const [show, setShow] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (allowed === null) {
      // Page load par show
      setShow(true);
      setClosing(false);
    } else {
      // Jab Allow/Block click hoga -> fade out karke band hoga
      setClosing(true);
      setTimeout(() => {
        setShow(false);
        setClosing(false);
      }, 500); // fade-out duration
    }
  }, [allowed]);

  if (!show) return null;

  return (
    <>
      <div className={`alert-bar ${closing ? "fade-out" : "slide-down"}`}>
        {/* Alert message */}
        <div style={{ fontSize: "18px", marginBottom: "12px" }}>
          {message || "This site requires your permission"}
        </div>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
          }}
        >
          <button
            onClick={() => setAllowed(true)}
            style={{
              padding: "10px 20px",
              width: "120px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Allow
          </button>
          <button
            onClick={() => setAllowed(false)}
            style={{
              padding: "10px 20px",
              width: "120px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Block
          </button>
        </div>
      </div>

      {/* ✅ Animation CSS */}
      <style>{`
        .alert-bar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;
          background-color: #0c1929ff;
          color: white;
          padding: 20px;
          text-align: center;
          font-weight: bold;
          box-shadow: 0px 4px 10px rgba(0,0,0,0.3);
        }

        .slide-down {
          animation: slideDown 0.6s ease-out forwards;
        }

        .fade-out {
          animation: fadeOut 0.5s ease forwards;
        }

        @keyframes slideDown {
          0% { transform: translateY(-100%); opacity: 0; }
          60% { transform: translateY(15px); opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); }
          to { opacity: 0; transform: translateY(-20px); }
        }
      `}</style>
    </>
  );
}

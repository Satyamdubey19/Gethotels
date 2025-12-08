import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./bookingForm.css";

const BookingForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pending, setPending] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [idPreview, setIdPreview] = useState(null);
  const [idFileName, setIdFileName] = useState("");

  useEffect(() => {
    if (location.state?.payload) {
      const payload = location.state.payload;
      console.log("---payeload----------", payload);
      setPending(payload);
      return;
    }
  }, []);

  const handleNext = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert("Please fill name, email and phone.");
      return;
    }
    if (!idPreview) {
      alert("Please upload an ID (image or PDF).");
      return;
    }
    const completePayload = {
      ...pending,
      user: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
      },
      idFile: {
        name: idFileName,
        data: idPreview,
      },
      timestamp: new Date().toISOString(),
    };
    console.log("--------completepayload-------", completePayload);
    navigate("/paymentPage", {
      state: {
        payload: completePayload,
      },
    });
  };

  // useEffect(() => {
  //   // const raw = localStorage.getItem("pendingCarBooking");
  //   // if (!raw) {
  //   //   navigate("/carRental");
  //   //   return;
  //   // }
  //   try {
  //     const parsed = JSON.parse(raw);
  //     setPending(parsed);
  //     if (parsed.user) {
  //       setName(parsed.user.name || "");
  //       setEmail(parsed.user.email || "");
  //       setPhone(parsed.user.phone || "");
  //       if (parsed.idFile) {
  //         setIdPreview(parsed.idFile.data || null);
  //         setIdFileName(parsed.idFile.name || "");
  //       }
  //     }
  //   } catch (e) {
  //     console.error("Failed to parse pendingCarBooking", e);
  //     // navigate("/paymentPage");
  //   }
  // }, [navigate]);

  if (!pending) return null;

  const onFileChange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setIdFileName(f.name);

    const base64 = await new Promise((res, rej) => {
      const reader = new FileReader();
      reader.onload = () => res(reader.result);
      reader.onerror = () => rej("file read error");
      reader.readAsDataURL(f);
    });

    setIdPreview(base64);

    const updated = {
      ...pending,
      user: { name, email, phone },
      idFile: { name: f.name, data: base64 },
    };
    localStorage.setItem("pendingCarBooking", JSON.stringify(updated));
    setPending(updated);
  };

  const handleProceed = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert("Please fill name, email and phone.");
      return;
    }
    if (!idPreview) {
      alert("Please upload an ID (image or PDF).");
      return;
    }

    const updated = {
      ...pending,
      user: { name, email, phone },
      idFile: { name: idFileName, data: idPreview },
    };
    localStorage.setItem("pendingCarBooking", JSON.stringify(updated));
    navigate("/payment");
  };

  const { vehicle, bookingDetails } = pending;

  return (
    <div className="booking-wrap">
      <div className="booking-container">
        <div className="booking-left">
          <div className="booking-card">
            <img
              className="vehicle-thumb"
              src={vehicle?.image}
              alt={vehicle?.name}
            />
            <h2 className="vehicle-name">{vehicle?.name}</h2>
            <p className="vehicle-price">₹{vehicle?.price} / day</p>

            <div className="booking-summary">
              <div>
                <strong>From:</strong> {bookingDetails?.fromDate || "—"}
              </div>
              <div>
                <strong>To:</strong> {bookingDetails?.toDate || "—"}
              </div>
              <div>
                <strong>Drop:</strong> {bookingDetails?.dropLocation || "—"}
              </div>
            </div>
          </div>

          <div className="instructions">
            <h3>Important</h3>
            <p>
              Make sure the uploaded ID is clear and matches your name. We
              recommend using a government-issued ID.
            </p>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleProceed}>
          <h3>Renter Details</h3>

          <label className="label">Full name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
            placeholder="John Doe"
          />

          <label className="label">Email address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            placeholder="you@example.com"
          />

          <label className="label">Phone number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input"
            placeholder="+91 9XXXXXXXXX"
          />

          <label className="label">Upload ID (image / PDF)</label>
          <input
            type="file"
            accept="image/*,application/pdf"
            onChange={onFileChange}
            className="file-input"
          />

          {idPreview && (
            <div className="id-preview">
              {idPreview.startsWith("data:image") ? (
                <img src={idPreview} alt="ID preview" />
              ) : (
                <a href={idPreview} target="_blank" rel="noreferrer">
                  Open uploaded file
                </a>
              )}
            </div>
          )}

          <div className="form-actions">
            <button type="submit" className="btn primary">
              Proceed to Payment
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;

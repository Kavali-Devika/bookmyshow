import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createBooking, payForBooking } from "../api/bookingsApi";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, formatTime } from "../utils/formatDate";

const PAYMENT_METHODS = [
  { id: "UPI",    label: "UPI",                   desc: "Google Pay · PhonePe · Paytm", icon: (
    <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center text-purple-400 text-xl">₹</div>
  )},
  { id: "Card",   label: "Credit / Debit Card",   desc: "Visa · Mastercard · RuPay",    icon: (
    <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center text-blue-400 text-xl">💳</div>
  )},
  { id: "Wallet", label: "Wallet",                desc: "Paytm Wallet · Amazon Pay",    icon: (
    <div className="w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center text-green-400 text-xl">👛</div>
  )},
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [intent, setIntent]               = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("bookingIntent");
    if (!raw) { navigate("/movies"); return; }
    setIntent(JSON.parse(raw));
  }, [navigate]);

  if (!intent) return null;

  const { showId, showInfo, selectedSeats, subtotal, convenienceFee, total } = intent;

  const handlePay = async () => {
    setError(""); setLoading(true);
    try {
      const { data: booking } = await createBooking({ show_id: showId, seat_ids: selectedSeats.map((s) => s.id) });
      const { data: result }  = await payForBooking({ booking_id: booking.id, payment_method: paymentMethod, amount: total });
      sessionStorage.removeItem("bookingIntent");
      navigate(`/confirmation/${result.booking.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || "Payment failed. Please try again.");
    } finally { setLoading(false); }
  };

  const byCategory = selectedSeats.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-bms-bg">
      {/* Page header */}
      <div className="bg-bms-nav border-b border-[#444]">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={() => window.history.back()} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <p className="text-white font-bold text-sm">{showInfo.movie_title}</p>
            <p className="text-gray-400 text-xs">{showInfo.theater_name} · {formatDate(showInfo.start_time)}, {formatTime(showInfo.start_time)}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8 text-sm">
          {["Seats", "Payment", "Confirmation"].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 ${i <= 1 ? "text-bms-red font-semibold" : "text-bms-subtle"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                  i < 1 ? "bg-bms-red border-bms-red text-white" :
                  i === 1 ? "border-bms-red text-bms-red" :
                  "border-bms-border text-bms-subtle"
                }`}>
                  {i < 1 ? "✓" : i + 1}
                </div>
                {step}
              </div>
              {i < 2 && <div className="w-8 h-px bg-bms-border" />}
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* LEFT: Payment methods */}
          <div className="flex-1">
            <h2 className="text-bms-text font-bold text-base mb-4">Choose Payment Method</h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <button key={method.id} onClick={() => setPaymentMethod(method.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border transition ${
                    paymentMethod === method.id
                      ? "border-bms-red bg-bms-red/5"
                      : "border-bms-border bg-bms-card hover:border-bms-muted"
                  }`}>
                  {method.icon}
                  <div className="flex-1 text-left">
                    <p className="text-bms-text font-semibold text-sm">{method.label}</p>
                    <p className="text-bms-muted text-xs mt-0.5">{method.desc}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    paymentMethod === method.id ? "border-bms-red" : "border-bms-border"
                  }`}>
                    {paymentMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-bms-red" />}
                  </div>
                </button>
              ))}
            </div>

            {error && (
              <div className="mt-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}
            <p className="text-bms-subtle text-xs mt-5 flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Demo app — no real payment processed
            </p>
          </div>

          {/* RIGHT: Order summary */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-bms-card border border-bms-border rounded-2xl overflow-hidden">
              <div className="bg-bms-red px-5 py-4">
                <p className="text-white font-bold leading-tight">{showInfo.movie_title}</p>
                <p className="text-red-200 text-xs mt-1">{showInfo.theater_name} · {showInfo.screen_name}</p>
                <p className="text-red-200 text-xs mt-0.5">{formatDate(showInfo.start_time)} · {formatTime(showInfo.start_time)}</p>
              </div>

              <div className="p-5 space-y-4">
                {/* Seats by category */}
                <div className="space-y-3">
                  {Object.entries(byCategory).map(([cat, seats]) => (
                    <div key={cat} className="flex justify-between items-start">
                      <div>
                        <p className="text-bms-text text-sm font-medium">{cat}</p>
                        <p className="text-bms-muted text-xs mt-0.5">{seats.map((s) => `${s.row_label}${s.seat_number}`).join(", ")}</p>
                      </div>
                      <p className="text-bms-text text-sm font-medium">{formatCurrency(seats[0].price)} × {seats.length}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-bms-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-bms-muted">Subtotal</span>
                    <span className="text-bms-text">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-bms-muted">Convenience fee</span>
                    <span className="text-bms-text">{formatCurrency(convenienceFee)}</span>
                  </div>
                  <div className="flex justify-between font-bold border-t border-bms-border pt-2 mt-1">
                    <span className="text-bms-text">Total</span>
                    <span className="text-bms-red text-lg">{formatCurrency(total)}</span>
                  </div>
                </div>

                <button onClick={handlePay} disabled={loading}
                  className="w-full bg-bms-red hover:bg-[#e0304f] disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition text-base">
                  {loading ? "Processing…" : `Pay ${formatCurrency(total)}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

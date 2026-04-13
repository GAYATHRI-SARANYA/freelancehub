import { useEffect, useState } from "react";

import SectionCard from "../../components/SectionCard";
import api from "../../lib/api";
import { useAuth } from "../auth/AuthContext";

const initialPayment = {
  jobId: "",
  freelancerId: "",
  amount: 5000,
};

export default function PaymentsPage() {
  const { user } = useAuth();
  const [paymentForm, setPaymentForm] = useState(initialPayment);
  const [applications, setApplications] = useState([]);
  const [payments, setPayments] = useState([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    const [paymentsResponse, applicationsResponse] = await Promise.all([
      api.get("/payments"),
      api.get("/applications").catch(() => ({ data: { data: { applications: [] } } })),
    ]);

    setPayments(paymentsResponse.data.data.payments);
    setApplications(applicationsResponse.data.data.applications);
  };

  useEffect(() => {
    loadData();
  }, []);

  const launchRazorpay = async (event) => {
    event.preventDefault();
    setError("");
    const response = await api.post("/payments/create-order", {
      ...paymentForm,
      amount: Number(paymentForm.amount),
    });

    const order = response.data.data.order;

    if (!window.Razorpay) {
      setStatus(`Order created: ${order.id}. Razorpay script not loaded, so using API-only mode.`);
      loadData();
      return;
    }

    const razorpay = new window.Razorpay({
      key: order.key,
      amount: order.amount,
      currency: order.currency,
      name: "FreelanceHub",
      description: "Milestone payment",
      order_id: order.id,
      handler: async function handlePayment(result) {
        await api.post("/payments/verify", {
          paymentId: result.razorpay_payment_id,
          orderId: result.razorpay_order_id,
          signature: result.razorpay_signature,
        });
        setStatus("Payment verified and wallet updated.");
        loadData();
      },
      theme: {
        color: "#f97316",
      },
    });

    razorpay.open();
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onerror = () => {
      setError("Razorpay checkout script could not be loaded. API-only mode is still available.");
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="page-grid">
      {user?.role === "client" ? (
        <SectionCard title="Release a Payment" subtitle="Razorpay">
          <form className="stack" onSubmit={launchRazorpay}>
            <select
              value={
                paymentForm.jobId && paymentForm.freelancerId
                  ? `${paymentForm.jobId}:${paymentForm.freelancerId}`
                  : ""
              }
              onChange={(event) => {
                const selected = applications.find(
                  (application) =>
                    `${application.job?._id}:${application.freelancer?._id}` === event.target.value
                );

                if (!selected) {
                  setPaymentForm(initialPayment);
                  return;
                }

                setPaymentForm({
                  jobId: selected.job?._id || "",
                  freelancerId: selected.freelancer?._id || "",
                  amount: selected.proposedBudget || initialPayment.amount,
                });
              }}
            >
              <option value="">Select an application</option>
              {applications.map((application) => (
                <option
                  key={application._id}
                  value={`${application.job?._id}:${application.freelancer?._id}`}
                >
                  {application.job?.title} - {application.freelancer?.name}
                </option>
              ))}
            </select>
            <input
              placeholder="Amount in INR"
              type="number"
              value={paymentForm.amount}
              onChange={(event) => setPaymentForm({ ...paymentForm, amount: event.target.value })}
            />
            <button className="primary-button" type="submit">
              Create Razorpay order
            </button>
          </form>
        </SectionCard>
      ) : null}

      <SectionCard title="Payment Notes" subtitle="Ops">
        <p>
          Use real Razorpay keys in the backend environment to enable live signature validation.
          Without them, the backend falls back to a safe mock order for local development.
        </p>
        {status ? <p className="success-banner">{status}</p> : null}
        {error ? <p className="error-text">{error}</p> : null}
      </SectionCard>

      <SectionCard title="Payment History" subtitle="Ledger">
        <div className="stack">
          {payments.length ? (
            payments.map((payment) => (
              <article key={payment._id} className="item-card">
                <div>
                  <h3>{payment.job?.title || "Milestone payment"}</h3>
                  <p>
                    {user?.role === "client"
                      ? payment.freelancer?.name || "Freelancer"
                      : payment.client?.company || payment.client?.name || "Client"}
                  </p>
                  <small>Status: {payment.status}</small>
                </div>
                <strong>Rs. {payment.amount}</strong>
              </article>
            ))
          ) : (
            <p>No payments yet.</p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}

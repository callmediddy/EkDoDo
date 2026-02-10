"use client";

import { useMemo, useState } from "react";

const defaultState = {
  fullName: "",
  phone: "",
  email: "",
  intent: "buy",
  propertyType: "residential",
  budget: "",
  locality: "",
  message: ""
};

export default function LeadForm() {
  const [formState, setFormState] = useState(defaultState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91XXXXXXXXXX";

  const whatsappLink = useMemo(() => {
    const intentLabel =
      formState.intent === "buy"
        ? "Buying"
        : formState.intent === "sell"
        ? "Selling"
        : "Renting";
    const text = `Hi 122 Estates, I'm ${intentLabel.toLowerCase()} a ${formState.propertyType} property in Gurgaon. Budget: ${formState.budget || "N/A"}. Locality: ${formState.locality || "Open"}.`; 
    const encoded = encodeURIComponent(text);
    const normalized = whatsappNumber.replace(/[^\d]/g, "");
    return `https://wa.me/${normalized}?text=${encoded}`;
  }, [formState, whatsappNumber]);

  const updateField = (key: keyof typeof defaultState, value: string) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formState,
          source: "website"
        })
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.error || "Unable to submit lead.");
      }

      setStatus("success");
      setFormState(defaultState);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  };

  return (
    <div className="card">
      <div className="pill">Response in 15 minutes</div>
      <h3 className="heading-md" style={{ marginTop: 16 }}>
        Tell us what you need next
      </h3>
      <p className="lead" style={{ marginTop: 12 }}>
        Share your requirements and we will send options, pricing, and shortlists
        directly to you.
      </p>
      <form className="form" onSubmit={handleSubmit} style={{ marginTop: 24 }}>
        <div className="form-row">
          <input
            className="input"
            placeholder="Full name"
            required
            value={formState.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
          />
          <input
            className="input"
            placeholder="Phone (WhatsApp preferred)"
            required
            value={formState.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
        </div>
        <div className="form-row">
          <input
            className="input"
            type="email"
            placeholder="Email"
            value={formState.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
          <select
            className="select"
            value={formState.intent}
            onChange={(event) => updateField("intent", event.target.value)}
          >
            <option value="buy">Buying</option>
            <option value="sell">Selling</option>
            <option value="rent">Renting</option>
          </select>
        </div>
        <div className="form-row">
          <select
            className="select"
            value={formState.propertyType}
            onChange={(event) => updateField("propertyType", event.target.value)}
          >
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
          <input
            className="input"
            placeholder="Budget (e.g., 1.2 Cr, 45k/mo)"
            value={formState.budget}
            onChange={(event) => updateField("budget", event.target.value)}
          />
        </div>
        <div className="form-row">
          <input
            className="input"
            placeholder="Preferred sectors / localities"
            value={formState.locality}
            onChange={(event) => updateField("locality", event.target.value)}
          />
        </div>
        <textarea
          className="textarea"
          placeholder="Tell us anything else (timeline, size, amenities, etc.)"
          value={formState.message}
          onChange={(event) => updateField("message", event.target.value)}
        />
        <button className="button button-primary" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Submitting..." : "Get curated listings"}
        </button>
        {status === "success" && (
          <p style={{ color: "#1a7f3c" }}>
            Thanks! We have your details. Want instant help? Chat on WhatsApp.
          </p>
        )}
        {status === "error" && (
          <p style={{ color: "#b42318" }}>{errorMessage}</p>
        )}
      </form>
      <div style={{ marginTop: 18 }}>
        <a className="button button-outline" href={whatsappLink}>
          <span aria-hidden style={{ marginRight: 8 }}>🟢</span>
          WhatsApp +91 98100 36979
        </a>
      </div>
    </div>
  );
}

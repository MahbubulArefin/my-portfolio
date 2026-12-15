import React, { useState } from "react";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const isValidEmail = (email) => {
    // Requires standard format like name@domain.com (rejects spaces, missing @, or missing TLD)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email.trim());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setError("");

    const formData = new FormData(e.target);
    const name = (formData.get("name") || "").trim();
    const email = (formData.get("email") || "").trim();
    const message = (formData.get("message") || "").trim();

    if (!name || !message) {
      setError("Please fill out your name and message.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address (e.g., name@example.com).");
      return;
    }

    setIsSending(true);
    formData.append("access_key", "6088e27c-c23f-4663-a0bc-1610ffc94129");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Message sent! I will get back to you soon.");
        e.target.reset();
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <p>
        Want to say hello? Feel free to send me a message below — I&apos;d love
        to connect with you.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />
        </div>

        <div className="form-group">
          <textarea
            name="message"
            placeholder="Your Message"
            required
          />
        </div>

        <button type="submit" className="submit-btn" disabled={isSending}>
          {isSending ? "Sending..." : "Send Message"}
        </button>

        {error && (
          <p style={{ marginTop: "1rem", fontWeight: 500, color: "#dc2626" }}>
            {error}
          </p>
        )}

        {status && (
          <p style={{ marginTop: "1rem", fontWeight: 500, color: "#1d4ed8" }}>
            {status}
          </p>
        )}
      </form>
    </section>
  );
};

export default Contact;
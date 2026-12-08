// AUTO-GENERATED from src/pages/Contact.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/Contact.jsx — route "/contact": a controlled form.
// Week 14_2: when config.js has CONTACT_API_URL, each message is sent to my Node.js server
// (week14_2/portfolio-server), which checks it, saves it with fs and logs it.
// Without a server address the form only logs to the console, like in Week 13.
// Rajabbaev Nazarbek · 202637334
const BLANK_MESSAGE = { name: "", email: "", reason: "Project feedback", message: "" };
const REASONS = ["Project feedback", "Internship or job opportunity", "Working together", "Question about my homework", "Just saying hi"];
function checkMessage(form) {
    const errors = {};
    if (form.name.trim().length < 2)
        errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
        errors.email = "Please enter a valid email.";
    if (form.message.trim().length < 10)
        errors.message = "Write at least 10 characters.";
    return errors;
}
// typeof check: works even if config.js is missing
const CONTACT_SERVER = typeof CONTACT_API_URL === "string" ? CONTACT_API_URL : "";
function Contact() {
    const [form, setForm] = useState(BLANK_MESSAGE);
    const [errors, setErrors] = useState({});
    const [sentBy, setSentBy] = useState("");
    const [sending, setSending] = useState(false);
    const [serverError, setServerError] = useState("");
    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (sentBy)
            setSentBy("");
    }
    function finish() {
        setSentBy(form.name.trim());
        setForm(BLANK_MESSAGE);
    }
    async function handleSubmit(e) {
        e.preventDefault();
        const found = checkMessage(form);
        setErrors(found);
        setServerError("");
        if (Object.keys(found).length > 0)
            return;
        if (!CONTACT_SERVER) {
            console.log("New message:", { ...form, sentAt: new Date().toISOString() });
            finish();
            return;
        }
        setSending(true);
        try {
            const res = await fetch(CONTACT_SERVER, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json().catch(() => ({}));
            if (res.status === 422 && data.fields) {
                setErrors(data.fields); // the server's own checks, shown next to the fields
                return;
            }
            if (!res.ok)
                throw new Error(data.error || "The server answered with HTTP " + res.status + ".");
            console.log("Saved by my Node.js server:", data);
            finish();
        }
        catch (err) {
            setServerError(err instanceof TypeError
                ? "Could not reach my server. A free server sleeps when nobody uses it, so wait about 30 seconds and try again."
                : err.message);
        }
        finally {
            setSending(false);
        }
    }
    return (React.createElement("div", { className: "contact-grid" },
        React.createElement("section", null,
            React.createElement("h1", null, "Contact"),
            React.createElement("p", { className: "intro" }, "Questions about my projects, or want to build something together? Send me a message."),
            React.createElement("p", { className: "note" }, CONTACT_SERVER
                ? "Messages go to my own Node.js server (http module), which checks them, saves them with fs and logs them."
                : "This form is controlled by React. My Node.js server is not connected yet, so each message is logged to the browser console (press F12).")),
        React.createElement("form", { className: "panel", onSubmit: handleSubmit, noValidate: true },
            sentBy && React.createElement("p", { className: "success", role: "status" },
                "\u2705 Thanks, ",
                sentBy,
                "! Your message was received."),
            serverError && React.createElement("p", { className: "error", role: "alert" },
                "\u26A0 ",
                serverError),
            React.createElement("label", { htmlFor: "c-name" }, "Name"),
            React.createElement("input", { id: "c-name", name: "name", value: form.name, onChange: handleChange, "aria-invalid": !!errors.name }),
            React.createElement("p", { className: "error" }, errors.name),
            React.createElement("label", { htmlFor: "c-email" }, "Email"),
            React.createElement("input", { id: "c-email", name: "email", type: "email", value: form.email, onChange: handleChange, "aria-invalid": !!errors.email }),
            React.createElement("p", { className: "error" }, errors.email),
            React.createElement("label", { htmlFor: "c-reason" }, "Reason"),
            React.createElement("select", { id: "c-reason", name: "reason", value: form.reason, onChange: handleChange }, REASONS.map(r => React.createElement("option", { key: r }, r))),
            React.createElement("label", { htmlFor: "c-message" }, "Message"),
            React.createElement("textarea", { id: "c-message", name: "message", rows: 5, value: form.message, onChange: handleChange, "aria-invalid": !!errors.message }),
            React.createElement("p", { className: "error" }, errors.message),
            React.createElement("button", { className: "btn", type: "submit", disabled: sending }, sending ? "Sending…" : "Send message"))));
}

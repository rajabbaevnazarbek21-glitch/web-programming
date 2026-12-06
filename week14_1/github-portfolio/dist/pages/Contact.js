// AUTO-GENERATED from src/pages/Contact.jsx (JSX converted to React.createElement). Edit the file in src/.
"use strict";
// pages/Contact.jsx — route "/contact": a controlled form that logs each submission to the console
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
function Contact() {
    const [form, setForm] = useState(BLANK_MESSAGE);
    const [errors, setErrors] = useState({});
    const [sentBy, setSentBy] = useState("");
    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (sentBy)
            setSentBy("");
    }
    function handleSubmit(e) {
        e.preventDefault();
        const found = checkMessage(form);
        setErrors(found);
        if (Object.keys(found).length > 0)
            return;
        console.log("New message:", { ...form, sentAt: new Date().toISOString() });
        setSentBy(form.name.trim());
        setForm(BLANK_MESSAGE);
    }
    return (React.createElement("div", { className: "contact-grid" },
        React.createElement("section", null,
            React.createElement("h1", null, "Contact"),
            React.createElement("p", { className: "intro" }, "Questions about my projects, or want to build something together? Send me a message."),
            React.createElement("p", { className: "note" }, "This form is controlled by React. For now each message is logged to the browser console (press F12).")),
        React.createElement("form", { className: "panel", onSubmit: handleSubmit, noValidate: true },
            sentBy && React.createElement("p", { className: "success", role: "status" },
                "\u2705 Thanks, ",
                sentBy,
                "! Your message was received."),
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
            React.createElement("button", { className: "btn", type: "submit" }, "Send message"))));
}

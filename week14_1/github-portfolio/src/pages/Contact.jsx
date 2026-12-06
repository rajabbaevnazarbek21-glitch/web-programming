// pages/Contact.jsx — route "/contact": a controlled form that logs each submission to the console
// Rajabbaev Nazarbek · 202637334

const BLANK_MESSAGE = { name: "", email: "", reason: "Project feedback", message: "" };
const REASONS = ["Project feedback", "Internship or job opportunity", "Working together", "Question about my homework", "Just saying hi"];

function checkMessage(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = "Please enter a valid email.";
  if (form.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

function Contact() {
  const [form, setForm] = useState(BLANK_MESSAGE);
  const [errors, setErrors] = useState({});
  const [sentBy, setSentBy] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (sentBy) setSentBy("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = checkMessage(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    console.log("New message:", { ...form, sentAt: new Date().toISOString() });
    setSentBy(form.name.trim());
    setForm(BLANK_MESSAGE);
  }

  return (
    <div className="contact-grid">
      <section>
        <h1>Contact</h1>
        <p className="intro">Questions about my projects, or want to build something together? Send me a message.</p>
        <p className="note">This form is controlled by React. For now each message is logged to the browser console (press F12).</p>
      </section>

      <form className="panel" onSubmit={handleSubmit} noValidate>
        {sentBy && <p className="success" role="status">✅ Thanks, {sentBy}! Your message was received.</p>}
        <label htmlFor="c-name">Name</label>
        <input id="c-name" name="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} />
        <p className="error">{errors.name}</p>

        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={!!errors.email} />
        <p className="error">{errors.email}</p>

        <label htmlFor="c-reason">Reason</label>
        <select id="c-reason" name="reason" value={form.reason} onChange={handleChange}>
          {REASONS.map(r => <option key={r}>{r}</option>)}
        </select>

        <label htmlFor="c-message">Message</label>
        <textarea id="c-message" name="message" rows={5} value={form.message} onChange={handleChange} aria-invalid={!!errors.message} />
        <p className="error">{errors.message}</p>

        <button className="btn" type="submit">Send message</button>
      </form>
    </div>
  );
}

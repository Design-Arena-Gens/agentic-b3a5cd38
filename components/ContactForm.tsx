"use client";

export default function ContactForm() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const status = document.getElementById('formStatus');
      if (status) status.style.display = 'block';
      form.reset();
    } catch (err) {
      alert('Something went wrong. Please email us at hello@apexgtm.com');
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input className="input" name="name" placeholder="Your name" required />
      <input className="input" type="email" name="email" placeholder="Work email" required />
      <input className="input" name="company" placeholder="Company" required />
      <textarea className="input textarea" name="message" placeholder="What outcome are you targeting in the next 90 days?" />
      <button className="buttonPrimary" type="submit">Request call</button>
      <p id="formStatus" style={{ display: 'none' }}>Thanks?We?ll be in touch shortly.</p>
    </form>
  );
}

import { useState, type FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { TextInput } from "@/components/ui/FormField";

export function ContactPage() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(
      "We’re unable to send your message right now. Please try again later."
    );
  };

  return (
    <section className="public-page">
      <Container>
        <PageHeader
          eyebrow="Contact Velora"
          title="We'd like to hear what you're planning"
          description="Share a gifting question or supplier enquiry."
        />
        <div className="contact-layout">
          <div className="contact-aside">
            <p className="eyebrow">A note before you write</p>
            <h2>Let’s plan something thoughtful.</h2>
            <p>Tell us a little about your gifting needs and we’ll help you find the right fit.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <TextInput
              id="contact-name"
              name="name"
              label="Name"
              autoComplete="name"
              maxLength={120}
              required
            />
            <TextInput
              id="contact-email"
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
            <TextInput
              id="contact-subject"
              name="subject"
              label="Subject"
              maxLength={160}
              required
            />
            <div className="form-field">
              <label className="form-label" htmlFor="contact-message">Message</label>
              <textarea
                className="form-control contact-form__message"
                id="contact-message"
                name="message"
                rows={6}
                maxLength={2000}
                required
              />
              <span className="form-hint">Up to 2,000 characters. Nothing is transmitted by this form.</span>
            </div>
            <button className="button button--primary" type="submit">Check and continue</button>
            {message && <p className="contact-form__notice" role="alert">{message}</p>}
          </form>
        </div>
      </Container>
    </section>
  );
}

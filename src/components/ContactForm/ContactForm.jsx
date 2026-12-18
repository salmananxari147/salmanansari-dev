import { useState } from 'react';
import { site } from '@/data/site';
import './ContactForm.css';

const initial = { name: '', email: '', subject: '', message: '', _gotcha: '' };

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Add a valid email.';
    if (!values.subject.trim()) next.subject = 'Add a subject.';
    if (values.message.trim().length < 8) next.message = 'Add a short message.';
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (values._gotcha) return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('loading');
    try {
      const response = await fetch(site.formspree, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          _subject: values.subject,
        }),
      });
      if (!response.ok) throw new Error('failed');
      setStatus('success');
      setValues(initial);
    } catch {
      setStatus('error');
    }
  };

  return (
    <form id="contact-form" className="form-card" action={site.formspree} method="POST" onSubmit={onSubmit} noValidate>
      <p className="hp" aria-hidden="true">
        <label>
          Leave this blank
          <input name="_gotcha" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={onChange} />
        </label>
      </p>
      <Field label="Name" name="name" value={values.name} error={errors.name} onChange={onChange} />
      <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={onChange} />
      <Field label="Subject" name="subject" value={values.subject} error={errors.subject} onChange={onChange} />
      <label className="field">
        Message
        <textarea name="message" rows="6" value={values.message} onChange={onChange} aria-invalid={Boolean(errors.message)} />
        {errors.message ? <span>{errors.message}</span> : null}
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Hire Me'}
      </button>
      {status === 'error' ? <p className="form-note is-error" role="alert">The message did not send. Try WhatsApp or email again in a moment.</p> : null}
      {status === 'success' ? (
        <div className="sent-pop" role="presentation">
          <div className="sent-pop__card" role="dialog" aria-modal="true" aria-labelledby="sent-title">
            <h2 id="sent-title">Message sent</h2>
            <p>Your note is on its way to Salman&apos;s email.</p>
            <button className="btn btn-primary" type="button" onClick={() => setStatus('idle')}>Close</button>
          </div>
        </div>
      ) : null}
    </form>
  );
}

function Field({ label, name, type = 'text', value, error, onChange }) {
  return (
    <label className="field">
      {label}
      <input name={name} type={type} value={value} onChange={onChange} aria-invalid={Boolean(error)} />
      {error ? <span>{error}</span> : null}
    </label>
  );
}

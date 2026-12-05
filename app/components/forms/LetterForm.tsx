'use client';

import { useState } from 'react';
import type { ChangeEvent, CSSProperties, FormEvent } from 'react';
import Message from '../message/Message';
import { ArrowRight } from '../site/icons';

/*
  The contact form written as a letter: the visitor fills the blanks of one sentence ("Hi Petar,
  my name is … and I work at …"), adds a few words below, agrees and sends. It posts the same
  fields as ContactForm to /api/contact, which needs every one but the company. A blank left
  empty turns red, and what is missing is listed under the sentence.
*/

type Fields = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields | 'agreed', string>>;

const EMPTY: Fields = {
  firstName: '',
  lastName: '',
  company: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The blanks of the sentence, in the order they are read
const SENTENCE_FIELDS = ['firstName', 'lastName', 'subject', 'email'] as const;

const LetterForm = () => {
  const [form, setForm] = useState<Fields>(EMPTY);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const found: Errors = {};
    if (!form.firstName.trim()) found.firstName = 'Your first name is missing.';
    if (!form.lastName.trim()) found.lastName = 'Your last name is missing.';
    if (!form.subject.trim())
      found.subject = 'Say what you would like to talk about.';
    if (!form.email.trim()) found.email = 'Your email is missing.';
    else if (!EMAIL.test(form.email.trim()))
      found.email = 'The email does not look right.';
    if (!form.message.trim()) found.message = 'Add a few words about it.';
    if (!agreed) found.agreed = 'Please agree before sending.';
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);
    if (!validate()) return;

    try {
      setSending(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          agreed,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setResult({
          ok: false,
          text: data.message || 'Failed to send message.',
        });
        return;
      }

      setResult({ ok: true, text: 'Your message has been sent. Thank you!' });
      setForm(EMPTY);
      setAgreed(false);
      setErrors({});
    } catch (error) {
      console.error('CONTACT FORM SUBMIT ERROR:', error);
      setResult({ ok: false, text: 'Something went wrong. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  // One blank of the sentence, as wide as its hint
  const blank = (
    name: keyof Fields,
    label: string,
    hint: string,
    width: number,
    more: { type?: 'text' | 'email'; autoComplete?: string; maxLength: number },
  ) => (
    <input
      className='letter__blank'
      name={name}
      type={more.type ?? 'text'}
      aria-label={label}
      aria-invalid={errors[name] ? true : undefined}
      aria-describedby={errors[name] ? 'letter-errors' : undefined}
      placeholder={hint}
      autoComplete={more.autoComplete}
      maxLength={more.maxLength}
      value={form[name]}
      onChange={change}
      style={{ '--w': `${width}ch` } as CSSProperties}
    />
  );

  const sentenceErrors = SENTENCE_FIELDS.map((name) => errors[name]).filter(
    Boolean,
  );

  return (
    <form className='letter' onSubmit={submit} noValidate>
      <p className='letter__text'>
        Hi Petar, my name is{' '}
        {blank('firstName', 'First name', 'first name', 10, {
          autoComplete: 'given-name',
          maxLength: 100,
        })}{' '}
        {blank('lastName', 'Last name', 'last name', 10, {
          autoComplete: 'family-name',
          maxLength: 100,
        })}{' '}
        and I work at{' '}
        {blank('company', 'Company (optional)', 'company', 10, {
          autoComplete: 'organization',
          maxLength: 150,
        })}
        . I&rsquo;d like to talk about{' '}
        {blank('subject', 'What it is about', 'a role, a project', 15, {
          autoComplete: 'off',
          maxLength: 200,
        })}
        . You can reach me at{' '}
        {blank('email', 'Email', 'your email', 15, {
          type: 'email',
          autoComplete: 'email',
          maxLength: 254,
        })}
        .
      </p>

      {sentenceErrors.length > 0 && (
        <ul id='letter-errors' className='letter__errors'>
          {sentenceErrors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}

      <label className='letter__more'>
        <span>A few more words</span>
        <textarea
          name='message'
          rows={4}
          maxLength={5000}
          placeholder='Tell me about the role or the project'
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'letter-message-error' : undefined}
          value={form.message}
          onChange={change}
        />
      </label>
      {errors.message && (
        <p id='letter-message-error' className='letter__error'>
          {errors.message}
        </p>
      )}

      <div className='letter__end'>
        <div>
          <label className='letter__agree'>
            <input
              type='checkbox'
              checked={agreed}
              aria-invalid={errors.agreed ? true : undefined}
              aria-describedby={
                errors.agreed ? 'letter-agree-error' : undefined
              }
              onChange={(e) => {
                setAgreed(e.target.checked);
                setErrors((prev) => ({ ...prev, agreed: '' }));
              }}
            />
            <span>
              I agree that my information may be used to respond to my inquiry.
            </span>
          </label>
          {errors.agreed && (
            <p id='letter-agree-error' className='letter__error'>
              {errors.agreed}
            </p>
          )}
        </div>
        {/* the site's own pill and arrow, as on every other call to action */}
        <button
          type='submit'
          className='btn btn--ink letter__send'
          disabled={sending}
        >
          {sending ? 'Sending…' : 'Send message'}
          <ArrowRight className='arrow' />
        </button>
      </div>

      <div aria-live='polite' aria-atomic='true'>
        {result && (
          <Message variant={result.ok ? 'success' : 'error'}>
            {result.text}
          </Message>
        )}
      </div>
    </form>
  );
};

export default LetterForm;

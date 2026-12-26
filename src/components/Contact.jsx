import React, { useState } from 'react';
import { profile } from '../data/content';
import { Icon, Reveal, SectionHeading, Socials } from './ui';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  // No backend on this site — compose the message into the visitor's mail client.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n—\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="theme-night section-y scroll-mt-16">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Let's build something that ships"
          description="Open to AI engineering roles, internships, freelance work and collaborations on agent and automation systems."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Channels */}
          <div className="lg:col-span-5">
            <Socials
              profile={profile}
              which={['email', 'phone', 'linkedin', 'github']}
              className="flex-col !gap-y-5"
            />
            <p className="mt-8 flex items-center gap-3 text-sm text-muted">
              <Icon.Pin className="h-4 w-4" />
              {profile.location}
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <form
                onSubmit={handleSubmit}
                className="rounded-card border hairline bg-card p-6 shadow-card md:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="label">
                      Name
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      value={form.name} onChange={update('name')}
                      placeholder="Jane Doe" className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="label">
                      Email
                    </label>
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={update('email')}
                      placeholder="jane@company.com" className="field"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="label">
                    Subject
                  </label>
                  <input
                    id="subject" name="subject" type="text"
                    value={form.subject} onChange={update('subject')}
                    placeholder="AI engineering role" className="field"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="label">
                    Message
                  </label>
                  <textarea
                    id="message" name="message" rows={5} required
                    value={form.message} onChange={update('message')}
                    placeholder="Tell me about the role or project…" className="field resize-y"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button type="submit" className="btn-primary">
                    Send message
                    <Icon.Arrow className="btn-arrow h-4 w-4" />
                  </button>
                  <p className="text-sm text-muted">
                    Opens in your mail app, nothing is stored here
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

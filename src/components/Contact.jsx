import { useState } from 'react';
import { Mail, Github, Linkedin, Copy, FileText, Send, ArrowUpRight, Check } from 'lucide-react';
import { PERSONAL, CONTACT_SCOPES, CONTACT_TIMELINES } from '../data/portfolio';

export default function Contact({ onCopyEmail, showToast }) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedScopes, setSelectedScopes] = useState([]);
  const [timeline, setTimeline] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const email = PERSONAL.email;

  const toggleScope = (scope) => {
    setFormError('');
    setSent(false);
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const buildBriefPayload = () => {
    const scopeStr = selectedScopes.length > 0 ? selectedScopes.join(', ') : 'General Inquiry';
    const parts = [];
    if (senderName.trim()) parts.push(`From: ${senderName.trim()}`);
    if (senderEmail.trim()) parts.push(`Email: ${senderEmail.trim()}`);
    if (timeline) parts.push(`Timeline: ${timeline}`);
    parts.push(`Scope: ${scopeStr}`);
    parts.push('');
    parts.push(
      brief.trim() || `Hi ${PERSONAL.name.split(' ')[0]}, I would like to discuss a project with you.`
    );
    return {
      subjectText: `Project Brief: ${scopeStr}`,
      bodyText: parts.join('\n'),
    };
  };

  const copyFormattedBrief = () => {
    const { subjectText, bodyText } = buildBriefPayload();
    const formatted = `To: ${email}\nSubject: ${subjectText}\n\n${bodyText}`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(formatted)
        .then(() => showToast?.('Formatted brief copied to clipboard'))
        .catch(() => showToast?.(`Copy failed — email ${email}`));
    }
  };

  const handleSendBrief = async () => {
    const emailValue = senderEmail.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue);

    if (!emailIsValid) {
      setFormError('Please add a valid email address so I can reply.');
      return;
    }

    setFormError('');
    const { subjectText, bodyText } = buildBriefPayload();
    let shouldUseMailFallback = false;

    if (PERSONAL.contactEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(PERSONAL.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: senderName.trim() || 'Portfolio Visitor',
            email: emailValue,
            scope: selectedScopes.join(', ') || 'General Inquiry',
            timeline: timeline || 'Unspecified',
            message: bodyText,
            website: companyWebsite,
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          setSent(true);
          setBrief('');
          setSenderName('');
          setSenderEmail('');
          setCompanyWebsite('');
          setSelectedScopes([]);
          setTimeline('');
          showToast?.('Project brief sent — thank you!');
          return;
        }

        if (res.status === 400) {
          setFormError(data.error || 'Please check the form and try again.');
          return;
        }

        shouldUseMailFallback = true;
        setFormError(data.error || 'The brief could not be sent. Opening your mail client instead.');
      } catch {
        shouldUseMailFallback = true;
        setFormError('Could not reach the email service. Opening your mail client instead.');
      } finally {
        setSubmitting(false);
      }
    } else {
      shouldUseMailFallback = true;
    }

    if (shouldUseMailFallback) {
      if (navigator?.clipboard?.writeText) {
        navigator.clipboard
          .writeText(`To: ${email}\nSubject: ${subjectText}\n\n${bodyText}`)
          .catch(() => {});
      }

      const subject = encodeURIComponent(subjectText);
      const body = encodeURIComponent(bodyText);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      showToast?.('Opening mail client — brief copied to clipboard');
    }
  };

  const handleOpenGmail = () => {
    const { subjectText, bodyText } = buildBriefPayload();
    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleRequestResume = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    const subject = encodeURIComponent(`CV Request — ${PERSONAL.name}`);
    const body = encodeURIComponent(
      `Hi ${PERSONAL.name.split(' ')[0]}, I would like to request a copy of your CV.`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    showToast?.('Opening mail client — email copied to clipboard');
  };

  const contactRows = [
    {
      icon: <Mail size={18} strokeWidth={1.75} />,
      title: email,
      desc: 'Direct email for roles, freelance projects, and inquiries.',
      action: { label: 'Copy Email', onClick: onCopyEmail },
      mono: true,
    },
    PERSONAL.linkedin && {
      icon: <Linkedin size={18} strokeWidth={1.75} />,
      title: `linkedin.com/in/${PERSONAL.linkedinHandle}`,
      desc: 'Professional network, background, and recommendations.',
      action: {
        label: 'View Profile',
        onClick: () => window.open(PERSONAL.linkedin, '_blank', 'noopener,noreferrer'),
      },
      mono: true,
    },
    PERSONAL.github && {
      icon: <Github size={18} strokeWidth={1.75} />,
      title: `github.com/${PERSONAL.githubHandle}`,
      desc: 'Public codebases, project architectures, and contributions.',
      action: {
        label: 'View GitHub',
        onClick: () => window.open(PERSONAL.github, '_blank', 'noopener,noreferrer'),
      },
      mono: true,
    },
    PERSONAL.twitter && {
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4l16 16" />
          <path d="M20 4L4 20" />
        </svg>
      ),
      title: PERSONAL.twitter.replace(/^https?:\/\//, ''),
      desc: 'Build logs, product updates, and engineering notes.',
      action: {
        label: 'View X',
        onClick: () => window.open(PERSONAL.twitter, '_blank', 'noopener,noreferrer'),
      },
      mono: true,
    },
    {
      icon: <FileText size={18} strokeWidth={1.75} />,
      title: 'Curriculum Vitae',
      desc: 'Available directly upon request.',
      action: { label: 'Request CV', onClick: handleRequestResume },
      mono: false,
    },
  ].filter(Boolean);

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 md:px-10 lg:px-16 transition-colors duration-300 border-t"
      style={{
        background: 'var(--canvas)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="mb-12">
          <span className="section-label">GET IN TOUCH</span>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mt-3 mb-4 font-sans leading-tight"
            style={{ color: 'var(--ink)' }}
          >
            Let&apos;s build{' '}
            <em className="font-serif-italic font-normal" style={{ color: 'var(--accent)' }}>
              something
            </em>{' '}
            real.
          </h2>

          <p className="text-sm sm:text-base max-w-xl leading-relaxed" style={{ color: 'var(--muted)' }}>
            High-velocity MVPs, real-time web platforms, or frontend architecture overhauls — if the
            problem demands craft and speed, let&apos;s talk.
          </p>
        </div>

        {/* Dual-Track Interactive Card */}
        <div
          className="card rounded-md overflow-hidden transition-colors duration-300 shadow-lg"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border-strong)',
          }}
        >
          {/* Track Switcher Tab Bar (Min 44px touch targets) */}
          <div
            className="flex border-b transition-colors duration-300"
            style={{ borderColor: 'var(--border)' }}
          >
            <button
              onClick={() => setActiveTab(0)}
              className="flex-1 py-4 px-4 text-xs sm:text-sm font-sans font-semibold tracking-wide transition-all duration-150 touch-target text-center relative"
              style={{
                color: activeTab === 0 ? 'var(--accent)' : 'var(--muted)',
                background: activeTab === 0 ? 'var(--surface-hover)' : 'transparent',
              }}
            >
              Hire Me for a Project (Freelance)
              {activeTab === 0 && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ background: 'var(--accent)' }}
                />
              )}
            </button>

            <button
              onClick={() => setActiveTab(1)}
              className="flex-1 py-4 px-4 text-xs sm:text-sm font-sans font-semibold tracking-wide transition-all duration-150 touch-target text-center relative"
              style={{
                color: activeTab === 1 ? 'var(--accent)' : 'var(--muted)',
                background: activeTab === 1 ? 'var(--surface-hover)' : 'transparent',
              }}
            >
              Roles, Internships &amp; Collabs
              {activeTab === 1 && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ background: 'var(--accent)' }}
                />
              )}
            </button>
          </div>

          {/* TAB 0: Hire Me (Project Brief Builder) */}
          {activeTab === 0 && (
            <div className="p-6 sm:p-8 flex flex-col gap-6">
              {/* Scope + Timeline Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <span className="font-mono text-[10px] tracking-widest uppercase mb-3 block" style={{ color: 'var(--muted)' }}>
                    SELECT PROJECT SCOPE
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_SCOPES.map((scope) => {
                      const isSelected = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className="touch-target px-4 py-2 rounded font-mono text-xs transition-all duration-150 cursor-pointer"
                          style={{
                            background: isSelected ? 'rgba(255,77,0,0.1)' : 'var(--surface-subtle)',
                            border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                            color: isSelected ? 'var(--accent)' : 'var(--ink)',
                            fontWeight: isSelected ? 600 : 400,
                          }}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <span className="font-mono text-[10px] tracking-widest uppercase mb-3 block" style={{ color: 'var(--muted)' }}>
                    TARGET TIMELINE
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_TIMELINES.map((item) => {
                      const isSelected = timeline === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setFormError('');
                            setSent(false);
                            setTimeline(isSelected ? '' : item);
                          }}
                          className="touch-target px-3.5 py-2 rounded font-mono text-xs transition-all duration-150 cursor-pointer"
                          style={{
                            background: isSelected ? 'rgba(255,77,0,0.1)' : 'var(--surface-subtle)',
                            border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                            color: isSelected ? 'var(--accent)' : 'var(--ink)',
                            fontWeight: isSelected ? 600 : 400,
                          }}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Optional Name */}
              <div>
                <label
                  htmlFor="brief-sender-name"
                  className="font-mono text-[10px] tracking-widest uppercase mb-2 block"
                  style={{ color: 'var(--muted)' }}
                >
                  YOUR NAME / TEAM (OPTIONAL)
                </label>
                <input
                  id="brief-sender-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    setFormError('');
                    setSent(false);
                  }}
                  placeholder="e.g. Tunde at Acme Labs"
                  className="w-full sm:max-w-sm px-3.5 py-2.5 rounded text-sm font-sans outline-none transition-colors duration-150"
                  style={{
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>

              {/* Reply Email */}
              <div>
                <label
                  htmlFor="brief-sender-email"
                  className="font-mono text-[10px] tracking-widest uppercase mb-2 block"
                  style={{ color: 'var(--muted)' }}
                >
                  YOUR EMAIL (REQUIRED)
                </label>
                <input
                  id="brief-sender-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    setFormError('');
                    setSent(false);
                  }}
                  placeholder="you@company.com"
                  className="w-full sm:max-w-sm px-3.5 py-2.5 rounded text-sm font-sans outline-none transition-colors duration-150"
                  style={{
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>

              {/* Honeypot: hidden from real visitors, catches basic bots */}
              <div
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
              >
                <label htmlFor="brief-website">Website</label>
                <input
                  id="brief-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              {/* Brief Textarea */}
              <div>
                <label
                  htmlFor="brief-goals"
                  className="font-mono text-[10px] tracking-widest uppercase mb-2 block"
                  style={{ color: 'var(--muted)' }}
                >
                  PROJECT BRIEF / GOALS (OPTIONAL)
                </label>
                <textarea
                  id="brief-goals"
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    setFormError('');
                    setSent(false);
                  }}
                  placeholder="Tell me about your product, expected timeline, and what success looks like..."
                  rows={3}
                  className="w-full p-3.5 rounded text-sm font-sans outline-none transition-colors duration-150"
                  style={{
                    background: 'var(--surface-subtle)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleSendBrief}
                  className="btn-primary touch-target font-sans text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  {sent ? <Check size={15} strokeWidth={2} /> : <Send size={15} strokeWidth={1.75} />}
                  <span>{submitting ? 'Sending...' : sent ? 'Brief Sent' : 'Send Project Brief'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenGmail}
                  className="btn-secondary touch-target font-sans text-xs sm:text-sm font-medium cursor-pointer"
                  title="Open draft directly in Gmail web"
                >
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                  <span>Open in Gmail</span>
                </button>

                <button
                  type="button"
                  onClick={copyFormattedBrief}
                  className="btn-secondary touch-target font-sans text-xs sm:text-sm font-medium cursor-pointer"
                >
                  <Copy size={15} strokeWidth={1.75} />
                  <span>Copy Brief</span>
                </button>
              </div>

              {formError && (
                <p role="alert" className="text-xs leading-relaxed" style={{ color: 'var(--accent)' }}>
                  {formError}
                </p>
              )}
            </div>
          )}

          {/* TAB 1: Roles, Internships & Collabs */}
          {activeTab === 1 && (
            <div className="p-6 sm:p-8 flex flex-col divide-y transition-colors duration-300" style={{ borderColor: 'var(--border)' }}>
              {contactRows.map((row, idx) => (
                <div
                  key={idx}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: 'var(--surface-subtle)',
                        border: '1px solid var(--border)',
                        color: 'var(--accent)',
                      }}
                    >
                      {row.icon}
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-semibold ${row.mono ? 'font-mono' : 'font-sans'}`}
                        style={{ color: 'var(--ink)' }}
                      >
                        {row.title}
                      </h4>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                        {row.desc}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={row.action.onClick}
                    className="btn-secondary touch-target self-start sm:self-auto text-xs font-mono font-medium cursor-pointer"
                  >
                    <span>{row.action.label}</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

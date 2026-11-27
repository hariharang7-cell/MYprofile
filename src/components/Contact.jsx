import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import SectionHeading from './SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [mailtoNotice, setMailtoNotice] = useState('');
  const [draftedUrl, setDraftedUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectText = formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`;
    const bodyText = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    setDraftedUrl(mailtoUrl);
    setMailtoNotice(
      'Opening your default email application with this drafted message (no backend form server is configured).'
    );
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-[#E3DFD6] dark:border-[#2A2A2D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          indexNumber="07"
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Open to MCA internships, software developer roles, and frontend engineering opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Editorial Contact Block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="editorial-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#57534E] dark:text-[#A1A1AA]">
                  Direct Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-3 flex-wrap">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-bold tracking-tight text-[#141414] dark:text-[#F4F2ED] hover:text-[#0057FF] dark:hover:text-[#3B82F6] transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E3DFD6] dark:border-[#2A2A2D] font-mono text-xs text-[#57534E] dark:text-[#A1A1AA] hover:border-[#0057FF] hover:text-[#0057FF] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E3DFD6] dark:border-[#2A2A2D]">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    <Phone className="w-3.5 h-3.5 text-[#0057FF] dark:text-[#3B82F6]" />
                    Phone
                  </span>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="block mt-1.5 font-medium text-base text-[#141414] dark:text-[#F4F2ED] hover:text-[#0057FF] dark:hover:text-[#3B82F6] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA]">
                    <MapPin className="w-3.5 h-3.5 text-[#0057FF] dark:text-[#3B82F6]" />
                    Location
                  </span>
                  <p className="mt-1.5 font-medium text-base text-[#141414] dark:text-[#F4F2ED]">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-5 border-t border-[#E3DFD6] dark:border-[#2A2A2D] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] hover:border-[#0057FF] dark:hover:border-[#3B82F6] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#141414] dark:text-[#F4F2ED]">
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#57534E] dark:text-[#A1A1AA]" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] hover:border-[#0057FF] dark:hover:border-[#3B82F6] transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#141414] dark:text-[#F4F2ED]">
                    <LinkedInIcon className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#57534E] dark:text-[#A1A1AA]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Mailto Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 editorial-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl font-bold text-[#141414] dark:text-[#F4F2ED]">
                Send a Note
              </h3>
              <Mail className="w-4 h-4 text-[#0057FF] dark:text-[#3B82F6]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#8A857C] focus:outline-none focus:border-[#0057FF] dark:focus:border-[#3B82F6] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#8A857C] focus:outline-none focus:border-[#0057FF] dark:focus:border-[#3B82F6] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunity / Collaboration"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#8A857C] focus:outline-none focus:border-[#0057FF] dark:focus:border-[#3B82F6] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#57534E] dark:text-[#A1A1AA] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-[#141414] dark:text-[#F4F2ED] placeholder:text-[#8A857C] focus:outline-none focus:border-[#0057FF] dark:focus:border-[#3B82F6] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-[#141414] text-[#F7F5F0] dark:bg-[#F4F2ED] dark:text-[#111111] hover:bg-[#0057FF] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Compose Email</span>
              </button>

              {mailtoNotice && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#F7F5F0] dark:bg-[#111111] border border-[#E3DFD6] dark:border-[#2A2A2D] text-xs sm:text-sm text-[#57534E] dark:text-[#A1A1AA] space-y-2"
                >
                  <p>{mailtoNotice}</p>
                  {draftedUrl && (
                    <a
                      href={draftedUrl}
                      className="inline-flex items-center gap-1.5 font-medium text-[#0057FF] dark:text-[#3B82F6] underline"
                    >
                      <span>Open email client manually</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

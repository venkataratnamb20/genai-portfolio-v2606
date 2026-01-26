import { useState } from 'react';
import { FiMail, FiSend, FiCheck } from 'react-icons/fi';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useProfile, useSettings } from '../../hooks/useConfig';

export function Contact() {
  const profile = useProfile();
  const settings = useSettings();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate form submission (integrate with EmailJS, Formspree, etc.)
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Reset status after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const isFormValid = formData.name && formData.email && formData.message;

  return (
    <Section id="contact" background="alt">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-2 text-slate-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-2xl mx-auto">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <Card className="p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <FiMail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Email Me
                </h3>
                <a
                  href={`mailto:${profile?.personal?.email}`}
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  {profile?.personal?.email}
                </a>
              </div>
            </div>

            {profile?.personal?.location && (
              <div className="mb-6">
                <p className="text-slate-600 dark:text-slate-400">
                  <span className="font-medium">Location:</span> {profile.personal.location}
                </p>
              </div>
            )}

            <p className="text-slate-600 dark:text-slate-400 mt-6">
              I'm always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </Card>

          {/* Contact Form */}
          {settings?.features?.contactForm && (
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="textarea"
                    placeholder="Your message..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!isFormValid || status === 'sending'}
                  className="w-full"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                      Sending...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <FiCheck className="mr-2" />
                      Sent Successfully!
                    </>
                  ) : (
                    <>
                      <FiSend className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                {status === 'success' && (
                  <p className="text-center text-green-600 dark:text-green-400 text-sm">
                    Thank you for your message! I'll get back to you soon.
                  </p>
                )}
              </form>
            </Card>
          )}
        </div>
      </div>
    </Section>
  );
}

import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Using FormSubmit.co for serverless form handling
      const response = await fetch(`https://formsubmit.co/ajax/${RESUME_DATA.contact.email}`, {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email, // This becomes the Reply-To address
          _subject: formData.subject || `New Portfolio Contact from ${formData.name}`, // Sets the email subject line
          message: formData.message,
          _template: "table", // Formats the email nicely
          _captcha: "false" // Disables captcha for smoother experience
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        // Reset success message after 10 seconds so user can read the activation instruction
        setTimeout(() => setSubmitStatus('idle'), 10000);
      } else {
        console.error("Form submission failed");
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-black/40">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm">Get in touch</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2 mb-6">Let's Work Together</h2>
          <p className="text-gray-400">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="glass-card p-8 md:p-12 rounded-3xl border border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">Contact Details</h3>
                        <div className="space-y-6">
                            <a href={`mailto:${RESUME_DATA.contact.email}`} className="flex items-center gap-4 group">
                                <div className="p-3 rounded-xl bg-white/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <p className="text-white font-medium">{RESUME_DATA.contact.email}</p>
                                </div>
                            </a>
                            <a href={`tel:${RESUME_DATA.contact.phone}`} className="flex items-center gap-4 group">
                                <div className="p-3 rounded-xl bg-white/5 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Phone</p>
                                    <p className="text-white font-medium">{RESUME_DATA.contact.phone}</p>
                                </div>
                            </a>
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 rounded-xl bg-white/5 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Location</p>
                                    <p className="text-white font-medium">{RESUME_DATA.location}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Name" 
                            required
                            className="w-full bg-black/20 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600" 
                          />
                        </div>
                        <div className="space-y-1">
                          <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email" 
                            required
                            className="w-full bg-black/20 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600" 
                          />
                        </div>
                    </div>
                    <input 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject" 
                      className="w-full bg-black/20 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600" 
                    />
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4} 
                      placeholder="Message" 
                      required
                      className="w-full bg-black/20 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder-gray-600"
                    ></textarea>
                    
                    <button 
                      type="submit" 
                      disabled={isSubmitting || submitStatus === 'success'}
                      className={`w-full font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                        submitStatus === 'success' 
                          ? 'bg-green-500 text-white cursor-default' 
                          : 'bg-white text-black hover:bg-gray-200'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : submitStatus === 'success' ? (
                        <>
                          <CheckCircle className="w-5 h-5" />
                          Message Sent!
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>

                    {submitStatus === 'success' && (
                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg mt-4">
                            <p className="text-green-400 text-sm text-center font-medium">
                                Message sent successfully!
                            </p>
                            <p className="text-gray-400 text-xs text-center mt-1">
                                ⚠️ <strong>Important:</strong> If this is your first time using this form, check your email inbox (and Spam folder) for an <strong>"Action Required: Activate FormSubmit"</strong> email. You must click the button in that email to receive future messages.
                            </p>
                        </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="flex flex-col items-center gap-2 text-red-400 text-sm mt-2">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" />
                            <span>Connection failed.</span>
                        </div>
                        <a 
                            href={`mailto:${RESUME_DATA.contact.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(formData.message)}`}
                            className="text-primary hover:underline flex items-center gap-1"
                        >
                            Click here to send via Email App <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
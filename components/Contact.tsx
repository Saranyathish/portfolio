import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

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
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // We use the AJAX endpoint so the page doesn't reload
      const response = await fetch(`https://formsubmit.co/ajax/${RESUME_DATA.contact.email}`, {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `New Portfolio Message from ${formData.name}`,
          message: formData.message,
          _template: "table", // Makes the email look nice
          _captcha: "false"   // Disables the puzzle (optional)
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error("Error sending form:", error);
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
                
                {/* Contact Info Sidebar */}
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

                {/* Form Logic */}
                {submitStatus === 'success' ? (
                   <div className="flex flex-col items-center justify-center text-center h-full p-6 bg-green-500/10 rounded-2xl border border-green-500/20">
                      <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                      <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                      <p className="text-gray-300 mb-4">Thanks for reaching out. I will get back to you as soon as possible.</p>
                      <button 
                        onClick={() => setSubmitStatus('idle')}
                        className="text-sm text-primary hover:text-white underline"
                      >
                        Send another message
                      </button>
                   </div>
                ) : (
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
                        disabled={isSubmitting}
                        className="w-full font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 bg-white text-black hover:bg-gray-200 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Send Message
                          </>
                        )}
                      </button>

                      {/* Fallback if FormSubmit fails (CORS or network issues) */}
                      {submitStatus === 'error' && (
                        <div className="flex flex-col items-center gap-2 text-red-400 text-sm mt-2">
                            <div className="flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                <span>Something went wrong.</span>
                            </div>
                            <a 
                                href={`mailto:${RESUME_DATA.contact.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(formData.message)}`}
                                className="text-primary hover:underline"
                            >
                                Click here to send via Email App instead
                            </a>
                        </div>
                      )}
                  </form>
                )}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
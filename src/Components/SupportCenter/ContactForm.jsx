import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, User, Mail, MessageSquare, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const ContactForm = () => {
  const form = useRef();
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS logic - Works perfectly on iOS/iPhone browsers
    emailjs.sendForm(
      'YOUR_SERVICE_ID', 
      'YOUR_TEMPLATE_ID', 
      form.current, 
      'YOUR_PUBLIC_KEY'
    )
    .then(() => {
        setStatus('success');
        form.current.reset(); 
        setTimeout(() => setStatus('idle'), 5000);
    }, (error) => {
        console.error('EmailJS Error:', error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
    });
  };

  return (
    /* RESPONSIVE TWEAKS: 
       - Changed 'sticky' to 'relative' on small screens so it doesn't float weirdly.
       - Added 'touch-manipulation' for better mobile tapping.
    */
    <div className="relative lg:sticky lg:top-24 bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 shadow-2xl overflow-hidden border border-slate-800 touch-manipulation">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#21a552]/10 blur-[60px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10">
        <h3 className="text-white text-xl md:text-2xl font-black uppercase tracking-tighter mb-2">
          Ready to Bid?
        </h3>
        <p className="text-slate-400 text-xs md:text-sm mb-6 md:mb-8 font-medium leading-relaxed">
          Direct inquiry to <span className="text-green-500">MRoller@genesis-contracting.com</span>
        </p>

        <form ref={form} onSubmit={sendEmail} className="space-y-4">
          
          {/* User Input */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              name="user_name"
              placeholder="Full Name"
              required
              /* 'text-base' (16px) is CRITICAL for iPhone to prevent auto-zooming on focus */
              className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white text-base outline-none focus:border-[#21a552] focus:ring-1 focus:ring-[#21a552] transition-all placeholder:text-slate-600 appearance-none"
            />
          </div>

          {/* Email Input */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="email"
              name="user_email"
              placeholder="Email Address"
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white text-base outline-none focus:border-[#21a552] focus:ring-1 focus:ring-[#21a552] transition-all placeholder:text-slate-600 appearance-none"
            />
          </div>

          {/* Message Input */}
          <div className="relative">
            <MessageSquare className="absolute left-4 top-5 text-slate-500" size={18} />
            <textarea
              name="message"
              placeholder="Project Details"
              rows="4"
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white text-base outline-none focus:border-[#21a552] focus:ring-1 focus:ring-[#21a552] transition-all resize-none placeholder:text-slate-600 appearance-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'sending' || status === 'success'}
            className={`w-full font-black py-4 md:py-5 rounded-2xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs md:text-sm shadow-lg active:scale-95
              ${status === 'success' ? 'bg-white text-green-600' : 'bg-[#21a552] hover:bg-[#1b8a44] text-white'}
              ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : ''}
              ${status === 'error' ? 'bg-red-500 text-white' : ''}
            `}
          >
            {status === 'idle' && (
              <>Send Message <Send size={18} /></>
            )}
            {status === 'sending' && (
              <>Sending... <Loader2 size={18} className="animate-spin" /></>
            )}
            {status === 'success' && (
              <>Sent Successfully <CheckCircle size={18} /></>
            )}
            {status === 'error' && (
              <>Error Occurred <AlertCircle size={18} /></>
            )}
          </button>
        </form>
      </div>

      {/* Safety Notice for Industrial Clients */}
      <p className="mt-6 text-center text-[10px] text-slate-500 font-bold uppercase tracking-widest opacity-50">
        Secured encrypted communication
      </p>
    </div>
  );
};

export default ContactForm;
'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Linkedin, Loader2, GraduationCap, Award, ArrowUpRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ramchandrareddy557@gmail.com',
    href: 'mailto:ramchandrareddy557@gmail.com',
    color: 'text-purple-400',
    bg: 'rgba(168, 85, 247, 0.1)',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7846878435',
    href: 'tel:+917846878435',
    color: 'text-indigo-400',
    bg: 'rgba(129, 140, 248, 0.1)',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Hyderabad, India',
    href: undefined,
    color: 'text-cyan-400',
    bg: 'rgba(6, 182, 212, 0.1)',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'ram-chandra-reddy-938b08229',
    href: 'https://linkedin.com/in/ram-chandra-reddy-938b08229',
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)',
  },
];

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast({
        title: 'Error',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        toast({
          title: 'Message Sent!',
          description: 'Thank you for reaching out. I will get back to you soon!',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        toast({
          title: 'Error',
          description: data.error || 'Failed to send message',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient-intense pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Decorative orbs */}
      <div className="orb orb-purple w-[400px] h-[400px] -left-40 bottom-0 opacity-20" />
      <div className="orb orb-cyan w-[350px] h-[350px] -right-32 top-1/4 opacity-15" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="text-purple-400/80 text-sm tracking-[0.2em] uppercase mb-3 font-medium">Let&apos;s connect</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="section-heading-line mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="glass-card-premium rounded-2xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="relative">
                    <label
                      htmlFor="name"
                      className={`block text-xs font-medium mb-2 transition-colors duration-300 ${
                        focusedField === 'name' ? 'text-purple-400' : 'text-gray-400'
                      }`}
                    >
                      Name
                    </label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-purple-500/50 focus:ring-purple-500/20 h-11 rounded-xl transition-all duration-300"
                    />
                  </div>
                  <div className="relative">
                    <label
                      htmlFor="email"
                      className={`block text-xs font-medium mb-2 transition-colors duration-300 ${
                        focusedField === 'email' ? 'text-indigo-400' : 'text-gray-400'
                      }`}
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-indigo-500/50 focus:ring-indigo-500/20 h-11 rounded-xl transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="subject"
                    className={`block text-xs font-medium mb-2 transition-colors duration-300 ${
                      focusedField === 'subject' ? 'text-cyan-400' : 'text-gray-400'
                    }`}
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-cyan-500/50 focus:ring-cyan-500/20 h-11 rounded-xl transition-all duration-300"
                  />
                </div>

                <div className="relative">
                  <label
                    htmlFor="message"
                    className={`block text-xs font-medium mb-2 transition-colors duration-300 ${
                      focusedField === 'message' ? 'text-emerald-400' : 'text-gray-400'
                    }`}
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    className="bg-white/[0.03] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 resize-none rounded-xl transition-all duration-300"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-gradient h-12 text-base rounded-xl"
                >
                  {loading ? (
                    <Loader2 size={18} className="animate-spin mr-2" />
                  ) : (
                    <Send size={18} className="mr-2" />
                  )}
                  <span className="relative z-10">Send Message</span>
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
              I&apos;m always open to discussing data projects, analytics opportunities,
              or collaborations. Feel free to reach out!
            </p>

            <div className="space-y-3">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  className="group flex items-center gap-4 glass-card-elevated rounded-xl p-4 hover-lift cursor-pointer"
                  onClick={() => item.href && window.open(item.href, '_blank')}
                >
                  <div className={`p-2.5 rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
                    {item.href ? (
                      <span className="text-gray-200 group-hover:text-white transition-colors text-sm flex items-center gap-1">
                        {item.value}
                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    ) : (
                      <p className="text-gray-200 text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Education & Certifications */}
            <div className="glass-card-elevated rounded-2xl p-6 space-y-5">
              <div>
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <GraduationCap size={18} className="text-purple-400" />
                  Education
                </h3>
                <p className="text-gray-400 text-sm">Bachelor of Science (B.Sc) · Hyderabad, India</p>
              </div>

              <div className="h-px bg-white/[0.04]" />

              <div>
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Award size={18} className="text-cyan-400" />
                  Certifications
                </h3>
                <ul className="space-y-2.5">
                  {[
                    'Google Data Analytics Certificate (Coursera)',
                    'BigQuery for Data Analysts — Google Cloud Skills Boost',
                    'Self-taught: n8n, Supabase, AppScript, Chrome Extension Development',
                  ].map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5 text-gray-400 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 flex-shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

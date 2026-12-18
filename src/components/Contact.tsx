import { Mail, Phone, Github, Linkedin, MapPin } from 'lucide-react';
import { Instagram, Twitter, Telegram } from './SocialIcons';
import Section from './Section';

const quickLinks = [
  {
    title: 'DailyLog',
    description: 'Secure journaling application',
    link: 'https://dailylog-v.netlify.app/'
  },
  {
    title: 'CodeSync',
    description: 'Collaborative coding platform',
    link: 'https://codesynced.vercel.app/'
  },
  {
    title: 'LeetCode Profile',
    description: 'Knight status, 1000+ problems',
    link: 'https://leetcode.com/u/hkbindal/'
  }
];

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'bindalharsh025@gmail.com',
      link: 'mailto:bindalharsh025@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8302907658',
      link: 'tel:+918302907658'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bengaluru, Karnataka, India'
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      link: 'https://github.com/bindalharsh'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://www.linkedin.com/in/harsh-bindal-49546522b'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      link: 'https://www.instagram.com/_oye_harsh/'
    },
    {
      icon: Twitter,
      label: 'Twitter',
      link: 'https://x.com/Harsh283115?t=lZ1rBrjH1yvQmdshAAPA8A&s=09'
    },
    {
      icon: Telegram,
      label: 'Telegram',
      link: 'https://t.me/Hkbindal'
    }
  ];

  return (
    <Section id="contact" title="Get In Touch">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-14 lg:gap-20">
        <div>
          <h3 className="text-3xl font-semibold mb-4">Let's Connect</h3>
          <p className="text-lg text-muted leading-relaxed max-w-xl mb-10">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>

          <div className="mb-10">
            {contactMethods.map(({ icon: Icon, label, value, link }) => (
              <div key={label} className="flex items-center gap-5 border-t border-line py-5">
                <Icon size={24} className="text-gold shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm text-muted">{label}</p>
                  {link ? (
                    <a
                      href={link}
                      className="text-lg sm:text-xl font-semibold hover:text-gold transition-colors break-words"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-lg sm:text-xl font-semibold">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <h4 className="text-lg font-semibold mb-4">Connect on Social Media</h4>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ icon: Icon, label, link }) => (
              <a
                key={label}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-lg border border-line hover:border-gold hover:text-gold transition-colors"
                aria-label={label}
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>

        <div className="self-start">
          <h3 className="text-3xl font-semibold mb-6">Quick Links</h3>
          <a
            href="https://drive.google.com/drive/folders/1FcFyc1TUCpKw9rDDfL9k281j1mOsipn6"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gold hover:bg-gold-light text-ink rounded-xl p-6 mb-4 transition-colors"
          >
            <h4 className="font-display text-2xl font-extrabold">Download Resume</h4>
            <p className="font-medium">View full credentials</p>
          </a>
          {quickLinks.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-line py-5 group"
            >
              <h4 className="text-lg font-semibold group-hover:text-gold transition-colors">{item.title}</h4>
              <p className="text-muted">{item.description}</p>
            </a>
          ))}
        </div>
      </div>

      <p className="mt-20 border-t border-line pt-8 text-sm text-muted">
        copyright © 2025 Harsh Bindal. All rights reserved.
      </p>
    </Section>
  );
};

export default Contact;

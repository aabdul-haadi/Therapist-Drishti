import React from 'react';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      "Individual Therapy",
      "Trauma-Informed Care",
      "Cultural Therapy",
      "Relationship Counseling",
      "Anxiety & Depression",
      "Life Transitions"
    ],
    resources: [
      "Wellness Quiz",
      "Mental Health Blog",
      "Self-Care Tips",
      "Crisis Resources",
      "FAQ",
      "Appointment Booking"
    ],
    legal: [
      "Privacy Policy",
      "Terms of Service",
      "Confidentiality",
      "Insurance Information",
      "Cancellation Policy",
      "Professional Ethics"
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Therapy with Drishti</h3>
                <p className="text-gray-400 text-sm">Healing & Growth</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed mb-6">
              Compassionate, trauma-informed therapy for your healing journey. 
              Specialized support for South-East Asian immigrants and multicultural individuals worldwide.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">hello@therapywithdrishti.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Virtual Sessions Worldwide</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((resource, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-sm"
                  >
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Stay Connected</h4>
            
            {/* Newsletter Signup */}
            <div className="mb-8">
              <p className="text-gray-300 text-sm mb-4">
                Get wellness tips and mental health resources delivered to your inbox.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:border-blue-500 focus:outline-none"
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Legal Links */}
            <div className="space-y-2 mb-6">
              {footerLinks.legal.slice(0, 3).map((legal, index) => (
                <div key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-xs"
                  >
                    {legal}
                  </a>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {currentYear} Therapy with Drishti. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6 text-xs text-gray-500">
              <span>Licensed Clinical Therapist</span>
              <span>•</span>
              <span>HIPAA Compliant</span>
              <span>•</span>
              <span>Secure & Confidential</span>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-800">
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              <strong>Disclaimer:</strong> The information provided on this website is for educational purposes only and does not constitute professional medical advice. 
              Quiz results are for informational purposes only and do not constitute professional diagnosis or treatment. 
              If you are experiencing a mental health emergency, please contact your local emergency services or call 988.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
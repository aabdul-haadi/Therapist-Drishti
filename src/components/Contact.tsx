import React, { useState } from 'react';
import { Calendar, Mail, Phone, MapPin, Clock, Send, CheckCircle, Heart, Globe, Shield } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      info: "hello@therapywithdrishti.com",
      description: "Get in touch anytime"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      info: "+1 (555) 123-4567",
      description: "Available for consultations"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Virtual Sessions",
      info: "Worldwide Coverage",
      description: "Location-independent therapy"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Hours",
      info: "Mon-Fri: 9AM-7PM",
      description: "Flexible scheduling available"
    }
  ];

  const features = [
    {
      icon: <Shield className="w-5 h-5" />,
      text: "100% Confidential & Secure"
    },
    {
      icon: <Heart className="w-5 h-5" />,
      text: "Culturally Sensitive Care"
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      text: "Licensed Professional"
    },
    {
      icon: <Globe className="w-5 h-5" />,
      text: "Virtual Sessions Available"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-emerald-600 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/10 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calendar className="w-6 h-6 text-yellow-300 animate-pulse" />
            <span className="text-blue-100 font-semibold uppercase tracking-wide text-sm">Get Started Today</span>
            <Calendar className="w-6 h-6 text-yellow-300 animate-pulse" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Begin Your 
            <span className="block text-yellow-300">Healing Journey?</span>
          </h2>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Take the first step towards emotional wellness and personal growth. 
            Book your free consultation today and discover how therapy can transform your life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Schedule Your Free Consultation
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Let's connect and discuss how I can support your journey to healing and growth. 
                All consultations are completely confidential.
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h4 className="text-2xl font-bold text-gray-800 mb-4">Thank You!</h4>
                <p className="text-gray-600">
                  Your message has been sent successfully. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Service Interest
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none"
                    >
                      <option value="">Select a service</option>
                      <option value="individual">Individual Therapy</option>
                      <option value="trauma">Trauma-Informed Care</option>
                      <option value="cultural">Cultural Therapy</option>
                      <option value="relationship">Relationship Counseling</option>
                      <option value="anxiety">Anxiety & Depression</option>
                      <option value="transitions">Life Transitions</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tell me about what brings you here today
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 outline-none resize-none"
                    placeholder="Share what you're hoping to work on or any questions you have about therapy..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  Send Message & Book Consultation
                </button>
              </form>
            )}

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-200">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="text-blue-600">
                    {feature.icon}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            
            {/* Contact Cards */}
            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{info.title}</h4>
                      <p className="text-xl font-semibold text-yellow-300 mb-1">{info.info}</p>
                      <p className="text-blue-100 text-sm">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold text-white mb-4">Why Choose Virtual Therapy?</h4>
              <div className="space-y-4">
                {[
                  "Comfort of your own space",
                  "No travel time or costs",
                  "Flexible scheduling options",
                  "Same quality of care",
                  "Perfect for busy lifestyles"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-yellow-300" />
                    <span className="text-blue-100">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Notice */}
            <div className="bg-red-500/20 backdrop-blur-sm rounded-2xl p-6 border border-red-300/30">
              <h4 className="text-lg font-bold text-white mb-2">Crisis Support</h4>
              <p className="text-red-100 text-sm leading-relaxed">
                If you're experiencing a mental health emergency, please contact your local emergency services 
                or call the National Suicide Prevention Lifeline at 988.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
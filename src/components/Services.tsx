import React from 'react';
import { Heart, Brain, Users, Globe, Shield, Sparkles, ArrowRight, Clock, Video, CheckCircle } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Individual Therapy",
      description: "One-on-one sessions tailored to your unique needs, focusing on personal growth and emotional healing.",
      features: ["Personalized treatment plans", "Flexible scheduling", "Progress tracking"],
      color: "from-pink-500 to-rose-500",
      bgColor: "bg-pink-50",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Trauma-Informed Care",
      description: "Specialized support for trauma recovery using evidence-based approaches in a safe, supportive environment.",
      features: ["EMDR therapy", "Somatic approaches", "Safety-first methodology"],
      color: "from-blue-500 to-indigo-500",
      bgColor: "bg-blue-50",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Cultural Therapy",
      description: "Culturally sensitive therapy for South-East Asian immigrants navigating identity, belonging, and cultural transitions.",
      features: ["Cultural identity exploration", "Immigration stress support", "Intergenerational healing"],
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Relationship Counseling",
      description: "Support for couples and families to improve communication, resolve conflicts, and strengthen bonds.",
      features: ["Communication skills", "Conflict resolution", "Intimacy building"],
      color: "from-purple-500 to-violet-500",
      bgColor: "bg-purple-50",
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Anxiety & Depression",
      description: "Comprehensive treatment for anxiety disorders and depression using cognitive-behavioral and mindfulness approaches.",
      features: ["CBT techniques", "Mindfulness training", "Coping strategies"],
      color: "from-amber-500 to-orange-500",
      bgColor: "bg-amber-50",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Life Transitions",
      description: "Guidance through major life changes including career shifts, relationship changes, and personal growth phases.",
      features: ["Goal setting", "Decision making support", "Resilience building"],
      color: "from-cyan-500 to-blue-500",
      bgColor: "bg-cyan-50",
      image: "https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Free Consultation",
      description: "We start with a 15-minute consultation to understand your needs and see if we're a good fit.",
      icon: <Video className="w-6 h-6" />
    },
    {
      step: "02",
      title: "Personalized Plan",
      description: "Together, we create a tailored treatment plan that aligns with your goals and preferences.",
      icon: <Heart className="w-6 h-6" />
    },
    {
      step: "03",
      title: "Regular Sessions",
      description: "We meet regularly via secure video sessions, with flexible scheduling to fit your life.",
      icon: <Clock className="w-6 h-6" />
    },
    {
      step: "04",
      title: "Ongoing Support",
      description: "Continuous support and adjustments to ensure you're making progress toward your goals.",
      icon: <CheckCircle className="w-6 h-6" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
            <span className="text-blue-600 font-semibold uppercase tracking-wide text-sm">Our Services</span>
            <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Comprehensive 
            <span className="block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Therapeutic Services
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Personalized therapy approaches designed to meet you where you are in your healing journey, 
            with specialized expertise in multicultural and trauma-informed care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-80`}></div>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white">
                    {service.icon}
                  </div>
                </div>
              </div>

              {/* Service Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button className="w-full bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              How We Work <span className="text-blue-600">Together</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our therapeutic process is designed to be supportive, flexible, and tailored to your unique needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <div className="text-blue-600">
                      {step.icon}
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                
                <h4 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h4>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
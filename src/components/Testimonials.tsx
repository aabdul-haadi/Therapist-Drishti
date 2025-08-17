import React from 'react';
import { Star, Quote, Heart, CheckCircle } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer",
      location: "Singapore → Canada",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5,
      text: "Drishti understood my struggles as an immigrant in ways no other therapist had. Her cultural sensitivity and trauma-informed approach helped me navigate identity issues and find peace with my journey. I finally feel at home in my own skin.",
      highlight: "Cultural Understanding"
    },
    {
      name: "Raj Patel",
      role: "Marketing Manager",
      location: "India → Australia",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5,
      text: "The virtual sessions were incredibly convenient and effective. Drishti's approach to dealing with anxiety and work stress was exactly what I needed. Her techniques have become part of my daily routine, and I feel more balanced than ever.",
      highlight: "Anxiety Management"
    },
    {
      name: "Maya Nguyen",
      role: "Graduate Student",
      location: "Vietnam → USA",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5,
      text: "Working with Drishti has been transformative. She helped me process childhood trauma while honoring my cultural background. The safe space she created allowed me to heal in ways I never thought possible. Truly life-changing.",
      highlight: "Trauma Recovery"
    },
    {
      name: "Arjun Sharma",
      role: "Business Owner",
      location: "Nepal → UK",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5,
      text: "Drishti's holistic approach to therapy addressed not just my immediate concerns but helped me understand deeper patterns. Her guidance through my career transition and relationship challenges was invaluable. Highly recommend!",
      highlight: "Life Transitions"
    },
    {
      name: "Priya Kapoor",
      role: "Healthcare Worker",
      location: "India → Germany",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5,
      text: "The flexibility of online sessions was perfect for my busy schedule. Drishti's empathetic approach and practical strategies helped me manage burnout and rediscover my passion for my work. She truly cares about her clients' wellbeing.",
      highlight: "Burnout Recovery"
    },
    {
      name: "David Kim",
      role: "Teacher",
      location: "South Korea → New Zealand",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      rating: 5,
      text: "Drishti helped me and my partner work through communication issues that were rooted in our different cultural backgrounds. Her relationship counseling approach was sensitive, effective, and brought us closer together.",
      highlight: "Relationship Counseling"
    }
  ];

  const stats = [
    { number: "500+", label: "Lives Transformed", icon: <Heart className="w-6 h-6" /> },
    { number: "98%", label: "Client Satisfaction", icon: <Star className="w-6 h-6" /> },
    { number: "15+", label: "Countries Served", icon: <CheckCircle className="w-6 h-6" /> },
    { number: "5+", label: "Years Experience", icon: <Quote className="w-6 h-6" /> }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-6 h-6 text-yellow-500" />
            <span className="text-blue-600 font-semibold uppercase tracking-wide text-sm">Client Stories</span>
            <Star className="w-6 h-6 text-yellow-500" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Real Stories of 
            <span className="block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Healing & Growth
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how our clients have transformed their lives through compassionate, 
            culturally-sensitive therapy. Their journeys inspire hope and healing.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <div className="text-blue-600">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Highlight Badge */}
              <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
                {testimonial.highlight}
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-gray-800">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-xs text-blue-600 font-medium">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-3xl p-8 shadow-xl max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Ready to Start Your Own 
              <span className="text-blue-600"> Success Story</span>?
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Join hundreds of clients who have found healing, growth, and peace through our 
              compassionate therapy services. Your transformation begins with a single step.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold hover:from-blue-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Book Your Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
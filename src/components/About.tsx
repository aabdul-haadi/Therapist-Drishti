import React from 'react';
import { Award, Heart, Users, Globe, CheckCircle, Star } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    { icon: <Award className="w-6 h-6" />, text: "Licensed Clinical Therapist" },
    { icon: <Users className="w-6 h-6" />, text: "500+ Clients Helped" },
    { icon: <Globe className="w-6 h-6" />, text: "Multicultural Expertise" },
    { icon: <Heart className="w-6 h-6" />, text: "Trauma-Informed Care" }
  ];

  const specializations = [
    "Individual Therapy",
    "Trauma Recovery",
    "Cultural Identity Issues",
    "Anxiety & Depression",
    "Relationship Counseling",
    "Life Transitions"
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Drishti Jaisingh - Professional Therapist"
                className="w-full h-[600px] object-cover"
              />
              
              {/* Overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
              
              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl">
                <Heart className="w-12 h-12 text-white" />
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-full border-2 border-white"></div>
                    ))}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-800">500+ Happy Clients</div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
                <span className="text-blue-600 font-semibold uppercase tracking-wide text-sm">About Drishti</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                Meet Your 
                <span className="block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Compassionate Guide
                </span>
              </h2>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  I'm <strong className="text-blue-600">Drishti Jaisingh</strong>, a licensed clinical therapist 
                  with over 5 years of experience in providing compassionate, trauma-informed care. 
                  My journey in mental health began with a deep understanding of the unique challenges 
                  faced by immigrants and multicultural individuals.
                </p>
                
                <p>
                  Specializing in working with <strong className="text-emerald-600">South-East Asian immigrants</strong>, 
                  I provide culturally sensitive therapy that honors your background, values, and experiences. 
                  My approach combines evidence-based therapeutic techniques with cultural awareness, 
                  creating a safe space where healing can truly begin.
                </p>
                
                <p>
                  Through virtual sessions, I offer location-independent therapy that fits into your life, 
                  making mental health support accessible regardless of where you are in the world.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-lg flex items-center justify-center text-blue-600">
                    {achievement.icon}
                  </div>
                  <span className="font-medium text-gray-700 text-sm">
                    {achievement.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Specializations */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Areas of Expertise</h3>
              <div className="grid grid-cols-2 gap-3">
                {specializations.map((spec, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700 font-medium">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold hover:from-blue-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Start Your Healing Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
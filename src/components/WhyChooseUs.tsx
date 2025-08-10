import React from 'react';
import { CheckCircle, Users, Award, Clock, Globe, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Users,
      title: 'Client-Centric Approach',
      description: 'We prioritize understanding your unique business needs and company culture to deliver tailored recruitment solutions that align perfectly with your organizational goals.',
      stats: '98% Client Retention Rate'
    },
    {
      icon: Award,
      title: 'Premium Talent Quality',
      description: 'Our rigorous screening process and extensive talent network ensure we connect you with high-caliber professionals who excel in their roles.',
      stats: '95% First-Year Retention'
    },
    {
      icon: Globe,
      title: 'Advanced Technology',
      description: 'We leverage cutting-edge recruitment technology, AI-powered matching, and comprehensive databases to streamline the hiring process.',
      stats: '50% Faster Placements'
    },
    {
      icon: CheckCircle,
      title: 'Industry Expertise',
      description: 'Deep knowledge of market trends, salary benchmarks, and skill requirements across various industries ensures precise candidate matching.',
      stats: '15+ Industries Served'
    },
    {
      icon: Heart,
      title: 'Ethical Practices',
      description: 'We maintain the highest standards of integrity, transparency, and confidentiality in all our client and candidate interactions.',
      stats: '100% Ethical Compliance'
    },
    {
      icon: Clock,
      title: 'Rapid Turnaround',
      description: 'Our efficient processes and proactive approach ensure quick candidate identification and placement without compromising quality.',
      stats: 'Average 15-Day Placement'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Skillvera</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine industry expertise, cutting-edge technology, and a client-first approach 
            to deliver exceptional recruitment outcomes that drive business success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-gradient-to-br from-white to-gray-50">
              <CardContent className="p-8">
                <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-700 transition-colors">
                  <reason.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{reason.description}</p>
                <div className="text-blue-600 font-semibold text-sm">{reason.stats}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Success Metrics */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Track Record</h3>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Numbers that speak to our commitment to excellence and client success
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Successful Placements', description: 'Across various industries' },
              { number: '150+', label: 'Happy Clients', description: 'Long-term partnerships' },
              { number: '98%', label: 'Client Satisfaction', description: 'Exceptional service quality' },
              { number: '5+', label: 'Years Combined Experience', description: 'Industry expertise' }
            ].map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{metric.number}</div>
                <div className="text-lg font-semibold text-blue-100 mb-1">{metric.label}</div>
                <div className="text-sm text-blue-200">{metric.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
import React from 'react';
import { Users, Search, TrendingUp, Clock, Shield, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'Executive Search',
      description: 'Find C-level executives and senior management professionals who drive organizational success.',
      features: ['Leadership Assessment', 'Market Research', 'Succession Planning']
    },
    {
      icon: Users,
      title: 'Permanent Staffing',
      description: 'Full-time recruitment solutions across all industries and experience levels.',
      features: ['Skills Assessment', 'Cultural Fit Analysis', 'Background Verification']
    },
    {
      icon: Clock,
      title: 'Temporary Staffing',
      description: 'Flexible workforce solutions for project-based and seasonal hiring needs.',
      features: ['Quick Deployment', 'Skill Matching', 'Performance Monitoring']
    },
    {
      icon: TrendingUp,
      title: 'Contract Recruitment',
      description: 'Specialized contractors for specific projects and technical requirements.',
      features: ['Technical Screening', 'Project Management', 'Quality Assurance']
    },
    {
      icon: Shield,
      title: 'RPO Solutions',
      description: 'Complete recruitment process outsourcing for scalable hiring operations.',
      features: ['End-to-End Management', 'Technology Integration', 'Analytics & Reporting']
    },
    {
      icon: Zap,
      title: 'Talent Consulting',
      description: 'Strategic workforce planning and talent acquisition consulting services.',
      features: ['Workforce Strategy', 'Market Intelligence', 'Process Optimization']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive recruitment and staffing solutions tailored to your business needs, 
            from executive search to complete workforce management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader className="pb-4">
                <div className="bg-blue-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Recruitment Process</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach to finding the perfect candidates for your organization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Understanding Requirements', description: 'Deep dive into your needs, culture, and expectations' },
              { step: '02', title: 'Talent Sourcing', description: 'Leverage our network and technology to find candidates' },
              { step: '03', title: 'Screening & Assessment', description: 'Comprehensive evaluation of skills and cultural fit' },
              { step: '04', title: 'Placement & Follow-up', description: 'Smooth onboarding and ongoing support' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h4>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
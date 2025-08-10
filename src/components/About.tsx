import React from 'react';
import { Target, Eye, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Skillvera</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in talent acquisition and workforce management, dedicated to connecting 
            businesses with exceptional talent through innovative recruitment solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
              alt="Professional recruitment consultation"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Transforming Recruitment Since Day One
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              At Skillvera Man power Services, we understand that finding the right talent is crucial 
              for business success. Our experienced team leverages cutting-edge technology and deep 
              industry expertise to deliver tailored recruitment solutions.
            </p>
            <p className="text-lg text-gray-600">
              We pride ourselves on our ethical approach, transparency in all interactions, and 
              commitment to understanding our clients' unique needs to provide customized staffing solutions.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl">
            <div className="flex items-center mb-6">
              <div className="bg-blue-600 p-3 rounded-lg mr-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To connect businesses with the best possible talent by providing customized recruitment 
              and staffing solutions, ensuring a seamless hiring process and optimizing workforce 
              performance for sustained business growth.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl">
            <div className="flex items-center mb-6">
              <div className="bg-green-600 p-3 rounded-lg mr-4">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To be the trusted partner for organizations, recognized for our expertise in identifying 
              and placing top talent, contributing significantly to client success and shaping the 
              future of workforce management.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { title: 'Client Focus', description: 'Understanding and tailoring solutions to client needs' },
              { title: 'Talent Quality', description: 'Finding high-caliber candidates that perfectly fit' },
              { title: 'Innovation', description: 'Using advanced recruitment strategies and technology' },
              { title: 'Market Expertise', description: 'Deep knowledge of industry trends and talent pools' },
              { title: 'Ethical Practices', description: 'Commitment to integrity and transparency' }
            ].map((value, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import React from 'react';

const BusinessManagementSection = React.forwardRef((props, ref) => {
  const programs = [
    {
      title: "Bachelor of Science in Hospitality Management (BSHM)",
      subtitle: "(BOT Resolution No. 62, s. 2016)",
      description: "Curriculum aims to produce service-efficient graduates oriented with professional skills and competencies that will contribute to the development of global hotel, restaurant and tourism industry",
      objectives: [
        "Develop professional skills for global hospitality industry",
        "Produce service-efficient graduates",
        "Contribute to tourism industry development",
        "Enhance competencies for hotel and restaurant management"
      ]
    }
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COLLEGE OF BUSINESS AND MANAGEMENT</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The <strong>College of Business and Management</strong> prepares students for leadership roles in various business sectors, 
            focusing on developing entrepreneurial skills, management competencies, and industry-ready professionals.
          </p>
        </div>

        {/* Programs */}
        <div className="space-y-12">
          {programs.map((program, index) => (
            <div key={index} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold text-[#3eb489]">{program.title}</h3>
                <p className="text-gray-600 mt-2">{program.subtitle}</p>
              </div>

              {program.description && (
                <p className="text-lg text-gray-700 text-center mb-6 leading-relaxed">
                  {program.description}
                </p>
              )}

              {program.objectives && (
                <div className="mt-6">
                  <h4 className="text-xl font-bold text-[#3eb489] mb-4 text-center">Program Objectives</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {program.objectives.map((objective, objIndex) => (
                      <div key={objIndex} className="flex items-center space-x-3 bg-white p-4 rounded-lg border border-gray-200">
                        <div className="w-3 h-3 bg-[#3eb489] rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700">{objective}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default BusinessManagementSection;
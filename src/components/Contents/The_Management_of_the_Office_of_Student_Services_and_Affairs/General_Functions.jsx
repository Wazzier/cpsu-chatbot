import React from 'react';

const GeneralFunctions = React.forwardRef((props, ref) => {
  const serviceCategories = [
    {
      title: "Student Welfare Services",
      services: [
        "Information and Orientation Services",
        "Counseling and Guidance Services", 
        "Career and Job Placement Services",
        "Economic Enterprise Development",
        "Student Handbook Development"
      ]
    },
    {
      title: "Student Development",
      services: [
        "Student Activities",
        "Student Organizations and Activities",
        "Leadership Training",
        "Supreme Student Government (SSG)",
        "Future Leaders of the Philippines (FLP)",
        "Student Discipline", 
        "Student Publication",
        "CPSU Yearbook"
      ]
    },
    {
      title: "Institutional Student Programs and Services",
      services: [
        "Admission Services",
        "Scholarships and Financial Assistance Program",
        "Food Services",
        "Medical Health Services",
        "Safety Services",
        "Security Services",
        "Student Housing and Residential Services",
        "Multi-Faith Services",
        "Foreign/International Student Services",
        "Services for Students with Special/Specific Needs",
        "Cultural Arts Development Program",
        "Sports Development Program",
        "University Marching Band Unit",
        "Social and Community Involvement Programs",
        "Ancillary Services",
        "Other Related Programs and Services"
      ]
    }
  ];

  const additionalCategories = [
    "Research on Student Affairs and Services",
    "Monitoring and Evaluation", 
    "Rewards and Incentives"
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">GENERAL FUNCTIONS OF THE DEAN FOR STUDENT SERVICES AND AFFAIRS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* CHED Reference */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            In accordance with CHED Memorandum Order 09, series 2013, otherwise known as the 
            'Enhanced Policies and Guidelines on Students Affairs and Services'
          </p>
        </div>

        {/* Introduction */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The Dean for Student Services and Affairs reports directly to the Vice-President for Academic Affairs 
            and carries out the following general functions:
          </p>
        </div>

        {/* Main Functions */}
        <div className="space-y-8 mb-12">
          {[
            {
              number: "1",
              description: "Assists the Vice-President for Academic Affairs in promoting the programs, projects and activities of the Academic Affairs."
            },
            {
              number: "2", 
              description: "Assists the Vice-President for Academic Affairs in promoting the welfare of, and maintaining discipline among students."
            },
            {
              number: "3",
              description: "Supervises and coordinates the operation of offices/units in-charge of student welfare, development, services and programs in the state university."
            }
          ].map((func, index) => (
            <div key={index} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <div className="flex items-start space-x-4">
                <div className="bg-[#3eb489] text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold text-lg">
                  {func.number}
                </div>
                <p className="text-lg text-gray-700 leading-relaxed pt-2">
                  {func.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Service Categories */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-[#3eb489] text-center mb-8">Supervised Services & Programs</h3>
          
          {/* Main Service Categories */}
          {serviceCategories.map((category, index) => (
            <div key={index} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-[#3eb489]">{category.title}</h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {category.services.map((service, serviceIndex) => (
                  <div key={serviceIndex} className="flex items-center space-x-3 bg-white p-4 rounded-lg border border-gray-200">
                    <div className="w-2 h-2 bg-[#3eb489] rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Additional Categories */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <div className="text-center mb-6">
              <h4 className="text-2xl font-bold text-[#3eb489]">Additional Key Areas</h4>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {additionalCategories.map((category, index) => (
                <div key={index} className="bg-white rounded-xl p-6 text-center border border-gray-200 shadow-sm">
                  <div className="w-16 h-16 bg-[#3eb489] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">
                      {String.fromCharCode(65 + serviceCategories.length + index)}
                    </span>
                  </div>
                  <h5 className="font-semibold text-gray-800">{category}</h5>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-12 bg-gradient-to-r from-[#3eb489]/10 to-[#2d8b6d]/10 rounded-2xl p-8 border border-[#3eb489]/30">
          <h3 className="text-2xl font-bold text-[#3eb489] text-center mb-4">Comprehensive Student Support</h3>
          <p className="text-lg text-gray-700 text-center leading-relaxed">
            The Dean for Student Services and Affairs ensures the holistic development and well-being of students 
            through comprehensive programs and services that complement academic excellence and prepare students 
            for successful careers and responsible citizenship.
          </p>
        </div>
      </div>
    </section>
  );
});

export default GeneralFunctions;
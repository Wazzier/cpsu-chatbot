import React from 'react';

const EngineeringSection = React.forwardRef((props, ref) => {
  const programs = [
    {
      name: "Bachelor of Science in Agricultural and Bio-Systems Engineering (BSABE)",
      resolution: "(BOT Resolution No. 09, s. 2007; and Amendments approved by the CPSU Board of Regents' Regular Meeting)",
      icon: "🌱"
    },
    {
      name: "Bachelor of Science in Electrical Engineering (BSEE)",
      resolution: "(BOT Resolution No. 37, s. 2007)",
      icon: "⚡"
    },
    {
      name: "Bachelor of Science in Mechanical Engineering (BSME)",
      resolution: "(BOT Resolution No. 37, s. 2007)",
      icon: "⚙️"
    }
  ];

  const objectives = [
    "Train students in application of engineering principles for techno-industrial development",
    "Prepare students to become professionals with entry-level competencies",
    "Develop student potentials in engineering business enterprise",
    "Instill concern for preservation and protection of natural environment"
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COLLEGE OF ENGINEERING</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The <strong>College of Engineering</strong> aims to train students in the application of engineering principles 
            particularly in the solution of problems related to techno-industrial development.
          </p>
          
          {/* Objectives */}
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div>
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Our Objectives</h3>
              <ul className="space-y-3">
                {objectives.map((objective, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Program Features</h3>
              <div className="space-y-3">
                {[
                  "Hands-on engineering projects",
                  "Industry partnerships and internships",
                  "Modern laboratory facilities",
                  "Research and development opportunities",
                  "Professional engineering preparation"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#3eb489] rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Programs */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <h3 className="text-3xl font-bold text-[#3eb489] mb-8 text-center">Engineering Programs</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 group">
                <div className="text-center mb-4">
                  <span className="text-4xl">{program.icon}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-800 mb-3 text-center group-hover:text-[#3eb489] transition-colors duration-300">
                  {program.name}
                </h4>
                <p className="text-xs text-gray-500 text-center">{program.resolution}</p>
                <div className="mt-4 flex justify-center">
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default EngineeringSection;
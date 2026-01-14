import React from 'react';

const ArtsSciencesSection = React.forwardRef((props, ref) => {
  const programs = [
    {
      title: "Bachelor of Science in Applied Statistics (BSAS)",
      subtitle: "(BOT Resolution No. 16, s. 2006)",
      description: "Focuses on quantitative and qualitative decision-making useful to various fields of discipline"
    },
    {
      title: "Bachelor of Arts (AB)",
      subtitle: "Major in English (BOT Resolution No. 09, s. 2007)",
      description: "Develops critical thinking and effective communication skills"
    },
    {
      title: "Bachelor of Arts (AB)",
      subtitle: "Social Science (BOT Resolution No. 09, s. 2007)",
      description: "Provides understanding of human society and social relationships"
    }
  ];

  const collegeObjectives = [
    "Develop critical thinking and effective communication",
    "Form sound judgment and values formation",
    "Provide competence for immediate gainful employment",
    "Establish foundation for further studies",
    "Enhance quantitative and qualitative decision-making",
    "Equip students with logical thinking skills"
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COLLEGE OF ARTS AND SCIENCES</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The <strong>College of Arts and Sciences</strong> aims to develop critical thinking, effective communication, 
            sound judgment and formation of values. Students develop competence in their chosen field of specialization 
            necessary for immediate gainful employment and foundation for further studies.
          </p>
          
          {/* Objectives */}
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Our Objectives</h3>
              <ul className="space-y-3">
                {collegeObjectives.slice(0, 3).map((objective, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">&nbsp;</h3>
              <ul className="space-y-3">
                {collegeObjectives.slice(3).map((objective, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Programs */}
        <div className="space-y-8">
          {programs.map((program, index) => (
            <div key={index} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-[#3eb489]">{program.title}</h3>
                <p className="text-gray-600 mt-1">{program.subtitle}</p>
              </div>

              {program.description && (
                <p className="text-gray-700 text-center leading-relaxed">
                  {program.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* College Environment */}
        <div className="mt-12 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200">
          <h3 className="text-2xl font-bold text-purple-800 mb-4 text-center">College Environment</h3>
          <p className="text-gray-700 text-center">
            The College of Arts and Sciences maintains an environment of courteous, cheerful, caring, and confident college students, 
            fostering an atmosphere conducive to academic excellence and personal growth.
          </p>
        </div>

        {/* Program Features */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-3xl font-bold text-[#3eb489]">Analytical</div>
            <div className="text-sm text-gray-600 mt-2">Critical Thinking Skills</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-3xl font-bold text-[#3eb489]">Versatile</div>
            <div className="text-sm text-gray-600 mt-2">Multiple Career Paths</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="text-3xl font-bold text-[#3eb489]">Foundation</div>
            <div className="text-sm text-gray-600 mt-2">Graduate Studies Prep</div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default ArtsSciencesSection;
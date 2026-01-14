import React from 'react';

const CriminalJusticeSection = React.forwardRef((props, ref) => {
  const programs = [
    {
      title: "Bachelor of Science in Criminology",
      subtitle: "(BOT Resolution No. 37, s. 2007; Amendments approved through BOR Resolution No. 10, s. 2015)",
      description: "Curriculum aims to produce service-efficient graduates oriented with professional skills and competencies",
      objectives: [
        "Crime prevention and detection",
        "Law enforcement excellence",
        "Scientific crime investigation",
        "Correctional administration"
      ]
    }
  ];

  const collegeObjectives = [
    "Provide community with professionally competent and morally upright graduates",
    "Deliver efficient services in crime prevention and detection",
    "Foster values of leadership, integrity, accountability and responsibility",
    "Prepare students for careers in criminal justice system",
    "Encourage research on criminal behavior and justice responses"
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COLLEGE OF CRIMINAL JUSTICE EDUCATION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The <strong>College of Criminal Justice Education</strong> endeavors to provide the community with professionally competent
            and morally upright graduates who can deliver efficient and effective services in crime prevention, crime detection and
            investigation, law enforcement, and custody and rehabilitation of offenders.
          </p>
          
          {/* Objectives */}
          <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200 mt-8">
            <h3 className="text-2xl font-bold text-red-800 mb-4">College Objectives</h3>
            <ul className="space-y-3">
              {collegeObjectives.map((objective, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span className="text-gray-700">{objective}</span>
                </li>
              ))}
            </ul>
          </div>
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
                  <h4 className="text-xl font-bold text-[#3eb489] mb-4 text-center">Program Focus Areas</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {program.objectives.map((objective, objIndex) => (
                      <div key={objIndex} className="flex items-center space-x-3 bg-white p-4 rounded-lg border border-gray-200">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-red-600 font-bold">{objIndex + 1}</span>
                        </div>
                        <span className="text-gray-700 font-medium">{objective}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Career Paths */}
        <div className="mt-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Career Opportunities</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Law Enforcement",
              "Crime Investigation",
              "Forensic Science",
              "Correctional Services",
              "Security Management",
              "Legal Services",
              "Intelligence Analysis",
              "Public Safety"
            ].map((career, index) => (
              <div key={index} className="text-center p-3 bg-white rounded-lg shadow-sm">
                <span className="text-sm text-gray-700">{career}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default CriminalJusticeSection;
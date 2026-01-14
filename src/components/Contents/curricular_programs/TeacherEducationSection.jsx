import React from 'react';

const TeacherEducationSection = React.forwardRef((props, ref) => {
  const programs = [
    {
      title: "BACHELOR OF ELEMENTARY EDUCATION (BEEd)",
      majors: [
        {
          name: "General Education",
          resolution: "BOT Resolution No. 16, s. 2006; Amendments approved through BOR Resolution No. 17, s. 2013 and BOR Resolution No. 11, s. 2015"
        },
        {
          name: "Preschool Education",
          resolution: "BOR Resolution No. 34, s. 2012"
        }
      ]
    },
    {
      title: "BACHELOR OF SECONDARY EDUCATION (BSEd)",
      resolution: "BOT Resolution No. 16, s. 2006; Amendments approved by BOR Resolution No. 11, s. 2015",
      majors: [
        {
          name: "English Filipino",
          resolution: "BOT Resolution No. 19, s. 2010"
        },
        {
          name: "Mathematics",
          resolution: "BOT Resolution No. 16, s. 2006; Amendments approved through BOT Resolution No. 18, s. 2010"
        },
        {
          name: "General Science",
          resolution: "BOT Resolution No. 16, s. 2006"
        },
        {
          name: "Biological Science",
          resolution: "BOT Resolution No. 18, s. 2010"
        },
        {
          name: "MAPEH (Music, Arts, Physical Education and Health)",
          resolution: "BOT Resolution No. 09, s. 2007; Amendments approved through BOT Resolution No. 18, s.2010"
        },
        {
          name: "Bachelor in Physical Education (BPE) - Major in School Physical Education",
          resolution: "BOT Resolution No. 12, s. 2012; Amendments approved through BOR Resolution No. 11, s. 2015"
        }
      ]
    }
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COLLEGE OF TEACHER EDUCATION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The <strong>College of Teacher Education</strong> aims to bring about a culture of excellence among education students 
            imbued with academic freedom in education and research advancement, professional innovations, and sustained promotion 
            of quality education to produce noble educators, leaders and planners as responsive agents of change.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To nurture teacher education students with scientific knowledge and competent skills in their specialized disciplines, 
                sustain collaborative projects and secure updated programs in research, extension, instruction and production for local, 
                national and international development and competitiveness.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Our Values</h3>
              <p className="text-gray-700 leading-relaxed">
                The College composes of educators with moral and spiritual values, virtues and attributes as molders of the young minds 
                and advocates of progressive leadership and human resource training which nurture a sense of self-respect, independence, 
                self-sufficiency and appreciation of the dignity of labor among teacher education students.
              </p>
            </div>
          </div>
        </div>

        {/* Programs */}
        <div className="space-y-12">
          {programs.map((program, index) => (
            <div key={index} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-[#3eb489]">{program.title}</h3>
                {program.resolution && (
                  <p className="text-gray-600 mt-2 text-sm">{program.resolution}</p>
                )}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {program.majors.map((major, majorIndex) => (
                  <div key={majorIndex} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
                    <h4 className="text-lg font-bold text-[#3eb489] mb-3 text-center">{major.name}</h4>
                    <p className="text-xs text-gray-500 text-center">{major.resolution}</p>
                    <div className="mt-4 flex justify-center">
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default TeacherEducationSection;
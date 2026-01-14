import React from 'react';

const ComputerStudiesSection = React.forwardRef((props, ref) => {
  const programs = [
    {
      title: "",
      majors: [
        {
          name: "Bachelor of Science in Information Technology (BSIT)",
          resolution: "(BOT Resolution No. 50, s. 2007)"
        },
        {
          name: "Bachelor of Science in Information System (BSIS)",
          resolution: "(BOT Resolution No. 50, s. 2007)"
        },
        {
          name: "Bachelor of Science in Computer Engineering (BSCoE)",
          resolution: "(BOT Resolution No. 50, s. 2007)"
        }
      ]
    },
    
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CCOLLEGE OF COMPUTER STUDIES</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The <strong>College of Computer Studies</strong> endeavors to provide holistic, quality and affordable IT-based education in order
to produce competent professionals and leaders in the world of computer technology who responds to the needs of
the fast-changing world. 
          </p>
          
          <div >
            <div>
              <p>
                It prepares its students to become professionals with entry-level competencies.
              </p>
              <p>It enables students to reach a maximum knowledge of information and communication technology and
understanding the field of the fast growing technology.</p>
              <p>It wants to prepare students to become effective and profitable designers and developers of computing solutions.</p>
              <p>It aims to enable students to get an affordable education in all fields of institutional learning.
</p>
              <p>It wants to enable students to develop the social, physical, intellectual and moral aspects of life.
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

export default ComputerStudiesSection;
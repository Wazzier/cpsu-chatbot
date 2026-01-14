import React from 'react';

const AgricultureForestrySection = React.forwardRef((props, ref) => {
  const programs = [
    {
      title: "Bachelor of Science in Agriculture (BSA)",
      subtitle: "(Revised by BOT Resolution No. 08, s. 2007)",
      majors: [
        {
          name: "Animal Science",
          description: "Endeavors to train and develop students in the field of Animal Husbandry and Veterinary Science and be able to translate and reinforce new ideas and techniques that foster scientific investigative undertakings.",
          objectives: [
            "Educate and develop students in the rudiments of Animal Science as fundamental area of Agriculture",
            "Provide state-of-the-art quality instruction in Animal Science for competitive edge locally and globally",
            "Train students to be creative thinkers in new ideas useful in Animal Science",
            "Teach students to produce animal products optimally as a source of healthy foods",
            "Inculcate economic principles in animal husbandry for sustainable agricultural productivity"
          ]
        },
        {
          name: "Crop Science",
          description: "Endeavors to develop individuals equipped with knowledge and skills in technical agriculture for increased productivity and economic stability.",
          objectives: [
            "Produce highly qualified and globally competitive graduates with managerial capability",
            "Conduct and maintain relevant research in Crop Science for community development"
          ]
        }
      ]
    },
    {
      title: "Bachelor of Science in Agri-Business (BSAB)",
      subtitle: "(Revised by BOT Resolution No. 08, s. 2007)",
      description: "Aims to produce competent and excellence-driven graduates with a compassionate God-loving heart who will actively participate and contribute in developing a sustainable and productive agricultural business industry."
    },
    {
      title: "Bachelor in Sugar Technology (BST)",
      subtitle: "(BOT Resolution No. 16, s. 2006)",
      description: "Endeavors to assist students with the newest innovation and updated information in sugarcane production and manufacturing.",
      objectives: [
        "Expose students to different stations in sugar factory through field trips and on-the-job training",
        "Respond to increasing demands of sugar industry for skillfully trained sugar technologists",
        "Train competent sugar technologists for empowerment and countryside development",
        "Produce graduates with excellent managerial competence in sugar industries",
        "Equip students with entrepreneurial competence for self-empowerment"
      ]
    },
    {
      title: "Bachelor of Science in Forestry (BSF)",
      subtitle: "(Revised by BOT Resolution No. 08, s. 2007)",
      description: "Endeavors to produce graduates who are technically, emotionally and physically fit to assume the role of effective and efficient forestry agents for national development.",
      objectives: [
        "Conduct timely researches useful in addressing pressing forestry issues",
        "Integrate social forestry concern in every aspect of the College's endeavor",
        "Demonstrate harmonious practice of forestry utilization and protection activities",
        "Exhaust all possible means to assure the competence of the College of Forestry to carry on the above-mentioned objectives."
      ]
    }
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COLLEGE OF AGRICULTURE AND FORESTRY</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* Approval Info */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            Approved by the CPSU Board of Regents' 79th Regular Board Meeting held at Commission on Higher Education Central Office, 
            Higher Education Development Center Building, CP Garcia Avenue, University of the Philippines Campus, Diliman, Quezon City, 
            dated June 22, 2016 per Resolution No. 27, s.2016; Amendments approved by the CPSU Board of Regents' 83rd Regular Meeting 
            held at Carlos Hilado Memorial State College, Talisay City, Negros Occidental on June 21, 2017 per Resolution No. 39, s. 2017.
          </p>
        </div>

        {/* College Mission */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            This College endeavors to train and produce competent graduates who are equipped in research with quality instruction, 
            extension programs, production facilities and entrepreneurial attitude to meet the challenges and demands of agro-industrial, 
            commercial and services industries of a diverse and highly globalized society.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#3eb489]">Our Objectives</h3>
              <ul className="space-y-3">
                {[
                  "Develop skilled individuals with updated knowledge in technical agriculture",
                  "Train competent agriculturists for sustainable countryside development",
                  "Produce graduates with excellent managerial competence",
                  "Equip students with entrepreneurial competence for self-employment",
                  "Develop quality research culture through research undertakings",
                  "Immerse students in community extension service activities",
                  "Establish linkages with government and non-government organizations"
                ].map((objective, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Program Highlights</h3>
              <div className="space-y-3">
                {[
                  "Hands-on training in modern agricultural techniques",
                  "Industry immersion and on-the-job training",
                  "Research and development opportunities",
                  "Entrepreneurship and business management",
                  "Community extension services",
                  "International standards education"
                ].map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-[#3eb489] rounded-full"></div>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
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

              {program.majors && (
                <div className="grid md:grid-cols-2 gap-8">
                  {program.majors.map((major, majorIndex) => (
                    <div key={majorIndex} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                      <h4 className="text-xl font-bold text-[#3eb489] mb-3">{major.name}</h4>
                      <p className="text-gray-600 mb-4">{major.description}</p>
                      <ul className="space-y-2">
                        {major.objectives.map((objective, objIndex) => (
                          <li key={objIndex} className="flex items-start text-sm text-gray-700">
                            <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                            {objective}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {program.objectives && (
                <div className="mt-6">
                  <h4 className="text-xl font-bold text-[#3eb489] mb-4">Program Objectives</h4>
                  <ul className="space-y-3">
                    {program.objectives.map((objective, objIndex) => (
                      <li key={objIndex} className="flex items-start">
                        <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-gray-700">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default AgricultureForestrySection;
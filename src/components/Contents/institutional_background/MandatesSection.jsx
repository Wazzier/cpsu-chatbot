import React from 'react';

const MandatesSection = React.forwardRef((props, ref) => {
  const objectives = [
    "Enhance human resource capability;",
    "Promote and nurture technology-driven culture;",
    "Create and deliver new, innovative technologies; and",
    "Establish effective, 'green' and resilient infrastructure and facilities.",
  ];

  const SectionHeader = ({ title, subtitle }) => (
    <div className="text-center mb-8">
      <h3 className="text-3xl font-bold text-[#3eb489] mb-2">{title}</h3>
      {subtitle && <p className="text-gray-600 text-sm">{subtitle}</p>}
    </div>
  );

  const LanguageSection = ({ title, content, isList = false }) => (
    <div className="mb-6">
      <h4 className="text-xl font-bold text-[#3eb489] mb-3">{title}</h4>
      {isList ? (
        <ul className="space-y-2">
          {content.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-700 leading-relaxed">{content}</p>
      )}
    </div>
  );

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">INSTITUTIONAL MANDATES OF CPSU</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12 space-y-12">
        {/* Philosophy */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <SectionHeader title="CPSU PHILOSOPHY" />
           <div className="text-center">
              <p className="text-2xl font-bold text-gray-800 mb-4">
                Decent, affordable education for sustainable productivity and global competitiveness under an atmosphere of academic freedom.
              </p>
            </div>
          <div className="grid md:grid-cols-1 gap-8">
            <LanguageSection 
              title="Hiligaynon" 
              content="Desente kag kasarangan nga edukasyon para sa padayon nga pagka-produktibo kag pangkalibutanon nga pagpakigkompetisyon sa idalom sang kahilwayan sa akademya." 
            />
            <LanguageSection 
              title="Cebuano" 
              content="Desente ug kasarangan nga edukasyon para sa kanunay nga pagkamabungahon alang sa pangkalibutanong lumba ilalum sa gawasnong akademya." 
            />
          </div>
        </div>

        {/* Vision */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <SectionHeader 
            title="CPSU VISION" 
            subtitle="(Amendments approved by the CPSU Board of Regents' 96th Regular Meeting held on October 23, 2019 at Marriot Hotel, Iloilo City per Resolution No. 46, s. 2019)"
          />
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800 mb-4">
                CPSU as the leading technology-driven and multi-disciplinary University by 2030.
              </p>
            </div>
            <div className="grid md:grid-cols-1 gap-6">
              <LanguageSection 
                title="Hiligaynon" 
                content="CPSU bilang nagapanguna nga Unibersidad sa patag sang nagkalain-lain nga teknolohiya kag disiplina sa pag-abot sang 2030." 
              />
              <LanguageSection 
                title="Cebuano" 
                content="CPSU ang nag-unang Unibersidad sa natag sa nakadaiyang teknolohiya ug disiplina sa tuig 2030." 
              />
            </div>
          </div>
        </div>

        {/* Mission */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <SectionHeader 
            title="CPSU MISSION" 
            subtitle="(Amendments approved by the CPSU Board of Regents' 96th Regular Meeting held on October 23, 2019 at Marriot Hotel, Iloilo City per Resolution No. 46, s. 2019)"
          />
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-xl font-bold text-gray-800">
                CPSU is committed to produce competent graduates who can generate and extend leading technologies in multi-disciplinary areas beneficial to the community.
              </p>
            </div>
            <div className="grid md:grid-cols-1 gap-6">
              <LanguageSection 
                title="Hiligaynon" 
                content="Ang CPSU komitedo nga makaprodukto sang mga dekalidad nga propesyunal nga makahanas kag makapa-ambit sang nagkalain-lain nga teknolohiya nga makahatag benepisyo sa komunidad." 
              />
              <LanguageSection 
                title="Cebuano" 
                content="Ang CPSU komitido nga magaprodukto ug dekalidad nga mga propesyunal nga may kahanas ug kahibalo sa paghimo ug pakig-ambit sa nagkalain-lain nga mga teknolohiya nga mapahimuslan sa komunidad." 
              />
            </div>
          </div>
        </div>

        {/* Objectives */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <SectionHeader 
            title="CPSU OBJECTIVES" 
            subtitle="(Amendments approved by the CPSU Board of Regents' 96th Regular Meeting held on October 23, 2019 at Marriot Hotel, Iloilo City per Resolution No. 46, s. 2019)"
          />
          <p className='"text-xl font-bold text-gray-800"'>CPSU commits to deliver quality higher and advanced education through instruction, research,
extension, production, and administrative support services. </p>
          <div className="space-y-4">
            {objectives.map((objective, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
                <span className="w-8 h-8 bg-[#3eb489] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </span>
                <p className="flex-1 text-gray-700">{objective}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CPSU QUALITY POLICY*/}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <SectionHeader 
            title="CPSU QUALITY POLICY" 
            subtitle="(Amendments approved through CPSU BOR Resolution No. 96, S. 2018)"
          />
          <div className="space-y-4">
            {objectives.map((objective, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
                <span className="w-8 h-8 bg-[#3eb489] text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                  {index + 1}
                </span>
                <p className="flex-1 text-gray-700">{objective}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <SectionHeader 
            title="CPSU CORE VALUES" 
            subtitle="(Approved by the CPSU Board of Regents' 96th Regular Meeting held on October 23, 2019 at Marriot Hotel, Iloilo City per Resolution No. 46, s. 2019)"
          />
          <div className="space-y-6">
            {[
              { letter: "C", value: "ommitted: active engagement and dedication towards achievement of university goals and objectives." },
              { letter: "P", value: "roductive: strengthened work performance to achieve efficient and effective results." },
              { letter: "S", value: "ensitive: promotion of gender-responsive, gender-inclusive and gender-fair university ambiance." },
              { letter: "U", value: "nselfish Service: exhibiting worthwhile services for the welfare of the common good." }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#3eb489] text-white rounded-full flex items-center justify-center flex-shrink-0 text-xl font-bold">
                  {item.letter}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed pt-2">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default MandatesSection;
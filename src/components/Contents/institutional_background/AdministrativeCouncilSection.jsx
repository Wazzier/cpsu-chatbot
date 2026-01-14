import React from 'react';

const AdministrativeCouncilSection = React.forwardRef((props, ref) => {
  const administrativeCouncilData = [
    { name: "MORACA, Aladino C., PhD", position: "SUC President II/Chair" },
    { name: "BADAJOS, Marc Alexei Caesar B., PhD", position: "VP for Finance and Administration/Vice Chair" },
    { name: "ABELLO, Fernando D., PhD", position: "VP for Academic Affairs" },
    { name: "BACOLOD, Michael M., PhD", position: "Dean, College of Arts and Sciences (CAS)" },
    { name: "COFINO, Chester L., PhD", position: "Dean, College of Computer Studies (CCS)" },
    { name: "HUCALINAS, Merfe C., PhD", position: "Dean, College of Teacher Education (CoTEd)" },
    { name: "IGNACIO, Sheila A.", position: "Dean, College of Business and Management (CBM)" },
    { name: "JUANCE, Shenai F.", position: "Dean, College of Criminal Justice Education (CCJE)" },
    { name: "MONTINOLA, Kris V.", position: "Dean, College of Engineering (CoE)" },
    { name: "PEDROSA, Hanzel L., PhD", position: "Dean, College of Agriculture and Forestry (CAF)" },
    { name: "ALFARAS, Riza Stephanie A., EdD", position: "Dean, Graduate School" },
    { name: "JAREÑO, Pilipinas Ma. D., PhD", position: "Dean, Office of Student Services and Affairs (OSSA)" },
    { name: "BADAJOS, Maria Cristina C.", position: "Director, Planning and Development Office" },
    { name: "BILLEN, Dominic L.", position: "Director, Environmental Management Services" },
    { name: "CARPIO, Flora L., PhD", position: "Director, Development Communication and Information Office" },
    { name: "CASTOR, Salvador C., PhD", position: "Director, National Service Training Program (NSTP)" },
    { name: "CASTRO, Eleanor F, PhD", position: "Director, Curriculum Planning and Development" },
    { name: "CALUGCUGAN, Shirley A., PhD", position: "Director, Gender and Development (GAD) Program" },
    { name: "DEGILLO, Jimmy O., PhD", position: "Director, Community Extension Services" },
    { name: "DEOCARES, Moody S., Ph.D.", position: "Director, Physical, Plant and Facilities/General Services Office" },
    { name: "EMOY, Josephine Asuncion R., PhD", position: "Director, Instructional Materials Production & Development Center" },
    { name: "ESCORIAL, Ryan B., DIT", position: "Director, Management Information System (MIS)" },
    { name: "JUNGCO, Grenny I., PhD", position: "Director, Office of Quality Assurance" },
    { name: "LEDUNA, Mary Grace Noreen P., PhD", position: "Director, Training Services" },
    { name: "LUMBA, Angelie Rose L., PhD", position: "Director, Research and Development Services" },
    { name: "MALACAPAY, Marjon C., PhD", position: "Director, Review for Licensure Examination" },
    { name: "MARIÑO, Eleuterio D. III", position: "Director, Project Management and Monitoring Office" },
    { name: "NALAGON, Alejandro E., PhD", position: "Director, Disaster Risk Reduction Management (DRRM)" },
    { name: "PEDROSA, Maryvic P., PhD", position: "Director for Production and Enterprise Development Office" },
    { name: "ROBLES, Rachel T.", position: "Director for Kinetics, Sports and Cultural Development" },
    { name: "SERISOLA, Janet P.", position: "Director, Intellectual Property Management / Director, Financial Management Services" },
    { name: "BALOGO, Ken M.", position: "Administrator, CPSU-San Carlos Campus" },
    { name: "BORRES, Germa T., PhD", position: "Administrator, CPSU-Cauayan Campus" },
    { name: "ESCOBER, Joe-an Mae G., PhD", position: "Director, International Affairs / Coordinator, CPSU-Murcia Extension Class" },
    { name: "FERRARIS, Ervin P., PhD", position: "Administrator, CPSU-Sipalay Campus" },
    { name: "PAJARILLO, JUNO, PhD", position: "Administrator, CPSU-Victorias Campus" },
    { name: "GEQUILLANA, Rosemie G., PhD", position: "Administrator, CPSU-Moises Padilla Campus" },
    { name: "LACIDA, Jr., Willie L.", position: "Administrator, CPSU-Ilog Campus" },
    { name: "MISAJON, Chim C., PhD", position: "Administrator, CPSU-Candoni Campus" },
    { name: "PANGANIBAN, Gladys L.", position: "Administrator, CPSU-Hinoba-an Campus" },
    { name: "PREDO, Gregorio D.", position: "Administrator, CPSU-Hinigaran Campus" },
    { name: "MANANAP, Manelyn L., PhD", position: "Coordinator, CPSU-Valladolid Extension Class" },
    { name: "BESANA, Kristine P.", position: "Procurement Officer" },
    { name: "BOLINAS, Henry C., PhD", position: "Chief Administrative Officer" },
    { name: "DURAN, Kristine C.", position: "Coordinator, Medical Health Services" },
    { name: "FETILUNA, Julius R.", position: "University Librarian" },
    { name: "LLAMAS, Ma. Socorro T.", position: "Head, Supply Office" },
    { name: "LOBRIQUE, Rhonelo M.", position: "University Registrar" },
    { name: "PONTINO, Joel", position: "Head, Security Unit" },
    { name: "SUMONGSONG, Elfred", position: "University Accountant" },
    { name: "TOLEDO, Jane T.", position: "Records Officer" },
    { name: "TRIO, Vicente M.", position: "Budget Officer" },
    { name: "VARGAS, Freia L., PhD", position: "Human Resource Management Officer" },
  ];

  // Group by position type for better organization
  const groupedMembers = administrativeCouncilData.reduce((acc, member) => {
    const positionType = member.position.split('/')[0].split(',')[0]; // Get main position category
    const category = positionType.includes('President') ? 'Executive Leadership' :
                    positionType.includes('VP') ? 'Vice Presidents' :
                    positionType.includes('Dean') ? 'Deans' :
                    positionType.includes('Director') ? 'Directors' :
                    positionType.includes('Administrator') ? 'Campus Administrators' :
                    'Administrative Officers';
    
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(member);
    return acc;
  }, {});

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CPSU Administrative Council</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* Introduction */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p className="text-xl leading-relaxed">
            The Administrative Council consists of the President of the state university as Chairman, the Vice President,
            Deans, Directors and other university officials of equal rank whose duty is to review and recommend policies governing
            the administration, management and development planning of the state university as approved by the Board.
          </p>
        </div>

        {/* Administrative Council Members */}
        <div className="space-y-8">
          {Object.entries(groupedMembers).map(([category, members]) => (
            <div key={category} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <h3 className="text-2xl font-bold text-[#3eb489] mb-4 pb-2 border-b-2 border-[#3eb489] inline-block">
                {category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {members.map((member, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 group">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-[#3eb489] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300"></div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 group-hover:text-[#3eb489] transition-colors duration-300">
                          {member.name}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">{member.position}</p>
                      </div>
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

export default AdministrativeCouncilSection;
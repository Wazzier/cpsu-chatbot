import React, { useState } from 'react';

const AcademicCouncilSection = React.forwardRef((props, ref) => {
  const academicMembers = [
    { name: "MORACA, Aladino C., PhD", position: "President / Chairman", campus: "KABANKALAN CAMPUS" },
    { name: "ABELLO, Fernando D., PhD", position: "VPAA / Vice-Chairman", campus: "KABANKALAN CAMPUS" },
    { name: "CASTRO, Alfredo Jr. U., PhD", position: "Professor 6", campus: "KABANKALAN CAMPUS" },
    { name: "DAGUNAN, Mary Ann S., PhD", position: "Professor 6", campus: "KABANKALAN CAMPUS" },
    { name: "CASTRO, Eleanor F.", position: "Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "ALFARAS, Riza Stephanie A.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "ANTONIO, Milagros M.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "BACHILLER, Roland Marcel R.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "BADAJOS, Marc Alexei Caesar B.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "BESANA, Victoria P.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "BORRES, Germa T.", position: "Associate Professor 5", campus: "CAUAYAN CAMPUS" },
    { name: "CANONO, Reynaldo J.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "CASTOR, Salvador C. Jr.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "DEJAÑO, Bayani J.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "JAREÑO, Pilipinas Ma. D.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "JUNGCO, Grenny I.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "PEREZ, Desiree Joy D.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "PEREZ, Evangeline P.", position: "Associate Professor 5", campus: "CAUAYAN CAMPUS" },
    { name: "POSADAS, Mae Flor G.", position: "Associate Professor 5", campus: "KABANKALAN CAMPUS" },
    { name: "BACOLOD, Michael M.", position: "Associate Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "BILOCURA, Denis D.", position: "Associate Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "CABAYAO, Marfy M.", position: "Associate Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "EMOY, Josephine Asuncion R.", position: "Associate Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "LUMBA, Angelie Rose L.", position: "Associate Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "PACHECO, Lycel L.", position: "Associate Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "DEGILLO, Jimmy O.", position: "Associate Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "ENQUILINO, Debbie Lou B.", position: "Associate Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "GONZALES, Patrocenio L.", position: "Associate Professor 3", campus: "MOISES PADILLA CAMPUS" },
    { name: "MISAJON, Chim C.", position: "Associate Professor 3", campus: "CANDONI CAMPUS" },
    { name: "ESCORIAL, Ryan B., PhD", position: "Associate Professor 2", campus: "KABANKALAN CAMPUS" },
    { name: "GANTALAO, Manolito D.", position: "Associate Professor 2", campus: "KABANKALAN CAMPUS" },
    { name: "HUCALINAS, Merfe C.", position: "Associate Professor 2", campus: "KABANKALAN CAMPUS" },
    { name: "OQUIAS, Joehaida S.", position: "Associate Professor 2", campus: "KABANKALAN CAMPUS" },
    { name: "ABELLO, Mark Anthony G., PhD", position: "Associate Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "CORPUZ, Filipina G.", position: "Associate Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "DAGUNAN, Rene T.", position: "Associate Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "GALLARDO, Rosemarie P.", position: "Associate Professor 1", campus: "CAUAYAN CAMPUS" },
    { name: "DEOCARES, Moody S.", position: "Associate Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "FERRARIS, Ervin F.", position: "Associate Professor 1", campus: "SIPALAY CAMPUS" },
    { name: "MANANAP, Manelyn L.", position: "Associate Professor 1", campus: "HINIGARAN CAMPUS" },
    { name: "PEDROSA, Maryvic P.", position: "Associate Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "SALVALLON, Karla C.", position: "Associate Professor 1", campus: "HINIGARAN CAMPUS" },
    { name: "VILLANUEVA, Myra E.", position: "Associate Professor 1", campus: "CAUAYAN CAMPUS" },
    { name: "BILLEN, Dominic L.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "ABARRO, Ivan A.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "CALUGCUGAN, Shirley A.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "CARPIO, Flora L.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "CASTOR, Laarni M.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "DELIÑA, Ma. Theresa V.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "DORONILA, Paul B.", position: "Assistant Professor 4", campus: "ILOG CAMPUS" },
    { name: "GALLEGO, Jose Gay D.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "JUAREZ, Cristina G.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "LEDUNA, Mary Grace Noreen P.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "MALACAPAY, Marjon C.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "MANDIN, Christopher D.", position: "Assistant Professor 4", campus: "VICTORIAS CAMPUS" },
    { name: "NALAGON, Alejandro E.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "PANGARAL, Wendel A.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "PEDROSA, Hanzel L", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "PREDO, Gregorio D.", position: "Assistant Professor 4", campus: "HINIGARAN CAMPUS" },
    { name: "RALLOS, Aubrey Ginelle P.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "ROBLES, Rachel T.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "ROMANO, Corold A.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "SABANDO, Christian M.", position: "Assistant Professor 4", campus: "VICTORIAS CAMPUS" },
    { name: "SAMULDE, Joenecio K.", position: "Assistant Professor 4", campus: "SAN CARLOS CAMPUS" },
    { name: "SIPAT, Michelle M.", position: "Assistant Professor 4", campus: "HINIGARAN CAMPUS" },
    { name: "SUPE, Bella D.", position: "Assistant Professor 4", campus: "KABANKALAN CAMPUS" },
    { name: "CABELIN, Romnic A.", position: "Assistant Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "ALFONSO, Gargar S.", position: "Assistant Professor 3", campus: "HINOBAAN CAMPUS" },
    { name: "BADAJOS, Maria Cristina C.", position: "Assistant Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "DAYONO, Jenesa A.", position: "Assistant Professor 3", campus: "CAUAYAN CAMPUS" },
    { name: "DAYONO, Noel S.", position: "Assistant Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "DELIÑA, Alberto R.", position: "Assistant Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "ESCOBER, Joe-an Mae G.", position: "Assistant Professor 3", campus: "MAIN / MURCIA CAMPUS" },
    { name: "GONZALES, Ken Harvy T.", position: "Assistant Professor 3", campus: "CAUAYAN CAMPUS" },
    { name: "LACIDA, Willie L. Jr.", position: "Assistant Professor 3", campus: "ILOG CAMPUS" },
    { name: "MANZANARES, Elmer S.", position: "Assistant Professor 3", campus: "KABANKALAN CAMPUS" },
    { name: "MINASALVAS, Jovel G.", position: "Assistant Professor 3", campus: "ILOG CAMPUS" },
    { name: "NAVALES, Alberto D. Jr.", position: "Assistant Professor 3", campus: "CAUAYAN CAMPUS" },
    { name: "ODENCIO, Jose Edmund P.", position: "Assistant Professor 3", campus: "MOISES PADILLA CAMPUS" },
    { name: "OÑATE, Ronaldo T.", position: "Assistant Professor 3", campus: "SAN CARLOS CAMPUS" },
    { name: "PAGLOMUTAN, Demer G.", position: "Assistant Professor 3", campus: "CAUAYAN CAMPUS" },
    { name: "POCULAN, Cherrymae P.", position: "Assistant Professor 3", campus: "SAN CARLOS CAMPUS" },
    { name: "ABUNDO, Julie Ann S.", position: "Assistant Professor 2", campus: "MOISES PADILLA CAMPUS" },
    { name: "ABUNDO, Simias A.", position: "Assistant Professor 2", campus: "MOISES PADILLA CAMPUS" },
    { name: "BACOLOD, Lovely D.", position: "Assistant Professor 2", campus: "SAN CARLOS CAMPUS" },
    { name: "BRAVO, Brandon Z.", position: "Assistant Professor 2", campus: "ILOG CAMPUS" },
    { name: "CAPUYAN, Romnick S.", position: "Assistant Professor 2", campus: "SAN CARLOS CAMPUS" },
    { name: "CURIO, Lorely C.", position: "Assistant Professor 2", campus: "HINIGARAN CAMPUS" },
    { name: "GARAYGAY, Mary Ann P.", position: "Assistant Professor 2", campus: "ILOG CAMPUS" },
    { name: "GUMAWA, Jol T.", position: "Assistant Professor 2", campus: "VICTORIAS CAMPUS" },
    { name: "HERMOSA, Noe T.", position: "Assistant Professor 2", campus: "SAN CARLOS CAMPUS" },
    { name: "JACOB, Firmly V.", position: "Assistant Professor 2", campus: "KABANKALAN CAMPUS" },
    { name: "JAVELLANA, Suzette M.", position: "Assistant Professor 2", campus: "CANDONI CAMPUS" },
    { name: "MANDIA, Mary Janice", position: "Assistant Professor 2", campus: "VICTORIAS CAMPUS" },
    { name: "MANGAO, Genalin A.", position: "Assistant Professor 2", campus: "KABANKALAN CAMPUS" },
    { name: "PACULANANG, Analou B.", position: "Assistant Professor 2", campus: "CAUAYAN CAMPUS" },
    { name: "RAMADA, Juje C.", position: "Assistant Professor 2", campus: "SAN CARLOS CAMPUS" },
    { name: "RODRIGUEZ, Reyjie A.", position: "Assistant Professor 2", campus: "HINOBAAN CAMPUS" },
    { name: "SINGSON, Jonas D.", position: "Assistant Professor 2", campus: "VICTORIAS CAMPUS" },
    { name: "SOMBE, Mary Grace S.", position: "Assistant Professor 2", campus: "ILOG CAMPUS" },
    { name: "ABELLO, Mark Anthony G.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "AGITA, Reymark G.", position: "Assistant Professor 1", campus: "CAUAYAN CAMPUS" },
    { name: "BALDEVINO, Jovanie B.", position: "Assistant Professor 1", campus: "HINOBAAN CAMPUS" },
    { name: "BENALIO, Marlon T.", position: "Assistant Professor 1", campus: "SIPALAY CAMPUS" },
    { name: "BULLAG, Frank Anthony Y.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "CELIS, Raymond A.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "COFINO, Chester L.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "GUANCO, Jennifer T.", position: "Assistant Professor 1", campus: "HINIGARAN CAMPUS" },
    { name: "GUMAWA, George Jr. P.", position: "Assistant Professor 1", campus: "VICTORIAS CAMPUS" },
    { name: "IGNACIO, Sheila A.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "LOPEZ, Jacqueline D.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "MACAIRAN, Ma. Fe T.", position: "Assistant Professor 1", campus: "HINIGARAN CAMPUS" },
    { name: "MAGBANUA, Jake C.", position: "Assistant Professor 1", campus: "HINIGARAN CAMPUS" },
    { name: "MENDOZA, Ann Margarit P.", position: "Assistant Professor 1", campus: "SAN CARLOS CAMPUS" },
    { name: "PAJARILLO, Juno E.", position: "Assistant Professor 1", campus: "VICTORIAS CAMPUS" },
    { name: "PINAGA, Rosmar B.", position: "Assistant Professor 1", campus: "CANDONI CAMPUS" },
    { name: "RECAÑA, Annalyne D.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "SEGURA, Almira I.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "SERISOLA, Janet P.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "SIAROT, Warren Kim", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "TAN, Donabel Jane T.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "VERGARA Charity A.", position: "Assistant Professor 1", campus: "KABANKALAN CAMPUS" },
    { name: "VICENTINO, Dennis V.", position: "Assistant Professor 1", campus: "ILOG CAMPUS" },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [filterPosition, setFilterPosition] = useState('');

  const filteredMembers = academicMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.campus.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = filterPosition ? member.position.toLowerCase().startsWith(filterPosition.toLowerCase()) : true;
    return matchesSearch && matchesPosition;
  });

  const positionTypes = [...new Set(academicMembers.map(member => member.position.split(' ')[0]))];
  const allCampuses = [...new Set(academicMembers.map(member => member.campus.replace(' CAMPUS', '')))];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CPSU Academic Council</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* Introduction */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p className="text-xl leading-relaxed">
            As reflected in R.A. 10228, the CPSU Charter, the Academic Council shall have the power to prescribe curricular offerings, subject to the approval of the Board. It shall fix the requirements for admission to the state university, as well as for graduation and the conferring of degrees subject to review and/or approval by the Board through the President of the state university.
          </p>
          <p className="text-xl leading-relaxed mt-4">
            It shall have disciplinary power over the students and shall formulate academic policies and rules and regulations on discipline. Such policies, rules and regulations shall be approved by the Board.
          </p>
        </div>

        {/* Academic Council Members */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-[#3eb489] mb-2">Academic Council Members</h3>
            <p className="text-lg text-gray-600">Comprehensive list of academic staff across all campuses</p>
          </div>

          {/* Search and Filter Section */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Search by name or campus..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3eb489] focus:border-transparent"
              />
              <select
                value={filterPosition}
                onChange={(e) => setFilterPosition(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3eb489] focus:border-transparent"
              >
                <option value="">All Positions</option>
                {positionTypes.map(type => (
                  <option key={type} value={type}>{type} Professor</option>
                ))}
              </select>
            </div>
          </div>

          {/* Members Table */}
          <div className="overflow-x-auto">
            <div className="max-h-[500px] overflow-y-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b-2 border-[#3eb489]">
                    <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">No.</th>
                    <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">Name</th>
                    <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">Position</th>
                    <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">Campus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredMembers.length > 0 ? (
                    filteredMembers.map((member, index) => (
                      <tr key={index} className="hover:bg-white/50 transition-colors duration-200 group">
                        <td className="py-4 px-6 text-center">
                          <span className="w-8 h-8 bg-[#3eb489] text-white rounded-full flex items-center justify-center mx-auto">
                            {index + 1}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-semibold text-gray-800">
                          {member.name}
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          {member.position}
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          {member.campus}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                        No members found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <div className="text-2xl font-bold text-[#3eb489]">{academicMembers.length}</div>
            <div className="text-sm text-gray-600">Total Members</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <div className="text-2xl font-bold text-[#3eb489]">{allCampuses.length}</div>
            <div className="text-sm text-gray-600">Different Campuses</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <div className="text-2xl font-bold text-[#3eb489]">{positionTypes.length}</div>
            <div className="text-sm text-gray-600">Position Types</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-md">
            <div className="text-2xl font-bold text-[#3eb489]">{new Date().getFullYear()}</div>
            <div className="text-sm text-gray-600">Current Year</div>
          </div>
        </div>

        {/* Campus Distribution */}
        <div className="mt-8">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">Campus Distribution</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {allCampuses.map((campus) => (
              <div key={campus} className="text-center p-3 bg-white rounded-lg shadow-sm border">
                <div className="text-lg font-bold text-[#3eb489]">
                  {academicMembers.filter(m => m.campus.includes(campus)).length}
                </div>
                <div className="text-xs text-gray-600">{campus}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default AcademicCouncilSection;
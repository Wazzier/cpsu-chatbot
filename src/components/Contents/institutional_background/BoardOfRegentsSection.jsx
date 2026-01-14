import React from 'react';

const BoardOfRegentsSection = React.forwardRef((props, ref) => {
  const boardOfRegentsData = [
    { name: "HON. J. PROSPERO E. DE VERA III, DPA", position: "Chair, Commission on Higher Education\nEx-Officio Chairperson, BOR" },
    { name: "HON. ALADINO C. MORACA, Ph.D.", position: "SUC President I\nVice Chairman" },
    { name: "HON. FRANCIS 'Chiz' G. ESCUDERO", position: "Senator & Chair, Senate Committee on Higher, Technical and Vocational Education\nRepresented by: Hon. Germaine R. Zulueta" },
    { name: "HON. FRANCISCO BENITEZ", position: "District Representative, Baguio, Lone District\nChair, Committee on Higher and Technical Education\nRepresented by: Hon. Mercedes K. Alvarez" },
    { name: "HON. ARD ARECIO A. CASING, JR.", position: "OIC Regional Director\nNational Economic and Development Authority (NEDA)" },
    { name: "HON. PETER S. SOBREVEGA, DVM", position: "OIC Regional Director\nDepartment of Agriculture (DA)" },
    { name: "HON. ROWEN R. GELONGA, CESO II", position: "Regional Director\nDepartment of Science and Technology (DOST)" },
    { name: "HON. DEMER PAGLUMOTAN, MAEd", position: "Faculty Representative" },
    { name: "HON. FERNANDO D. ABELLO, PhD", position: "Alumni Representative" },
    { name: "HON. FRIJ C. BIMBAO", position: "Student Representative" },
    { name: "HON. MARIA ANTOINETTE THEODORA FERIA COLMENARES", position: "Private Sector Representative" },
    { name: "HON. MILES ANTHONY M. ABELLO", position: "Private Sector Representative" },
    { name: "NELLY N. CABUAL", position: "Board Secretary V" },
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Board of Regents</h2>
          <p className="text-xl opacity-90">The Governing Body of Central Philippines State University</p>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto mt-4"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* Introduction */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
          <p className="text-xl leading-relaxed mb-6">
            The administration of the Central Philippines State University is vested in the Board of Regents as mandated and
            constituted by law. The Administration of the state university and the exercise of its corporate powers are vested
            exclusively in the Board and, insofar as authorized by the Board, the President of the state university.
          </p>
          <p className="text-xl leading-relaxed">
            The Board is composed of the Chairperson or her/his duly authorized Commissioner of the Commission on Higher
            Education, who is an ex-officio Chairperson; the President of the Central Philippines State University, who is the Vice-
            Chairman; the Senator who is the Chairman of the Senate Committee on Education, Arts and Culture; the Congressman
            who is the Chairman of the Congressional Committee on Higher Education and Technical Education; the Regional
            Director of NEDA Region VI; the Regional Director of DOST Region VI; and the Regional Director of the Department
            of Agriculture (DA) Region VI.Since CPSU is a multi-campus state university, membership to the Board by the faculty,
            students and alumni should come from their respective federations and two (2) prominent citizens within the province.

          </p>
        </div>

        {/* Academic Year */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] text-white px-8 py-4 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold">CPSU HONORABLE BOARD OF REGENTS</h3>
            <p className="text-lg opacity-90">SY 2023-2024</p>
          </div>
        </div>
 <section ref={ref} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
      {/* Members Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-3">
        {boardOfRegentsData.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start space-x-2">
              <div className="w-4 h-4 bg-[#3eb489] rounded-full mt-1 flex-shrink-0"></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 hover:text-[#3eb489] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600 mt-2 whitespace-pre-line">{member.position}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

      </div>
    </section>
  );
});

export default BoardOfRegentsSection;
import React from 'react';

const AcademicLoad = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ACADEMIC LOAD</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Regents' 75th Regular Meeting dated July 9, 2015 per Resolution No. 28, s. 2015)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            For undergraduate students, the academic load every semester is according to the prescribed number of units of a curricular program.
          </p>
          <p>
            Graduating students may be permitted to carry a heavier load of not less than 30 units in their last two years.
          </p>
          <p>
            A graduating student may also be allowed to overload for a maximum of twelve (12) units in a given semester provided the prescribed number of units would not exceed 24 units, subject for the approval by the VPAA.
          </p>
          <p>
            During the summer session, the normal load is 9 units but a student can be allowed to take 12 units if he/she will be graduating in the following school year.
          </p>
        </div>
      </div>
    </section>
  );
});

export default AcademicLoad;
import React from 'react';

const AcademicYear = React.forwardRef((props, ref) => {
  

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ACADEMIC YEAR</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

     <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Regents’ 98th Regular Meeting via Zoom
at CPSU, Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p>
            The Academic Year is divided into two (2) semesters of at least eighteen (18) weeks, exclusive of registration
and final examination periods. A midyear session of six (6) weeks follows the second semester.
All academic units of the state university operate under the semesteral system. The first semester begins in
August and ends in the month of December. The second semester begins in the month of January and ends in the
month of May. The midyear session is scheduled in the months of June and July.
          </p>
        </div>
      </div>
    </section>
  );
});

export default AcademicYear;
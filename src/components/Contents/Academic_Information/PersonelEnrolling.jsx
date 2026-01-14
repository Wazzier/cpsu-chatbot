import React from 'react';

const PersonelEnrolling = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ACADEMIC LOAD OF PERSONNEL ENROLLING IN CPSU</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Approved by the CPSU Board of Regents' 75th Regular Meeting dated July 9, 2015 per Resolution No. 28, s. 2015)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            A CPSU personnel who is on a permanent status and has been approved to enroll in any of the curricular programs of the state university shall be allowed to enroll a maximum load of twelve (12) units every semester.
          </p>
        </div>
      </div>
    </section>
  );
});

export default PersonelEnrolling;
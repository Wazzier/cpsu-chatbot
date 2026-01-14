import React from 'react';

const AdmissionAndReadmission = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ADMISSION AND RE-ADMISSION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            Rejoining students who have not enrolled immediately preceding the semester in the CPSU should first secure an approved clearance before they can be enrolled.
          </p>
          <p>
            No admission or re-admission of dismissed or disqualified students in any of CPSU campuses without the recommendation of the Vice-President for Academic Affairs and approved by the President or his/her authorized representative.
          </p>
        </div>
      </div>
    </section>
  );
});

export default AdmissionAndReadmission;
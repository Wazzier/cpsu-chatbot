import React from 'react';

const CrossEnrollment = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CROSS-ENROLLMENT</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            Cross enrollment is discouraged and shall be subject to institutional policies, rules and regulations. However, for valid reasons as determined by, and with the written consent of university she/he is regularly enrolled in, she/he may be permitted to cross enroll in another institution in subject loads not normally offered during that particular term, when subjects are offered, but their schedules conflict with the other class schedule, and when a student intends to spend the school term in she/he home, province or region and enrolls in subjects offered by an institution located therein, provided that, such request is in accordance with the accepting institution's policy on cross-enrollment.
          </p>
          <p>
            For cross-enrollment, a student should secure an approved communication from his/her mother institution for cross-enrolment before they can be enrolled in CPSU.
          </p>
        </div>
      </div>
    </section>
  );
});

export default CrossEnrollment;
import React from 'react';

const CreditUnit = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CREDIT UNIT</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            The credit unit is the semester hour. Most classes taught at the state university meet 3 hours a week; these classes carry 40 clock hours of instruction and 3 units of credit.
          </p>
          <p>
            Each unit of credit is at least 16 semester-hours of instruction in the form of lecture, discussion, seminar, tutorial, or recitation or in any combination of these forms.
          </p>
        </div>
      </div>
    </section>
  );
});

export default CreditUnit;
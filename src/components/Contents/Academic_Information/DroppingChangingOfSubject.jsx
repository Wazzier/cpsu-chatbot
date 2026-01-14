import React from 'react';

const DroppingChangingOfSubject = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">DROPPING/ADDING/CHANGING OF SUBJECTS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            An irregular student can add/drop or change subject(s) for specific reasons as may be identified by the evaluation officer on the prescribed period of times as reflected in the approved calendar of activities of the University.
          </p>
        </div>
      </div>
    </section>
  );
});

export default DroppingChangingOfSubject;
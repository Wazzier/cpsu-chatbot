import React from 'react';

const CourseNumbering = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">COURSE NUMBERING</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            In general, courses in the lower division (first year and sophomore years) are numbered I to 99; courses in the upper division (junior and senior years) are numbered 100 to 200; and graduate courses are numbered 201 to 400.
          </p>
        </div>
      </div>
    </section>
  );
});

export default CourseNumbering;
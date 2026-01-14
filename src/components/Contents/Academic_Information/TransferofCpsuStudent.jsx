import React from 'react';

const TransferofCpsuStudent = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">TRANSFER OF CPSU STUDENTS TO ANY EXTENSION CAMPUS OR MAIN CAMPUS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            Any CPSU student can transfer to any of the CPSU campuses and may transfer to another course program provided they are qualified to take the new course. However, for the ladderized program, they have to graduate first from the course of their choice before transferring to another course.
          </p>
        </div>
      </div>
    </section>
  );
});

export default TransferofCpsuStudent;
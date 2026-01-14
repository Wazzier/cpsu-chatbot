import React from 'react';

const TransferOfstudent = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CONDITIONAL GRADE, INCOMPLETE GRADE AND REMOVAL EXAMINATION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            The grade of <strong>4.0</strong> means conditional. It can be made up by successfully passing the re-examination scheduled after the last day of the regular schedule of examination. If the student passes the re-examination, the student shall be given a grade of <strong>3.0.</strong> However, when a student fails, the student shall be given a grade of <strong>5.0.</strong> Only one schedule of re-examination is set for this purpose.
          </p>
        </div>
      </div>
    </section>
  );
});

export default TransferOfstudent;
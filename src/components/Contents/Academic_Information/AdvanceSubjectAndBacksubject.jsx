import React from 'react';

const AdvanceSubjectAndBacksubject = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ADVANCED SUBJECTS AND BACK SUBJECTS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-4">
          <p>
            As a general rule, a student shall not be permitted to take any advanced subjects until she/he has satisfactorily passed the prerequisite subject(s). However, a student maybe allowed to simultaneously enrol in pre-requisite and advanced classes under any of the following conditions:
          </p>
        </div>
        
        <ul className="text-gray-700 space-y-2 text-lg ml-6">
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">1.</span>
            <span>When a pre-requisite is a repeated subject;</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">2.</span>
            <span>When the student has superior scholastic standing;</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">3.</span>
            <span>When the student is graduating at the end of the school term; and</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">4.</span>
            <span>When it is approved by the Dean or any authorized academic official.</span>
          </li>
        </ul>
      </div>
    </section>
  );
});

export default AdvanceSubjectAndBacksubject;
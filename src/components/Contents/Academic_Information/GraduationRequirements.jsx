import React from 'react';

const GraduationRequirements = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">GRADUATION REQUIREMENTS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-4">
          <p>A student can be a candidate for graduation if she/he has complied the following:</p>
        </div>
        
        <ul className="text-gray-700 space-y-2 text-lg ml-6">
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">1.</span>
            <span>Passed all subjects as prescribed in the curriculum</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">2.</span>
            <span>Has submitted all necessary documentary requirements</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">3.</span>
            <span>Has submitted a copy of approved thesis book/OJT log book</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#3eb489] mr-3 mt-1">4.</span>
            <span>Submitted approved Application for Graduation and graduation clearance</span>
          </li>
        </ul>
      </div>
    </section>
  );
});

export default GraduationRequirements;
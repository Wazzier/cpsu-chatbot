import React from 'react';

const LanguagePolicy = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">LANGUAGE POLICY</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            The state university adopts the CHED policy of using Filipino and English as media of instruction in courses at the undergraduate level. For graduate courses, English shall continue to be used as non-exclusive medium of instruction.
          </p>
          <p>
            The CPSU language policy also affirms that English shall be maintained as the primary international language in the state university.
          </p>
        </div>
      </div>
    </section>
  );
});

export default LanguagePolicy;
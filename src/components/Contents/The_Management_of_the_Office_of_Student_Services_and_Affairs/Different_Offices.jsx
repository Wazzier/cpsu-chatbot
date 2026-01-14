import React from 'react';

const DifferentOffices = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">DIFFERENT OFFICES UNDER OSSA</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* CHED Reference */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Regents during its 75th Regular Meeting at Carlos
            Hilado Memorial State College, Talisay City, Negros Occidental on July 9, 2015 per Resolution No. 28,
            s. 2015 and in accordance to CHED Memorandum Order 09, series 2013, also known as the 'Enhanced
            Policies and Guidelines on Students Affairs and Services')
          </p>
        </div>

        
      </div>
    </section>
  );
});

export default DifferentOffices;
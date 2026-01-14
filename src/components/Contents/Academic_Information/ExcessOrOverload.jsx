import React from 'react';

const ExcessOrOverload = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">EXCESS OR OVERLOAD</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            Upon the discretion of the higher education institution, a graduating student may be allowed additional subject loads of not more than six (6) academic units in excess of the normal load prescribed by the institution for the last school term. Likewise, a graduating student may, on a case-to-case basis, be allowed to take several Physical Education (PE) courses in a semester.
          </p>
        </div>
      </div>
    </section>
  );
});

export default ExcessOrOverload;
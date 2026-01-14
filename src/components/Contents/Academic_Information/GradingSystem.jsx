import React from 'react';

const GradingSystem = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">GRADING SYSTEM</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Regents' 82nd Regular Meeting held at Commission on Higher Education – Central Office, U.P. Diliman, Quezon City, dated March 1, 2017 per Resolution No. 13, s. 2017)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-6">
          <p>The work of the students shall be rated each semester in accordance with the following grading system:</p>
        </div>

        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
          <div className="grid grid-cols-2 gap-4 text-gray-700 text-lg">
            <div className="font-semibold">Grade Point</div>
            <div className="font-semibold">Equivalent</div>
            
            <div>1.0</div>
            <div>97-100</div>
            
            <div>1.25</div>
            <div>94-96</div>
            
            <div>1.50</div>
            <div>91-93</div>
            
            <div>1.75</div>
            <div>88-90</div>
            
            <div>2.0</div>
            <div>85-87</div>
            
            <div>2.25</div>
            <div>82-84</div>
            
            <div>2.50</div>
            <div>79-81</div>
            
            <div>2.75</div>
            <div>76-78</div>
            
            <div>3.0</div>
            <div>75</div>
            
            <div>4.0</div>
            <div>70-74 (conditional)</div>
            
            <div>5.0</div>
            <div>69 and below (failure)</div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default GradingSystem;
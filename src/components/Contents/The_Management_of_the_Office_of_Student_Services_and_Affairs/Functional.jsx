import React from 'react';

const Functional = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">FUNCTIONAL STRUCTURE OF OSSA</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* CHED Reference */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Approved by the CPSU Board of Regents' 78th Regular Meeting held at Carlos Hilado Memorial State College, 
            Talisay City, Negros Occidental on March 9, 2016 per Resolution No. 12, s. 2016)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p className="text-xl leading-relaxed mb-6">
            The functional structure of the management of Office of Student Services and Affairs shows the chain of command,
            flow of leadership, responsibility and communication concerning student services in the state university.
          </p>
          <p className="text-xl leading-relaxed">
              The latest functional structure of CPSU OSSA is in accordance to CHED Memorandum Order 09, series 2013, also
            known as the ‘Enhanced Policies and Guidelines on Students Affairs and Services.’ This has been approved by the
            Board of Regents during its meeting 78th Regular Meeting at Carlos Hilado Memorial State College, Talisay City, Negros
            Occidental on March 9, 2016 per Resolution No. 12, s. 2016.
          </p>
        </div>

        {/* Structure Image */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-2">Organizational Structure</h3>
            <p className="text-gray-600">Visual representation of OSSA's functional hierarchy and reporting lines</p>
          </div>
          
          <div className="flex justify-center">
            <img 
              src="./public/img/image.png" 
              alt="OSSA Functional Structure Diagram showing the organizational hierarchy and reporting relationships within the Office of Student Services and Affairs"
              className="rounded-lg shadow-lg max-w-full h-auto border border-gray-200"
            />
          </div>
          
          {/* Image Caption */}
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500 italic">
              Figure: Functional Structure of CPSU Office of Student Services and Affairs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Functional;
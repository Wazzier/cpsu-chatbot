import React from 'react';

const TransfereeFromOtherInstitution = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">TRANSFEREE FROM OTHER INSTITUTION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Trustees during its 23rd meeting at Days Hotel, Iloilo City on July
            27, 2004; Amendments approved by the CPSU Board of Regents during its 75th Regular Meeting at Carlos Hilado
            Memorial State College, Talisay City, Negros Occidental on July 9, 2015 per Resolution No. 28, s. 2015; and
            Amendments approved by the CPSU Board of Regents’ 98th Regular Meeting via Zoom at CPSU, Kabankalan City,
            Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020)
          </p>
        </div>
        <div className="space-y-12">
            <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold text-[#3eb489]">Any student with previous college work wishing to transfer to the CPSU must satisfy the prescribed admission requirements of the state university such as the following:</h3>
                <p className="text-gray-600 mt-2">Must present original copy of Official Transcript of Records (OTR), Certificate of Honorable Dismissal and
Certificate of Good Moral Character of the former school attended.</p>
                <p className="text-gray-600 mt-2">TMust be physically fit (supported by a Medical Health Certificate duly signed by a licensed Medical Doctor)
with the copies of necessary laboratory results required by the university.</p>
                <p className="text-gray-600 mt-2">Must pass the CPSU College Admission Test (CCAT).</p>
                <p className="text-gray-600 mt-2">Must pass the interview with the concerned College Dean. </p>
              </div>
            </div>
        </div>
       
      </div>
    </section>
  );
});

export default TransfereeFromOtherInstitution;
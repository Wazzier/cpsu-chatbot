import React from 'react';

const CpsuCollegeAdmissionTest = React.forwardRef((props, ref) => {
  const programs = [
    
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CPSU COLLEGE ADMISSION TEST</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
    <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Regents’ 98th Regular Meeting via Zoom
at CPSU, Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020) 
          </p>
        </div>

       <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p className="mb-8">
            The CPSU College Admission Test (CCAT) consists of sub-tests on language proficiency, reading comprehension,
mathematics and science. This will include an aptitude examination. <br />All first year student-applicants are required to take the entrance examination including honor graduates,
recipients of scholarship, and foreign graduates of secondary schools
          </p>
        </div>
        <div className="space-y-12">
            <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold text-[#3eb489]">Step 1: Office of Admission Services</h3>
                <p className="text-gray-600 mt-2">- Present any valid ID card</p>
                <p className="text-gray-600 mt-2">- Present photocopy of the high school card (Form 138-A) marked “Eligible for Admission in College” or its
equivalent such as ALS certification</p>
                <p className="text-gray-600 mt-2">- Present any of the following documents affirming that the student-applicant is in DISADVANTAGED
SITUATION (pursuant to R.A. 10931 or Universal Access to Quality Tertiary Education Act):</p>
                <p className="text-gray-600 mt-2">1. Income Tax Return from BIR or Certificate of Indigency/Low Income from Barangay</p>
                <p className="text-gray-600 mt-2">2. NCIP-certified Member of Indigenous Peoples (IP) Group </p>
                <p className="text-gray-600 mt-2">3. Person with Disability (PWD) certified by local DWSD</p>
                <p className="text-gray-600 mt-2">4. Diploma showing to have graduated from a Public Secondary School</p>
                <p className="text-gray-600 mt-2">5. Barangay Certification showing as resident of Depressed Area (community in armed conflict, etc.)</p>
                <p className="text-gray-600 mt-2">6. 4Ps Beneficiary certified by Local DSWD</p>
                <p className="text-gray-600 mt-2">7. Solo Parent certified by Local DSWD</p>
                <p className="text-gray-600 mt-2">- Fill-out the admission slip with two (2) pieces of 2x2 ID picture</p>
                <p className="text-gray-600 mt-2">- Take the CPSU College Admission Test (CCAT) on the provided schedule</p>
                <p className="text-gray-600 mt-2">- Get result of CPSU College Admission Test (CCAT)</p>
                <p className="text-gray-600 mt-2">- Get the Pre-Enrollment Form</p>
              </div>
            </div>
        </div>
       <div className="space-y-12">
            <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold text-[#3eb489]">Step 2: College Dean/Program Head (of the chosen specific curricular program)</h3>
                <p className="text-gray-600 mt-2">Bring the approved pre-enrollment form to the College Dean for interview and other specific admission
                  requirements for the chosen curricular program.</p>
                <p className="text-gray-600 mt-2">Secure approval of admission from College Dean/ Program Head for the chosen curricular program.</p>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
});

export default CpsuCollegeAdmissionTest;
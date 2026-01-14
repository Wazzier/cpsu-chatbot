import React from 'react';

const SystemOfAdmission = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">SYSTEM OF ADMISSION AND ENROLLMENT</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Trustees during its 23rd Meeting at Day's Hotel, Iloilo City on
            July 27, 2004; Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via Zoom at CPSU,
            Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020; and Amendments
            approved by the CPSU Board of Regents' 118th Regular Meeting via Hybrid Conferencing at CHED Central Office,
            Quezon City on September 5, 2023)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p>Any student-applicant who aspires to study in CPSU must observe the following process:</p>
        </div>

        <div className="space-y-8">
          {/* Step 1 */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Step 1: Office of Admission Services</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Present any valid ID card</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Present photocopy of the high school card (Form 138-A) marked "Eligible for Admission in College" or its equivalent such as ALS certification</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Present any of the following documents affirming that the student-applicant is in DISADVANTAGED SITUATION (pursuant to R.A. 10931 or Universal Access to Quality Tertiary Education Act):</span>
              </li>
            </ul>
            <div className="ml-6 mt-2 space-y-1">
              <p>1. Income Tax Return from BIR or Certificate of Indigency/Low Income from Barangay</p>
              <p>2. NCIP-certified Member of Indigenous Peoples (IP) Group</p>
              <p>3. Person with Disability (PWD) certified by local DSWD</p>
              <p>4. Diploma showing to have graduated from a Public Secondary School</p>
              <p>5. Barangay Certification showing as resident of Depressed Area (community in armed conflict, etc.)</p>
              <p>6. 4Ps Beneficiary certified by Local DSWD</p>
              <p>7. Solo Parent certified by Local DSWD</p>
            </div>
            <ul className="text-gray-700 space-y-2 text-lg mt-4">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Fill-out the admission slip with two (2) pieces of 2x2 ID picture</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Take the CPSU College Admission Test (CCAT) on the provided schedule</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Get result of CPSU College Admission Test (CCAT)</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Get the Pre-Enrollment Form</span>
              </li>
            </ul>
          </div>

          {/* Step 2 */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Step 2: College Dean/Program Head (of the chosen specific curricular program)</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Bring the approved pre-enrollment form to the College Dean for interview and other specific admission requirements for the chosen curricular program.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure approval of admission from College Dean/ Program Head for the chosen curricular program.</span>
              </li>
            </ul>
          </div>

          {/* Step 3 */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Step 3: Office of Admission Services</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Original copy of the High School Card (Form 138-A) marked "Eligible for Admission in College" or its equivalent such as ALS certification</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Original copy of Certificate of Good Moral from the secondary school where graduated</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>6 copies of 2x2 colored picture with nametag</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Original copy of NSO/PSA-authenticated Certificate of Live Birth</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>3 pieces long brown envelope</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Documents affirming that the student-applicant is in DISADVANTAGED SITUATION (pursuant to R.A. 10931 or Universal Access to Quality Tertiary Education Act):</span>
              </li>
            </ul>
            <div className="ml-6 mt-2 space-y-1">
              <p>1. Income Tax Return from BIR or Certificate of Indigency/Low Income from Barangay</p>
              <p>2. NCIP-certified Member of Indigenous Peoples (IP) Group</p>
              <p>3. Person with Disability (PWD) certified by local DSWD</p>
              <p>4. Diploma showing to have graduated from a Public Secondary School</p>
              <p>5. Barangay Certification showing as resident of Depressed Area (community in armed conflict, etc.)</p>
              <p>6. 4Ps Beneficiary certified by Local DSWD</p>
              <p>7. Solo Parent certified by Local DSWD</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Step 4: Office of Medical Health Services</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Report for physical examination</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Submit the following:</span>
              </li>
            </ul>
            <div className="ml-6 mt-2 space-y-1">
              <p>• Original copy of medical certificate signed by a licensed medical doctor</p>
              <p>• Results of recent laboratory examinations such as chest X-ray, CBC, urinalysis, Hepa-B, fecalysis and drug test (as compliance per CMO 18, s. 2018 otherwise known as "The Implementing Guidelines for the Conduct of Drug Testing of Students in All Higher Education Institutions")</p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Step 5: Office of University Registrar</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Report for registration with MIS Committee</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure student's copy of Registration Form</span>
              </li>
            </ul>
          </div>

          {/* Step 6 */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4">Step 6: OSSA Dean's Office</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure student's I.D. card</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Fill out the necessary Student Information Form</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure copy of CPSU Student Handbook</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Sign in for Student Discipline Pledge</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
});

export default SystemOfAdmission;
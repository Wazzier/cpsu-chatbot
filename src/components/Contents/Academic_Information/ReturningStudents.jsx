import React from 'react';

const ReturningStudents = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">RETURNING STUDENTS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Approved by the CPSU Board of Regents during its 108th meeting, 2nd Quarter of 2022-Regular, at Coast Boracay Hotel, Malay, Aklan on July 9, 2022 per Resolution No. 037, s. 2022)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p>
            Any CPSU student who discontinued her/his studies for a period of time may be considered for re-admission depending on her/his previous academic performance and availability of slots in the currently preferred curricular program.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Step 1: OSSA-Admission Services Unit</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Accomplish Application Form for Returning Student</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Present copy of approved Leave of Absence (if available)</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Take admission exam, if necessary (reference year is before FY 2018 when the implementation of RA 10931 started)</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Step 2: Registrar's Office</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Accomplish Clearance for Re-Enrollment</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Apply for academic evaluation of previously enrolled courses</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Step 3: College Dean</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Report for personal interview with the College Dean/Program Head of the preferred curricular program</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure copy of possible course loads for the semester</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Step 4: OSSA-Medical/Dental Health Services Unit</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Medical certificate and results of required laboratory examinations</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>PhilHealth Insurance Card with copy of latest Member Data Record (MDR)</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Vaccination Card (must be fully vaccinated with booster)</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Report for physical examination by the university physician</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Step 5: Registrar's Office</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Apply for registration</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure Student's Copy of Registration Form</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Step 6: OSSA-Ancillary Services</h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Present Student's Copy of Registration Form</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Apply for Student ID Card</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Fill-out Pledge for Student Discipline</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Fill-out Student Insurance data form</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Secure copy of Student Handbook</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
});

export default ReturningStudents;
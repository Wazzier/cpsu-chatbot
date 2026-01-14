import React from 'react';

const StudentAdmission = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">STUDENT ADMISSION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Amendments approved by the CPSU Board of Trustees during its 23rd meeting at Days Hotel, Iloilo City on July 27,
            2004; Amendments approved by the CPSU Board of Regents' 75th Regular Meeting dated July 9, 2015 per
            Resolution No. 28, s. 2015; Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via Zoom
            at CPSU, Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020; and Amendments
            approved by the CPSU Board of Regents' 118th Regular Meeting via Hybrid Conferencing at CHED Central Office,
            Quezon City on September 5, 2023)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p>
            ADMISSION – pertains to the system of assessing and evaluating students who may qualify to be admitted in CPSU.
            No student shall be denied admission to the state university by reason of age, gender identity and/or sexual
            orientation, socio-economic status, nationality, ethnicity, religious belief, or political affiliation.
            Every student-applicant for admission shall undergo thorough medical examination. Any student who is found by
            the university nurse or government doctor to be suffering from dangerous, communicable, contagious disease or who
            is physically unfit to take courses in any campuses of the university shall not be admitted.
            No person who has not officially enrolled may be admitted to the classes. In exceptional cases, the Registrar may,
            on the recommendation of the College Dean and/or Campus Administrator concerned, authorize the admission of a
            visitor to a class for not more than five sessions without any unit credit.
            Every student shall, upon admission, sign the following pledge: "In consideration of my admission to the state
            university and the privileges of a student in this institution, I HEREBY PLEDGE TO ABIDE WITH AND COMPLY ALL THE
            RULES AND REGULATIONS LAID DOWN BY COMPETENT AUTHORITY IN THE STATE UNIVERSITY IN WHICH I AM
            ENROLLED." REFUSAL TO TAKE THIS PLEDGE OR VIOLATION OF ITS TERMS SHALL BE SUFFICIENT GROUND FOR
            DENIAL OF ADMISSION OR SUMMARY DISMISSAL.
            CPSU reserves the right to verify the authenticity of the documents presented by the student-applicant prior to
            enrollment.
            The state university reserves the right to deny late comers for admission.
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-3xl font-bold text-[#3eb489] mb-4 text-center">Goals and Objectives</h3>
            <ul className="text-gray-700 space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>To screen prospective students both in the undergraduate and graduate levels for possible placement in the different curricular programs offered by CPSU.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>To assist incoming students in their choice of curricular program within the state university.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>To assess the students' potential for higher education based on the specialization of the state university (technological, agricultural, education, etc.)</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-3xl font-bold text-[#3eb489] mb-4 text-center">Personnel</h3>
            <ul className="text-gray-700 space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Student Admission is one of the significant functions of the Office of Student Services and Affairs headed by the designated Coordinator of Admission Services and her/his team who work in close coordination with the different College Deans, Campus Administrators and the University Registrars.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A psychometrician assists the admission process especially on the preparation, administration and interpretation of the CPSU College Admission Test (CCAT)</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-3xl font-bold text-[#3eb489] mb-4 text-center">Services</h3>
            <ul className="text-gray-700 space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Career Orientation Programs – This service, which is given to secondary schools either through voluntary college campaign or upon request, aims to promote the specialization of the state university to prospective incoming first year students. On a broader level, this aims to assist graduating high school students in the choice of their course in the state university.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Screening and interview of applicant-students.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>Administration, scoring and release of results of CPSU College Admission Test (CCAT).</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
});

export default StudentAdmission;
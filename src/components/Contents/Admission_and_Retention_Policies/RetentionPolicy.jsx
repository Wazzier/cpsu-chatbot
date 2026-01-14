import React from 'react';

const RetentionPolicy = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">ADMISSION AND RETENTION POLICY OF BACHELOR'S DEGREE PROGRAMS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Approved by the CPSU Board of Trustees' 11th Regular Meeting dated March 17, 2003 Per Resolution No. 108,
            s.2003; latest amendments approved by the CPSU Board of Regents' 75th Regular Meeting dated July 9, 2015 per
            Resolution No. 28, s. 2015; and Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via
            Zoom at CPSU, Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020; and
            Amendments approved by the CPSU Board of Regents' 118th Regular Meeting via Hybrid Conferencing at CHED
            Central Office, Quezon City on September 5, 2023)
          </p>
        </div>

        <div className="space-y-8">
          {/* Agriculture Programs */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF SCIENCE IN AGRICULTURE (BSA-Animal Science/Crop Science/Agricultural Extension)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF SCIENCE IN AGRI-BUSINESS (BSAB)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN FORESTRY (BSF)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The applicant must pass the CPSU College Admission Test.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student must maintain 2.5 grade in all fundamental courses and passing grades in all courses every semester.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student should have no failing grade in not more than three (3) courses in a given semester.</span>
              </li>
            </ul>
          </div>

          {/* Sugar Technology */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR IN SUGAR TECHNOLOGY (BST)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The applicant must pass the CPSU College Admission Test.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student must maintain passing grades in all courses every semester.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student should have no failing grade in not more than three (3) courses in a given semester.</span>
              </li>
            </ul>
          </div>

          {/* Arts Programs */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF ARTS (ENGLISH)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF ARTS (SOCIAL SCIENCES)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The applicant should pass the English test in the CPSU College Admission Test if aspiring to major in English.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student must maintain passing grades in all courses every semester.</span>
              </li>
            </ul>
          </div>

          {/* Statistics */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN STATISTICS (BSStat)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The applicant should have a grade of not less than 2.5 in Math in the first and second semester.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student should have no failing grade in all major courses.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>If ever he/she failed in any of the Statistics courses, he/she would be required to shift to another major field.</span>
              </li>
            </ul>
          </div>

          {/* Hospitality Management */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN HOSPITALITY MANAGEMENT (BSHM)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A student should maintain passing grades in all courses.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>If ever he/she failed in 2 (two) major courses in a given semester during first year or second year level, he/she would be required to shift to another major field.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>She/he should maintain good moral character while enrolled in the university.</span>
              </li>
            </ul>
          </div>

          {/* Information Technology */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY (BSIT)
            </h3>
            <ul className="text-gray-700 space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>To maintain the chosen curricular program in the College of Computer Studies, a student must have earned credits in least 60% of the total units during the semester.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A student who fails to meet requirement number 1 may request for readmission in writing. His/her case will be studied by the Dean and Program Head of his/her curricular program. Upon the recommendation of the Dean, and after having been given academic counseling, the student maybe readmitted and place on probation. His/her load is reduced to 15 units in succeeding semester.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A student on probation who fails to meet the retention requirements will be placed on probation for a maximum of two (2) consecutive semesters only after which he/she shall be dropped from the College.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A student should maintain passing grades in all major courses.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A maximum of three (3) failures per semester will disqualify the student from continuing in the College of Computer Studies program.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A student can only qualify to undergo On-The-Training/Practicum and conduct his/her Capstone Project/Technopreneurship/Thesis upon obtaining a passing grade of all the subjects from First Year to Third Year without any deficiencies.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>A student should, in his/her stay with the university, adhere to rules and regulation stipulated in the CPSU Student Manual.</span>
              </li>
            </ul>
            
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">SHIFTEE/TRANSFEREE</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>Have satisfactory grades from previously enrolled courses; and</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>Pass the interview conducted by the Program Head of the curricular program and/or the Dean.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Education Programs */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF ELEMENTARY EDUCATION (BEEd)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF SECONDARY EDUCATION (BSEd)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR IN PHYSICAL EDUCATION (BPEd)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR IN EARLY CHILDHOOD EDUCATION (BECEd)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student-applicant must qualify in the CPSU College Admission Test that adheres to the required standard of the University for the College of Teacher Education.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>He/she must have at least a General Weighted Average (GWA) of 85 in his/her Grade 12 Form 138.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>He/she must pass the actual personal interview conducted by the screening committee.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>He/she must maintain an average rating of 2.0 every semester during the first and second year of enrolment in the curriculum.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>He/she must have a consistent grade of not lower than 2.5 in all courses every semester.</span>
              </li>
            </ul>
            
            <div className="mt-6">
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">SHIFTEE/TRANSFEREE</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>Must not have a grade below 80%, any failing and incomplete grades in any academic subjects and non-academic courses including NSTP.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>In cases when previously enrolled in a non-board program, admission shall be on probation basis during the first term of stay in the College.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>Admission of transferees is subject to availability of slot particularly for those who aims to avail the free tertiary education.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Engineering Programs */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF SCIENCE IN AGRICULTURAL ENGINEERING (BSAgEng)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-4 text-center">
              BACHELOR OF SCIENCE IN MECHANICAL ENGINEERING (BSME)
            </h3>
            <h3 className="text-xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN ELECTRICAL ENGINEERING (BSEE)
            </h3>
            <ul className="text-gray-700 space-y-2 text-lg">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>By the end of the First Semester, the first year students must have a grade of not lower than 80% (2.5) in the following subjects in order to proceed:</span>
              </li>
            </ul>
            <div className="ml-6 mt-2 space-y-1">
              <p>1. ES Math 1 (Calculus 1) – for students enrolled under the STEM class</p>
              <p>2. Math 001 (Plane and Spherical Trigonometry) and Math 002 (Solid Mensuration) – for students enrolled under the Non-STEM class.</p>
            </div>
            <ul className="text-gray-700 space-y-2 text-lg mt-4">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The students who failed in the subjects mentioned above will automatically be advised to shift to a non-engineering curricular program.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The students who got a grade of between 75% (3.0) – 79% (2.6) will be under the Conditional Status, and will be subjected to re-evaluation based on their over-all performance in school. The re-evaluation will determine as to whether these students will be allowed to proceed, to be given another semester under probationary status, or will be advised to shift, while the students enrolled under the Non-STEM class to be able to proceed.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">•</span>
                <span>The student who failed in the same subject three (3) times or failed in three (3) subjects in one semester alone without valid reason will be advised to shift to other curricular program and will no longer be admitted at the College of Engineering.</span>
              </li>
            </ul>
          </div>

          {/* Accountancy */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN ACCOUNTANCY
            </h3>
            
            <div className="mb-6">
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">Admission Requirements:</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>An applicant must be a graduate of secondary high school with a weighted average of 85% and above supported by the original copy of 137-E (report card).</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>If the applicant is a transferee, he/she must present his/her credentials or honorable dismissal for evaluation.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must pass the CPSU College Admission Test.</span>
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">Retention Policies:</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must maintain a grade of 85% in Accounting subjects, 82% in Mathematics and 83% in English, and must have no failing grades in any subjects.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>For the second year, the student must pass the qualifying examination to be conducted by the College before he/she be admitted to the third year level.</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">Other Policy:</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>No Bachelor of Science in Accountancy graduate will be granted Transcript of Records (TOR) for the CPA Board Examinations unless he/she has completely attended a review in an accredited review center either in the University or outside the University of his/her choice.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Criminology */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
            <h3 className="text-2xl font-bold text-[#3eb489] mb-6 text-center">
              BACHELOR OF SCIENCE IN CRIMINOLOGY
            </h3>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6 rounded-r-lg">
              <p className="text-sm text-gray-700 italic">
                (Approved by the NSCA Board of Trustees' Resolution No.37, s. 2007; Amendments approved by the
                CPSU Board of Regents'75th Regular Meeting dated July 9, 2015 per Resolution No. 28, s. 2015; and
                Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via Zoom at CPSU,
                Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020; and
                Amendments approved by the CPSU Board of Regents' 118th Regular Meeting via Hybrid Conferencing
                at CHED Central Office, Quezon City on September 5, 2023)
              </p>
            </div>

            <p className="text-gray-700 mb-6 text-lg">
              A student who would like to enroll in the Bachelor of Science in Criminology in CPSU shall be subjected to the
              following admission requirements and retention policies to wit:
            </p>

            <div className="mb-6">
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">Admission Requirements:</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>Student-applicant is preferably a graduate of senior high school in HUMMS tract as supported by the original copy of his/her report card or transcript of records.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must have a grade of 80% and better in all subjects in the senior high school report card.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must pass the CPSU College Admission Test (CCAT).</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must pass the Aptitude Test for Criminologist.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must be psychologically fit as supported by satisfactory psychological assessment results issued by a licensed guidance counselor, licensed psychometrician or licensed assessment psychologist.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must be physically fit as supported by a medical certificate issued by a medical doctor as evidenced by negative drug test and negative Hepa-B screening laboratory results.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must have very satisfactory English and Filipino communication skills, both written and spoken.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must satisfactorily pass the interview conducted by the assigned committee.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>He/she must have no body tattoos and other body markings.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>At least have 1.62 meters height for male and 1.52 meters height for female; for members of indigenous people, at least 1.51 meters height for male and 1.45 meters height for female.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>If a student does not meet the height requirement set by the program yet insisted to enroll, he/she must sign a waiver together with his/her parents/legal guardians in case his/her height does not meet the requirement for a police officer or in any military service, before he/she be admitted in the program.</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-[#3eb489] mb-4">Retention Policies:</h4>
              <ul className="text-gray-700 space-y-2 text-lg">
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>Must maintain the grade of at least 80% and better in both minor (general education) or major (professional education) courses enrolled every semester in every year level.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>If graduating student, he/she must pass the comprehensive examination administered upon culmination of the Special Topic course.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1">•</span>
                  <span>The student must maintain good moral behavior during his/her stay as a student in the University; if proven guilty of committing major offense against the Policies of Student Discipline of the state university, he/she will be disqualified to continue the BS Criminology program in the university.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default RetentionPolicy;
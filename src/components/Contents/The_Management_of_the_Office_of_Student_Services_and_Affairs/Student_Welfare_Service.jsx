import React from 'react';

const StudentWelfareService = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">A. Student Welfare Services</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p>
            These are basic services that are necessary to serve the well-being of students which include Information,
            Orientation and Awareness, Guidance and Counseling, Career and Placement, Economic Enterprise Development,
            and Student Handbook Development.
            </p>
        </div>
        <br />
        {/* 1. Information and Orientation Services */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>1. Information and Orientation Services</strong></h4>
            
            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
              <div className="space-y-4 text-gray-700">
                <p>To provide information materials on institutional mission, vision and goals, academic, rules and regulations,
                student conduct and discipline, student programs, services and facilities and other relevant information
                necessary for student development and these are accessible and available to all students.</p>
                <p>To conduct regular orientation program being held for new and continuing students responsive to their
                needs, including orientation on the dynamics and nature of person with disabilities, and relevant laws and
                policies affecting persons with disabilities.</p>
                <p>To provide students organized, updated, and readily available educational, career, and personal/social
                materials in different accessible formats.</p>
                <p>Information materials include statutes affecting students such as (a) RA 9262 or Anti-Violence Against
                Women and Children Act; (b) guidelines on drug prevention and control; (c) RA 7877 or the Anti-Sexual
                Harassment Act of 1995; (d) HIV Aids awareness; (e) self-care and healthy lifestyles; and (f) RA 9442,
                particularly on the provision on public ridicule and vilification against persons with disability.</p>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
              <p className="text-gray-700">Information and Orientation Services is being managed by the Dean of OSSA in close coordination with the
              Guidance and Counseling unit, Student Publication Unit and SSG.</p>
            </div>
          </div>

          {/* 2. Counseling and Guidance Services */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>2. Counseling and Guidance Services</strong></h4>
            
            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
              <div className="space-y-3 text-gray-700">
                <p>To assist the students achieve their maximum potential by developing self-awareness and self-realization;</p>
                <p>To make available channels in optimizing the students' capabilities for achievement; and</p>
                <p>To assist the students in making satisfactorily adjustment in the College and in reaching responsible
                decisions in academic, personal and social areas of their lives.</p>
              </div>
            </div>

            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
              <p className="text-gray-700">The Counseling and Guidance unit is being managed by the incumbent Guidance Counselor together with
              other faculty members designated as assistant guidance counselors.</p>
            </div>

            <div>
              <h5 className="font-bold text-[#2d8b6d] mb-3">Services</h5>
              <p className="text-gray-700 mb-4">The Counseling and Guidance unit offers a wide variety of services for individual students to achieve self-
              awareness, self-acceptance, self-understanding, self-direction and self-actualization. Likewise, it offers the
              following services to students such as:</p>
              
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Guidance Service</strong> – a set of services using an integrated approach to the development of well-functioning
                    individuals primarily by helping then to utilize their potentials to the fullest.
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Counseling</strong> – conducted either individually or in groups to facilitate positive change in student behavior,
                    feelings, and attitudes on topics ranging from personal to career concerns. Confidentiality in counseling
                    is very important.
                    <div className="mt-2 ml-4 space-y-2 text-gray-600">
                      <p>Gender sensitive individual and group counseling shall be provided by a licensed counselor. The
                      acceptable ration of counselor to student population is at least 1:1,000.</p>
                      <p>A counseling room is provided to ensure the privacy and confidentiality of counseling sessions. The
                      records and/or counseling notes are maintained and kept confidential.</p>
                      <p>Appropriate and pro-active intervention programs and strategies may be adopted to ensure that
                      every student's need for guidance and counseling and psycho-social services may be provided in a timely
                      manner.</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Appraisal</strong> – gathering information about students through the use of psychological tests and non-
                    psychometric devices.
                    <div className="mt-2 ml-4 space-y-2 text-gray-600">
                      <p>The Guidance Office maintains cumulative records which contains relevant information about the
                      student, e.g. family background, tests data, disability records, etc. Records shall be appropriate, usable
                      and regularly updated.</p>
                      <p>There shall be provision for a well-planned assessment program for student with appropriate
                      standardized psychological tests administered, scored and interpreted to student, teachers, and
                      concerned individuals, e.g., parents.</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Individual Inventory</strong> – serves as the 201 file of the students which includes records of admission,
                    psychological tests taken, counseling visits, and other pertinent information about the student
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Psychological Assessment</strong> 
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2 rounded-r-lg">
                      <p className="text-sm text-gray-700 italic">
                        (Amendments approved by the CPSU Board of Regents' 118th Regular Meeting
                        via Hybrid Conferencing at CHED Central Office, Quezon City on September 5, 2023)
                      </p>
                    </div>
                    <p className="mt-2">– given to students who may be in need of such and whose evaluation may be an aide or a tool in the helping process.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Follow-up</strong> – this is a continuing service to the students which includes: a follow-up of the progress of the
                    case; systematic monitoring to determine the effectiveness of guidance activities, in general, and
                    placement in particular; and follow-up and referral schemes must be adequate and appropriate for
                    students and concerned parties.
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Referral</strong> – cases which are considered beyond the scope of expertise of the office are referred to more
                    experienced and competent professionals as part of the helping process.
                    <p className="mt-2">Furthermore, information about a student is not given without the written permission, except in case
                    of imminent danger to self or others, child or adult abuse, court order or otherwise required by law.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Career and Job Placement Services */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>3. Career and Job Placement Services</strong></h4>
            
            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
              <div className="space-y-3 text-gray-700">
                <p>To assist the students for vocational and occupational fitness and employment</p>
                <p>To provide employment counseling to graduating students</p>
                <p>To make available to students information on career pathing</p>
                <p>To mold students to become more disciplined and responsible future citizens of the work/labor force
                through values development activities and other related pre-employment activities.</p>
              </div>
            </div>

            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
              <p className="text-gray-700 mb-3">The incumbent Guidance Counselor manages the Career and Job Placement Services by performing the
              following duties and responsibilities</p>
              <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>assists students in their career discovery</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>conducts career counseling/advising</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>facilitates/scouts opportunities for job placement</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>conducts job fairs</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>provides internet links</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>initiates programs and training or career orientation to graduating students at least before the end
                  of the school year</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-gray-700 mb-3">Furthermore, for proper implementation of Career and Job Placement Services, the Guidance Counselor
              shall:</p>
              <div className="space-y-2 text-gray-700">
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>institute valid appraisal data of student for career and job placement; there shall have continuous
                  follow-up and monitoring of student placement and conducted on regular basis;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>maintain active networking with school, community, alumni, and other relevant agencies for career
                  and job placement of students;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>provide informative materials in accessible formats on career and job opportunities and skills
                  development program shall be made available;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>conduct regular career seminars and job placements services for the students;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>have mechanisms to institutionalize the link with industries; and</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>inform students of the timelines for the assistance of the state university in seeking career and job
                  placement at least until a specified period of time.</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Economic Enterprise Development */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>4. Economic Enterprise Development</strong></h4>
            
            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
              <p className="text-gray-700 mb-3">To cater to the other economic needs of students such as but not limited to:</p>
              <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>student cooperatives</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>entrepreneurial projects</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>income generating projects</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>savings</span>
                </div>
              </div>
              <p className="text-gray-700 mt-3">To promote and develop student economic enterprises but not limited to academic activities.</p>
              <p className="text-gray-700 mt-3">If in case the state university opted to organize cooperative, the same must be recognized/registered
              with the Cooperative Development Agency (CDA) subject to the existing laws and guidelines of the said
              Agency.</p>
            </div>
          </div>

          {/* 5. Student Handbook Development */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>5. Student Handbook Development</strong></h4>
            
            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
              <div className="space-y-2 text-gray-700">
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>To provide mechanisms to develop the Student Handbook for CPSU students</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>To make updates of student handbook into accessible formats such as but not limited to electronic, large print, media, braille, and sign language</span>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <span>To provide proper dissemination, information, and guidance of students and university stakeholders on student handbook</span>
                    <p className="text-gray-600 mt-2">There shall be mechanisms to archive and retrieve previous student handbooks for purposes of improving the same.</p>
                    <p className="text-gray-600">A representative from the student body must be included in the development and revision of student
                    handbook.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
});

export default StudentWelfareService;
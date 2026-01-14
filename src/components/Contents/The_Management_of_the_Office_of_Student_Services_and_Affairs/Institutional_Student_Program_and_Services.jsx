import React from 'react';

const InstitutionalStudentProgramandServices = React.forwardRef((props, ref) => {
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
            These are programs and activities offered by CPSU to facilitate the delivery of essential services to the students
            that include Admission, Scholarships and Financial Assistance Program, Medical Health Services, Food Services,
            Security Services, Safety Services, Housing and Residential Services, Multi-Faith Services, Foreign/International
            Students, Services for Students with Special/Specific Needs and other programs such as Cultural Arts Development
            Program, Sports Development Program, Social and Community Involvement Programs, among others
            </p>
        </div>
        <br />
        {/* 1. Admission Services */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>1. Admission Services</strong></h4>
            <p>refer to services that take care of the processing of students’ entrance and
               requirements.
            </p>

            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
              <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>To ensure that requirement and procedures for admission are in place with consideration/reasonable
                        accommodation for those applicants and/or persons with disabilities as stipulated in RA 7277
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Stakeholders are properly informed of the guidelines of the CPSU</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>List of tuition and other school fees and educational visits and field trips must be posted in conspicuous
                        places
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
              <p className="text-gray-700">Information and Orientation Services is being managed by the Dean of OSSA in close coordination with the
              Guidance and Counseling unit, Student Publication Unit and SSG.</p>
            </div>
          </div>

          {/* 2. Scholarships and Financial Assistance Program */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
            <h4 className="text-xl font-bold text-[#3eb489] mb-4"><strong>2. Scholarships and Financial Assistance Program</strong></h4>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2 rounded-r-lg">
                      <p className="text-sm text-gray-700 italic">
                        (Amendments approved by the CPSU Board of Regents during
                        its 108th meeting, 2nd Quarter of 2022-Regular,at Coast Boracay Hotel, Malay, Aklan on July 9, 2022 per Resolution No.
                        037, s. 2022; and Amendments approved by the CPSU Board of Regents’ 118th Regular Meeting via Hybrid Conferencing
                        at CHED Central Office, Quezon City on September 5, 2023) 
                      </p>
                    </div>
                    <p>refers to the management, generation and/or allocation of funds for scholarship and financial aid to deserving students. </p> <br />
                    <p>CPSU shall have student scholarships and financial assistance in various forms and accessible modalities available to students with appropriate screening and monitoring procedures, and guidelines understood by applicants and recipients. </p> <br />
                    <p> There shall be structures to provide access to scholarship and financial assistance instituted. Availability, qualification requirements, and procedures for availment of scholarships and financial aid should be widely and promptly disseminated in various media.</p> <br />
                    <p>There shall be mechanisms for CPSU to institutionalize more compassionate policies and guidelines particularly for those students belonging to the vulnerable and/or marginalized sector of our country. The CPSU must provide access on any financial assistance in cases where the stated students cannot pay on the particular moment. </p>
            
            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Student Scholarship and Educational Assistance Program</h5>
              <div className="space-y-3 text-gray-700">
                <p>This program is designated to take charge of financial assistance to deserving students.</p>
              </div>
            </div>
            
<div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
               <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>To assist students who generally belong to the “poor but deserving” group to find ways and means of financial support (through scholarships and grants) for educational purposes. </span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>To provide assistance to students who are wishing to apply for a scholarship grant.</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>To scout for possible scholarship grantors (private grantors) to deserving students.</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
              <div className="space-y-3 text-gray-700">
                <p>The designated Coordinator manages the Student Scholarship and Educational Assistance Program as
                    she/he carries out a specific function, that is, to offer vocational guidance to low income students, scholarships
                    and financial assistance suited to individual’s needs. Furthermore, this program is pursued by the Coordinator as she/he:</p>
              </div>
               <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>takes charge of the different scholarship and educational grants offered to students either by the state
                        university, the national government or by any interested individual, group of persons or private company;
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>disseminates information on possible scholarship slots;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>prepares and implements the Memorandum of Agreement between the grantor and the state university;</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>conducts the screening of interested students wishing to avail of the scholarship grant;</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>undertakes the processing of scholarship papers of the students; and</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>maintains up-to-date records of student scholars of the state university for data bank and information purposes.</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h5 className="font-bold text-[#2d8b6d] mb-3">Scholarships and Educational Grants Implemented in CPSU</h5>
             <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2 rounded-r-lg">
                      <p className="text-sm text-gray-700 italic">
                        U (Approved by the CPSU Board of Regents’ 118th Regular Meeting via Hybrid Conferencing at CHED Central Office, Quezon City on September 5, 2023)
                      </p>
                    </div> <br />
                    <p>A student can avail only one (1) scholarship program per semester</p>
            </div>

            <div>
              <h5 className="font-bold text-[#2d8b6d] mb-3">a) Government Funded Scholarship Grants</h5>
              <strong><p className=" mb-4">1. Republic Act No. 10931: An Act Promoting Universal Access to Quality Tertiary Education by
              Providing for Free Tuition and Other School Fees in State Universities and Colleges, Local Universities and Colleges and State-Run Technical-Vocational Institutions, Establishing the Tertiary
              Education Subsidy and Student Loan Program, Strengthening the Unified Student Financial  Assistance System for Tertiary Education, and Appropriating Fund Therefor
                </p> </strong>
              <p>As a state university, CPSU implements the Republic Act No. 10931, also known as the “Universal Access to Quality Tertiary Education Act of 2017.” </p> <br />
              <p>CPSU students avail the following benefits as provided in Section 7 of the Implementing Rules and Regulations of Republic Act No. 10931: </p>
             </div><br />
             <div className="space-y-4 text-gray-700 mb-4">
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>A.</strong> free tuition for all courses/subjects/classes enrolled in during a particular semester/term, as part of the curriculum and are essential to obtaining a degree. This includes approved petitioned classes,
                    but not non-credit within-semester tutorial or review classes, nor review and enhancement classes offered by the HEI;
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>B.</strong> free miscellaneous, other school fees, and similar or related fees, which include
                  </div>      
            </div>
            <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>library fees;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>computer fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>laboratory fees</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>school ID fees</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>athletic fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>admission fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>development fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>guidance fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>handbook fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>entrance fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>registration fees</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span> medical and dental fees</span>
                </div>
              </div>
              <p className='mb-4'>Provided, that only the first copies/printouts of school ID, library ID, and student handbook shall be free, and any subsequent requests by the student can be charged the usual fees.”</p>
              <p className='mb-4'>Moreover, the Implementing Rules and Regulations of Republic Act No. 10931 also provides: “Section 6. Exceptions to Free HE. The following students are ineligible to avail of Free Higher education: </p>
              <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>(a) students who have already obtained a bachelor’s degree or comparable undergraduate degree from any public or private HEI;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>(b) students who fail to comply with the admission and/or retention policies of the SUCs or LUCs, provided that the failure to comply with the SUC or LUC’s retention policies results in the student’s permanent disqualification from enrolling in any SUC or LUC.</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>(c) students who fail to complete their bachelor’s degree or comparable undergraduate degree </span>
                </div>
                <div className="space-y-2 text-gray-700 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>i. provided, that in the case of shiftees, any semester wherein the student has availed of the benefits of free higher education will be subtracted from the expected duration of the current program in which the student is en</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>ii. provided further, that in the case of transferees, any semester wherein the student has
                        availed of any form of government-funded StuFAP shall be subtracted from the expected
                        duration of the current program in which the student is enrolled.</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span> iii. provided further, that in the case of returning students and other students who went on a
                        leave of absence (LOA), the determination and computation of their free higher education
                        benefit shall be without prejudice to the most expedient way of completing their studies;</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span> iv. provided finally, that the SUCs and LUCs shall decide on the cases that merit the extension of
                        the availment of free higher education; and</span>
                </div>
              </div>
               <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>(d) students who voluntarily opt out of the free higher education provision.</span>
                </div>
              </div >
               <p className='mb-4'>Students who are not eligible to avail of the Free Higher Education provision shall be charged tuition and other school fees as determined by the Governing Boards of the SUCs and LUCs.”</p> 
              </div>
               <div className='mb-4' >
              <strong><p className=" mb-4">2. Agricultural Competitiveness Enhancement Fund Grants-in-Aid for Higher Education Program(ACEF-GIAHEP)
                </p> </strong>
             </div>
                   <div className="space-y-2 text-gray-700 ml-4">
                    <p>Qualifying Criteria: </p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be an incoming college, post-secondary, or a returning student;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Intends to enroll in CPSU-Kabankalan City (main) Campus in Agriculture-relevant curricular programs;</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be in need of financial assistance subject to submission of requirements provided under the implementing guidelines of DA-ACEF Scholarship Program; and</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must not be a recipient of any other government scholarship of a similar nature</span>
                </div>
              </div>

              <div className='mb-4' >
              <strong><p className=" mb-4">3. CHED-Supervised Scholarship Programs:
                </p> </strong>
             </div>
                   <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.1. CHED Scholarship Program (CSP)</p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Graduating in High school/High School Graduate with General Weighted Average (GWA) of at least 90%;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Combined annual gross income of parent/s, guardian which does not exceed FOUR Hundred
                        Thousand Pesos (Php 400,000.00), an applicant must present a written certification or medical
                        findings of illness of a family member, or school certifications of two or more dependents enrolled in college. </span>
                </div>
              </div>  

              <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.2. CHED Merit Scholarship Program (CMSP)</p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Graduating high school student/ High school graduate with general weighted average (GWA)
                        of at least 96% for Full Merit Program and 93% to 95% or its equivalent for Half Merit Program;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Student-applicants belonging to the special group of persons such as the underprivileged
                        and Homeless Citizens under Republic Act (RA) No. 7279, Persons with Disability (PWDs)
                        under RA No. 7277 as amended, Solo Parents and/or their Dependents under RA 8371, shall
                        submit certifications and/or Identification Cards (IDs) issued by the appropriate offices or
                        agencies; and
                        </span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Shall Avail of only one government-funded financial assistance program.</span>
                </div>
              </div>        

               <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.3. CHED-Tulong-Dunong Program under Tertiary Education Subsidy (TDP-TES)</p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>High School graduates, with earned units in higher education with at least a passing general
                        weighted average (GWA); or passer of Alternative Learning System (ALS) Philippine Educational Placement Test (PEPT); and</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Combined annual gross income of parents/guardian not to exceed Three Hundred Thousand
                        Pesos (Php3000,000.00). In highly exceptional cases where income exceeds Php300,000.00,
                        the CHEDRO StuFAPs Committee shall determine the merits of the application.
                        </span>
                </div>
              </div>   

              <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.4. CHED-ESTATISTIKOLAR</p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Graduating college students with a General Weighted Average (GWA) of at least 80% or its equivalent;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Combined annual gross income of parent/s, guardian which does not exceed Four Hundred
                        Thousand Pesos (PhP400,000.00) or in any cases where the income exceeds PhP400,000.00, an
                        applicant must present a written certification or medical findings of illness of a family member
                        or school certifications of two or more dependents enrolled in college.
                        </span>
                </div>

              </div>
              <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.5. Scholarship Grants for Children and Dependents of Sugarcane Workers and Small Sugarcane Farmers (SIDA-SGP)
                    </p></strong>
                     <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.5.1. Undergraduate
                    </p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>High School graduate with or with earned college academic units relevant to the identified degree programs;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must pass the entry level requirements of identified SUC;</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Duly certified by SRA as Sugarcane Industry Workers and Small Sugarcane Farmer’s children dependents; and</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must have a combined annual gross income of parents/guardian not to exceed PhP300,000.00.</span>
                </div>
              </div>
              <div className="space-y-2 text-gray-700 ml-4">
                    <strong><p>3.5.2. Graduate
                    </p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>With appropriate undergraduate degree program and must pass the entry level requirements identified by the SUC for Masters and Doctorate degree programs;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Duly certified by SRA as Sugarcane Industry Workers and Small Sugarcane Farmer’s children dependents; and
                  </span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must have a combined annual gross income of parents/guardian not to exceed PhP500,000.00.</span>
                </div>
              </div>
              </div>

              <div className="space-y-2 text-gray-700 ml-4 mb-4">
                    <strong><p>3.6. Scholarship Program for Coconut Famers and their Families (CoScho)</p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a Filipino citizen;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>GGraduating high school student/high school graduate with a general weighted average grade
                        (GWA) of 80% or its equivalent or college student with earned academic units relevant to the
                        degree programs identified by PCA with a GWA of 80% the previous semester or its equivalent;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Pass the entry level requirements of identified State Universities and Colleges (SUCs);</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Not be a recipient of any government-funded financial assistance program;</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Duly registered coconut farmer in the NCFRS or his/her dependent; and</span>
                </div>
                 <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must have a combined annual gross income of parents not exceeding ₱300,000.00</span>
                </div>
              </div>

              <div className='mb-4' >
              <strong><p className=" mb-4">4. City of Kabankalan, Negros Occidental
                </p> </strong>
             </div>
             <div className="space-y-2 text-gray-700 ml-4 mb-4">
                    <strong><p>4.1. City Educational Assistance Program, Office of the City Mayor</p></strong>
              </div>
              <div className="space-y-2 text-gray-700 ml-4 mb-4">
                    <strong><p>4.2. City Social Welfare & Development, Kabankalan City Educational Assistance Program (CSWD-KCEAP), Office of the City Mayor, City of Kabankalan, Negros Occidental </p></strong>
              </div>

             <div className="space-y-2 text-gray-700 ml-4 mb-4">
                    <strong><p>4.3. City Social Welfare & Development, GAD – Educational Assistance Program</p></strong>
                    <p>Qualifying Criteria:</p>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must be a resident of the City of Kabankalan and of good moral character as certified by the principal of the school and the Punong Barangay where she/he is residing</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must have finished Grade 10 with a general average of at least 80% and with no failing grade in any subject; and</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must belong to a family whose gross annual income is below the poverty threshold level as set by the National Economic Development Authority (NEDA);</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must not be related to any beneficiary of the National, Regional, Provincial or City Educational Assistance Program up to the third civil degree of consanguinity; and</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Must not have availed of National, Regional, Provincial or City Educational Assistance.</span>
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
    </section>
  );
});

export default InstitutionalStudentProgramandServices;
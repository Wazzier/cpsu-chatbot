import React from 'react';
import PropTypes from 'prop-types';

const StudentDevelopment = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <section 
      ref={ref} 
      className={`bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden ${className}`}
      aria-labelledby="student-development-title"
    >
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 id="student-development-title" className="text-4xl md:text-5xl font-bold mb-4">(B) Student Development</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <div className="space-y-4">
            <p>
              These are programs and activities designed for the enhancement and deepening of leadership skills and social
              responsibility, which include Student Organizations and Activities, Professional organization or societies, special
              interests, Leadership Training Programs, Student Council/Government, Student Discipline, Student
              Publication/Media.
            </p>
            <p className="text-gray-700 mb-4">
              The Student Development Program is facilitated by the Dean for Student Affairs who performs the following
              duties and responsibilities:
            </p>
            <div className="space-y-3 text-gray-700 mb-6">
              <p>
                plans, designs and implements a comprehensive student development program that enhances students'
                leadership qualities;
              </p>
              <p>
                during the school year, the following seminars and service-related workshops are held for student leaders
                from the different Departments and satellite campuses in the state university to develop strong campus
                student leaders to exceptional civic leaders of the future:
              </p>
              <div className="space-y-2 ml-4">
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Leadership Trainings and Seminar Workshops for student leaders</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Eco-Camp on Youth and Students Advocates of Gender Equality (YSAGE)</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Peer Facilitation for Victims of Gender-Based Violence</span>
                </div>
                <div className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Echo Seminars</span>
                </div>
              </div>
              <p>to assist students interested in leadership development skills; and</p>
              <p>
                gives students opportunities in class activities and discussions to understand theories and models and apply
                leadership learning through service and community integration.
              </p>
            </div>
          </div>
        </div>

        {/* Student Activities Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>1. Student Activities</strong>
          </h4>
          <p>
            supervision, recognition, and monitoring of student organizations and their activities
            such as leadership programs, student publication, student organizations, sports development, volunteerism,
            peer helper program, etc. 
          </p>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
            <div className="space-y-4 text-gray-700">
              <p>
                To provide a system of accreditation, re-accreditation, monitoring and evaluation using participatory
                institutional procedures and processes in recognition of basic rights to organize
              </p>
              <p>To widely disseminate the requirements and procedures for recognition/accreditation of student groups. </p>
              <p>To provide accredited student organizations adequate office space and other institutional support.</p>
              <p>
                To ensure that the Constitution and By-Laws of student organizations shall provide for and require
                participation in activities on anti-drug abuse, awareness and drug abuse prevention initiated by
                Government and Non-Government Organizations.
              </p>
              <p>
                To provide mechanism to coordinate with the university administration relative to the treatment and
                rehabilitation of students with drug-related problems. 
              </p>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="font-bold text-[#2d8b6d] mb-3">Co-Curricular and Extra-Curricular Activities in CPSU</h3>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Specific Activities</h5>
            <p className="text-gray-700">
              All meetings, field trips, industrial visits or social functions of students held inside or outside the campus
              shall have prior recommendation by the Dean for Student Services and Affairs and approved by duly
              constituted authorities.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Socialization Activities</h5>
            <p className="text-gray-700">
              Any organized accredited student group and curricular student group may be permitted to have
              socializing activities within the semester provided that such activities shall be held when 70% of the class
              hours of the term or semester shall have been completed.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Socio-Cultural Program</h5>
            <p className="text-gray-700">
              The student government and other accredited student organizations can hold a literacy, musical or
              socio-cultural program or debate or discussion of some public issues, provided however, that such request
              shall follow the university Calendar of Activities.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">University Annual Calendar of Student Activities</h5>
            <p className="text-gray-700">
              All accredited student clubs and organizations and the Supreme Student Government will have to
              submit to the state university through the Office of Student Services and Affairs an annual Calendar of
              Student Activities which will have to be completed by the Office of Student Services and Affairs. This
              Calendar of Student Activities should follow strictly the rules pertaining to the conduct of student activities
              by the students. Such calendar will have to be approved by the President through the Office of the Vice
              President for Academic Affairs as endorsed by the Dean for Student Services and Affairs. No group of
              students can carry out an activity or implement a project if it is not included in the Calendar of Activities
              of the state university.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Use of University Premises and Facilities</h5>
            <p className="text-gray-700">
              The use of the university premises and facilities shall have prior approval from the university President
              or any of his authorized representative through the Dean for Student Services and Affairs. 
            </p>
            <p className="text-gray-700">Only accredited student organizations and/or clubs are entitled to the use of all available facilities.</p>
            <p className="text-gray-700">
              The officers of the concerned student organizations shall be responsible for the damages to university
              properties and facilities incurred during such student activities.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Chaperonage</h5>
            <p className="text-gray-700">
              All dances, picnics, excursions, student group activities and other social functions shall be properly
              chaperoned. The class advisers and/or student club/organization adviser/s have the responsibility of
              chaperoning such activities of students.
            </p>
            <p className="text-gray-700">
              A waiver or parental consent should be presented to the Dean for Student Services and Affairs when
              activities are to be conducted outside the university campus.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-[#2d8b6d] mb-3">Faculty Adviser/s</h5>
            <p className="text-gray-700">
              All curricular, co-curricular and extra-curricular activities of the students shall be under the supervision
              of the faculty adviser/s. All designated faculty adviser/s shall be present in all affairs of the student
              organization they supervise. All decisions affecting the conduct of the activity shall bear the approval of
              the faculty adviser/s.
            </p>
          </div>
        </div>

        {/* Student Organizations Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>2. Student Organizations and Activities</strong>
          </h4>
          <p>
            refer to the recognition/accreditation, supervision and monitoring
            of student groups including the evaluation of their activities. 
          </p>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
            <div className="space-y-4 text-gray-700">
              <p>
                To enhance the growth of students as individuals and members of the academic community by
                encouraging the formation of different student clubs and organizations within the state university.
              </p>
              <p>
                To complement the academic and curricular growth and development of the students through various
                student projects and activities such as sports fests, quiz bees and the like.
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
            <p className="text-gray-700 mb-3">
              The Student Organizations and Activities are facilitated by the Dean of Student Services and Affairs as she/he
              carries out the following functions:
            </p>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  handles the different accredited student clubs and organizations and the student government;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  coordinates with the different student organizations regarding the formulation and implementation of
                  relevant student activities geared towards the total development of students;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  designs, implements and manages in partnership with the Supreme Student Government (SSG) and other
                  recognized student organizations, comprehensive activities and programs, especially those that develop
                  leadership, service to the community, cooperation and teamwork, and other qualities consistent to the
                  CPSU Philosophy, Vision and Mission;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  regulates and monitors SSG and other organizations and their activities in adherence to the principles the
                  state university stands for;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  formulates, recommends and implements rules and regulations governing organized student activities
                  in accordance with the general policies of the state university;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  takes charge of the direction and supervision of the organized student activities conducted by the
                  students of the state university;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  implements the rules and regulations governing organized student activities for the purpose of
                  maximizing the potential of students;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>coordinates the activities of the students in educational, social and cultural affairs;</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>structures and recommends the approval of the Calendar of Student Activities; and</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>oversees the use of the Student Trust Fund for duly approved organized student activities.</span>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Services</h5>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Accredits student clubs and organizations per academic year.</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  Monitors the projects and activities of the different accredited student organizations, clubs, interest
                  groups, the different Supreme Student Government of CPSU system and the Federated Supreme Student
                  Government.
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Implements the CPSU Guidelines for Student Organizations and Activities</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Facilitates meetings/joint activities/exchange of ideas among student organizations</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  Endorses student requests for funding (projects, training, seminars) and the use of university facilities
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Approves the posting of promotional materials/advertisements within the campus.</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  Recommends university-wide activities geared towards the wholesome development of the students –
                  mentally, physically, emotionally, socially, spiritually and morally
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  Provides administrative and technical support to the official student newspaper of the state university.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Training Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>3. Leadership Training</strong>
          </h4>
          <p>
            are programs and opportunities to develop and enhance leadership effectiveness in
            the personal level and student organizations. 
          </p>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>To provide leadership training programs for students</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>To provide opportunities for interaction with counterparts from other institutions</span>
              </div>
            </div>
          </div>
        </div>

        {/* SSG Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>4. Supreme Student Government (SSG)</strong>
          </h4>
          <p>
            The student government of the Central Philippines State University shall be officially called the Supreme
            Student Government (SSG), which is the highest governing body of students. This body is created for the
            purpose of serving as a link and bridge between the CPSU Administration, the faculty and the students; thus
            it functions for the betterment of the student population of the state university
          </p>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
            <p className="text-gray-700 mb-3">
              The CPSU Supreme Student Government (SSG) is managed by the designated Adviser together with an
              Assistant adviser who report directly to the Dean for Student Services and Affairs while performing the
              following duties and responsibilities:
            </p>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  Provide guidance to the officers of the SSG in the planning, conceptualization and implementation of
                  programs and activities for the academic year;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Initiates the holding of seminar that would train the officers in good governance; and</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Attends midyear and end of the year workshops of the SSG.</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Election of SSG Officers</h5>
            <p className="text-gray-700 mb-3">
              The officers of the Supreme Student Government (SSG), as provided for in its Constitution and By-laws, shall
              be elected by the members thereof.
            </p>
            <p className="text-gray-700">
              Election of officers of the Supreme Student Government is, on the other hand, governed by the Student
              Election Code which is implemented and carried out by an independent student body, the CPSU Election
              Committee; and provided further, that such election committee has satisfactorily met the criteria in selecting
              its members and is operating according to and as provided for in the Constitution and By-laws of the Supreme
              Student Government.
            </p>
            <p className="text-gray-700 mb-3">
              The CPSU Election Committee is tasked to oversee the orderly conduct of student elections and to religiously
              carry out the rules, regulations and guidelines specified in the Election Code.
            </p>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">SSG Membership</h5>
            <p className="text-gray-700 mb-3">
              The membership to the SSG shall be limited to the bonafide students of the state university. Every student
              officially enrolled in CPSU automatically becomes a member of the SSG.
            </p>
            <p className="text-gray-700 mb-3">
              All members of the Supreme Student Government (SSG) shall finance the projects and activities of the
              SSG through the SSG Fee – the amount of which is fixed and determined by the Board of Regents. Accounting
              and auditing procedures of finances is indicated in its Constitution and By-Laws and the CPSU Guidelines on
              Student Organizations and Activities.
            </p>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">SSG Constitution and By-Laws</h5>
            <p className="text-gray-700 mb-3">
              The CPSU Supreme Student Government is governed by its own Constitution and By-laws drafted and
              ratified by its members and approved by the university President. This will guide the operation of the SSG,
              through its set of duly elected officers of the SSG.
            </p>
            <p className="text-gray-700 mb-3">
              No student government is allowed to function in the state university without prior approval of the
              Constitution as required by the CPSU Guidelines of Student Organizations and Activities.
            </p>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Federated Supreme Student Government (SSG)</h5>
            <p className="text-gray-700 mb-3">
              Since CPSU is a multi-campus state university, all elected SSG presidents of the different campuses of
              the CPSU system shall confederate and shall form the federation of state university student governments.
            </p>
            <p className="text-gray-700 mb-3">
              The President of the federation shall sit as the Student Representative in the Board of Trustees of the
              state university.
            </p>
            <p className="text-gray-700 mb-3">
              This federation shall exist to serve the purpose of unifying all efforts of the CPSU system student
              governments in addressing the needs of the student population of the state university through a
              representation in the CPSU Board of Regents.
            </p>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Election of the Student Federated Representatives</h5>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2 rounded-r-lg">
              <p className="text-sm text-gray-700 italic">
                (Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via Zoom at CPSU, Kabankalan City, Negros
                Occidental dated May 22, 2020 per Resolution No. 23, s. 2020; and Amendments approved by the CPSU Board of Regents'
                118th Regular Meeting via Hybrid Conferencing at CHED Central Office, Quezon City on September 5, 2023)
              </p> 
            </div>
            <p className="text-gray-700 mb-3">
              The SSG President of each CPSU campus is qualified to run as candidate for the CPSU Student Federated
              Association President representing the CPSU students in the Board of Trustees.
            </p>
            <p className="text-gray-700 mb-3">
              The candidate for Student Federated Association President must have passed the standard qualification
              as follows:
            </p>
            <div className="space-y-2 text-gray-700 ml-4 mb-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Must have good scholastic records with at least an average of 2.5 or better and should have no
                failing grades;</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Must have good moral character and without derogatory records;</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Must be fluent both in English and Filipino; and</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Must be endorsed by the SSG Adviser and Campus Administrator, respectively.</span>
              </div>
            </div>
            <p className="text-gray-700 mb-3">
              The criteria to be used for screening the recommended candidates will be prepared by a committee to
              be chaired by the Dean for Student Services and Affairs with the Guidance Counselor and Registrar as
              members.
            </p>
            <p className="text-gray-700 mb-3">
              The voting power of the students in every campus is determined by having a ratio of one (1) vote per 50
              students who are currently enrolled in that campus. The student-voters are preferably the officers of the
              organizations and President of each class.
            </p>
            <p className="text-gray-700 mb-3">
              A fraction in excess of a whole number of say 25 up to 49 students in every campus is considered one
              vote while less than 25 is considered zero value.
            </p>
            <p className="text-gray-700 mb-3">
              In the event that the incumbent Student Federated Representative transfers, stops, becomes
              incapacitated or dies during his/her term of office, the administrative council may appoint the next
              runner up in the previous election of the Student Federated Representatives. In case the vacancy of the
              President happens within the last three (3) months before the end of school year (May), the same
              principle may be applied by the Administrative Council to allow the next President to assume the vacated
              position but only to finish the remaining term.
            </p>
            <p className="text-gray-700 mb-3">
              The annual election will be done every last Monday of September at the CPSU main campus
              (Amendments approved by the CPSU Board of Regents' 118th Regular Meeting via Hybrid Conferencing
              at CHED Central Office, Quezon City on September 5, 2023)
            </p>
            <p className="text-gray-700 mb-3">
              The Advisers of the SSG of all campuses will be automatically the members of the Election Committee to
              be chaired by the Dean for Student Services and Affairs.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Election Procedure</h5>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Every candidate will be given a maximum of 5 minutes time to campaign</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Voting will be done by secret balloting</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Canvassing of casted ballots will be done right after the voting.</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Determination/confirmation of winner will immediately follow.</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Result of the election will be submitted to the Office of the President in writing.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Future Leaders of the Philippines Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>5. Future Leaders of the Philippines</strong>
          </h4>
          <p>
            The FLP is considered an intra-curricular organization of Central Philippines State University as an
            agriculture education institution and is being managed by the designated adviser who:
          </p>
          
          <div className="mb-6">
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  provides guidance to the officers of the FLP in the planning, conceptualization and implementation of
                  programs and activities for the academic year;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>initiates the holding of annual CPSU -wide FLP convention;</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>initiates the holding of seminar that would train the officers in good governance; and</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>attends midyear and end of the year workshops of the FLP in the local, regional, and national levels.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Student Discipline Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>6. Student Discipline</strong>
          </h4>
          <p>
            refers to the judicious implementation of institutional rules and regulations governing
            student behavior and conduct. 
          </p>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives</h5>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  To provide a gender and disability sensitive rules and regulations formulated in consultation with students
                  and faculty and published in a student manual that is accessible and disseminated to students including
                  student with disabilities, faculty and concurred in by parents. 
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  To ensure that rules and regulations define appropriate student conduct and prescribe sanctions for
                  misconduct such as but not limited to acts of vandalism, exaggerated utterances, irresponsible and
                  libelous statements and other negative acts of militancy that threaten peace and order and private and
                  public properties inside and outside the CPSU. 
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>To establish a discipline committee to ensure due process in dealing with student misconduct. </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>To ensure that there shall be timely mechanisms to address student grievance. </span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
            <p className="text-gray-700">
              Student Discipline is facilitated by the Dean for Student Affairs who reviews cases of students on
              discipline. As such, she/he carries out the following functions:
            </p>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  Coordinates with the Chief of Security of the state university in the implementation of CPSU policies and regulations;
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>implements the CPSU policies and regulations on student discipline;</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>maintains a record of student offenses and violations;</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>makes preliminary investigation and review on major offenses committed by students; and</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>submits reviewed cases of students on discipline to Academic Council for the latter's deliberation, recommendation or approval.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Student Publication Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>7. Student Publication</strong>
          </h4>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2 rounded-r-lg">
            <p className="text-sm text-gray-700 italic">
              (Amendments approved by the CPSU Board of Regents' 118th Regular Meeting
              via Hybrid Conferencing at CHED Central Office, Quezon City on September 5, 2023)
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Goals and Objectives:</h5>
            <div className="space-y-2 text-gray-700 ml-4">
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>
                  To support the RA 7079, otherwise known as "Campus Journalism Act of 1991" and other media forms
                  preferably within the framework of self-management
                </span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>To provide a mechanism to ensure that the provisions under RA 7079 are complied with</span>
              </div>
              <div className="flex items-start">
                <span className="w-1.5 h-1.5 bg-[#3eb489] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>To provide a mechanism to encourage other media and yearbook production</span>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Official Publications</h5>
            <p className="text-gray-700">
              The official school papers of CPSU shall be known as the "Ang Bagong Magsasaka" (ABM) for the Filipino
              language publication and "The Cenphilians" for the English language publication.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
            <p className="text-gray-700">
              The Student Publication unit is headed by the designated Student Publication Advisers together with the
              Editors-in-Chief duly selected from the staff members of the respective student publication.
            </p>
            <p className="text-gray-700">
              The ABM staff shall be selected through a competitive written and oral examination held on the last week
              of the second semester for senior staffers, and the third week of the first semester for the rest of the staffers
            </p>
            <p className="text-gray-700">
              The following criteria are to be used to select the new staffers, namely: examinations, relevant previous
              experiences, work ethics and values. The same criteria will be used to designate the old staffers to positions
              with due consideration to their performance rating in the previous semester/s.
            </p>
            <div className="mt-4">
              <p className="text-gray-700">Point weighted average is by percentage which is as follows:</p>
              <p className="text-gray-700">Written examination 40%</p>
              <p className="text-gray-700">Oral examination (personal interview) 30%</p>
              <p className="text-gray-700">Relevant previous experience (and/or performance rating) 20%</p>
              <p className="text-gray-700">Work ethics and values 10%</p>
            </div>
            <div className="mt-4">
              <p className="text-gray-700">The following criteria for the oral examination are used to select the student applicants, namely:</p>
              <p className="text-gray-700">Fluency of verbal expression 10%</p>
              <p className="text-gray-700">Values/judgment analysis 15%</p>
              <p className="text-gray-700">Personality traits 5%</p>
              <p className="text-gray-700">Total 30%</p>
            </div>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Appointment of the Staffers</h5>
            <p className="text-gray-700">
              A work contract is issued to the ranking students in the form of an appointment paper which states the
              specification of functions of the position in the Editorial Staff including tuition, scholarship, honorarium and
              other benefits which are given to deserving staffers. The appoint paper is issued to the student by the Dean
              for Student Services and Affairs as approved by the Vice President for Academic Affairs and duly signed by
              the student "in conforme" of the conditions stated in the appointment paper.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">The Head for Publication</h5>
            <p className="text-gray-700">
              As per R.A. 7079, the role of the Head for Publication is limited to one of technical guidance.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Services</h5>
            <p className="text-gray-700">
              The Student Publication unit gives students on-the-job training in newswriting, editing, photography, and
              advertising. Moreover, it is contemplated in the future as an on-line news center that serves as the community
              guide like listings of restaurants, hotels, apartments, transportation, campus maps and co-tourist spots or
              places to go within the vicinity of the school.
            </p>
            <p className="text-gray-700">
              Working in accordance with the issued guidelines of campus/student journalism, this unit updates student
              journalists on the current trends in newspaper writing by recommending to the student body and the
              university administration the attendance of student delegates to different symposia, seminars and lectures of
              the same nature. It also assists current staffers in the screening of interested students wishing to take an
              active part in the university student publication.
            </p>
            <p className="text-gray-700">
              A yearly competitive examination is conducted to determine the members of the Editorial Staff of the
              student publication. The university President through the Dean of Student Services and Affairs creates the
              Selection Committee whose members shall include a faculty member, an administrative staff, a practicing
              journalist, and a former member of the editorial staff of the student publication.
            </p>
            <p className="text-gray-700">
              The publication obtains its finances from the student population through the Student Publication Fee –
              the amount of which is fixed and determined by the Board of Regents
            </p>
            <p className="text-gray-700">
              Republic Act 7079 also known as the Campus Journalism Act and the Rules and Regulations Governing
              Organized Student Activities serve as the basic guidelines of the student organ.
            </p>
          </div>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Nature of Publication</h5>
            <p className="text-gray-700">
              CPSU may allow the publication of journals, magazines and other periodicals by the students subject to
              the approval of the university President. All such publications shall be under the general supervision of the
              Dean for Student Services and Affairs and shall reflect the goals and objectives of the state university.
            </p>
          </div>
        </div>

        {/* CPSU Yearbook Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 mb-8 border border-[#3eb489]/20">
          <h4 className="text-xl font-bold text-[#3eb489] mb-4">
            <strong>8. CPSU Yearbook</strong>
          </h4>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-2 rounded-r-lg">
            <p className="text-sm text-gray-700 italic">
              (Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via Zoom at CPSU, Kabankalan
              City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020)
            </p>
          </div>
          <p className="text-gray-700 mb-3">
            The official Yearbook of CPSU shall be known as the "Kalaw." All graduating students must comply to
            the requirement of Yearbook as part of their requirement for graduation from CPSU. 
          </p>
          
          <div className="mb-6">
            <h5 className="font-bold text-[#2d8b6d] mb-3">Personnel</h5>
            <p className="text-gray-700">
              The CPSU Yearbook is headed by the designated Yearbook Coordinator and Faculty Advisers together with
              the Editorial Staff duly selected from the graduating class of each batch. 
            </p>
            <p className="text-gray-700">
              The publication of the "Kalaw" shall be under the general supervision of the Dean for Student Services and
              Affairs and shall reflect the goals and objectives of CPSU as a state university
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

StudentDevelopment.displayName = 'StudentDevelopment';

StudentDevelopment.propTypes = {
  className: PropTypes.string
};

export default StudentDevelopment;
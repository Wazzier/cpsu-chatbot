import React from 'react';

const TheOfficeofstudentServiceandAffairs = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">THE OFFICE OF STUDENT SERVICES AND AFFAIRS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p className="text-lg mb-6">
            The Office of the Student Services and Affairs is an integral part of the CPSU academic community that is
            founded on the basic belief that "students are the most significant clients and stakeholders of the institution." Just like
            any other Higher Education Institutions (HEIs) in the country, CPSU is committed to the conviction that the education
            of its students engages more than going to class. Though educating the students is the main concern of college
            experience, it is also important that the student learns about self, other people, and existence in the society.
          </p>
          <p className="text-lg mb-6">
            The main role of the Office of Student Services and Affairs is to strive to enrich student learning and achievement
            by providing a good campus environment, by empowering to advocate their needs and by developing their leadership
            skills. It is on this light that CPSU offers different student services and programs to its students since one of its
            objectives is to prepare the latter to become responsible individuals through leadership opportunities and community
            involvement.
          </p>
          <p className="text-lg">
            Furthermore, CPSU also believes that an entire support system academic and student services must go hand in
            hand with teaching and learning. The different student services and programs offered by the Office of Student Services
            and Affairs are a critical component of the educational package CPSU is committed to provide to its students striving
            to balance family, work, civic and other responsibilities on their lives. For that reason, the importance of delivering
            those services must be engrained in every student of CPSU.
          </p>
        </div>
      </div>

      {/* Vision, Mission, Goals & Objectives */}
      <div className="space-y-8 p-8 md:p-12 pt-0">
        {/* Vision Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <h3 className="text-3xl font-bold text-[#3eb489] mb-6 text-center">OSSA VISION</h3>
          <p className="text-lg mb-6 text-gray-700">
            The Office of Student Services and Affairs of Central Philippines State University envisions to provide with:
          </p>
          <ul className="text-gray-700 space-y-4 text-lg">
            {[
              "creative, critical, highly functional and globally oriented student to graduate from the state university;",
              "a supportive yet challenging environment that encourages the students' holistic development;",
              "balanced co-curricular and extra-curricular activities of the different student groups that provide opportunities for the students to actualize their abilities as responsible and productive leaders and citizens;",
              "an atmosphere of healthy social interaction between and among students, faculty and administrative staff;",
              "an environment complementary to the academic training of students with different growth activities focusing on improving leadership, self-management and development skills;",
              "the development and enhancement of career goals and plans leading toward the achievement of a rewarding career, lifestyle and job; and",
              "the creation of a working environment with technologically advanced equipment, an updated information system and complete testing facilities."
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1 flex-shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <h3 className="text-3xl font-bold text-[#3eb489] mb-6 text-center">OSSA MISSION</h3>
          <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto">
            The Office of Student Services and Affairs of Central Philippines State University serves the students in the
            maintenance of a healthy social relationship through varied services to facilitate the optimum development of their
            potentials.
          </p>
        </div>

        {/* Goals Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <h3 className="text-3xl font-bold text-[#3eb489] mb-6 text-center">OSSA GOALS</h3>
          
          <div className="mb-6">
            <h4 className="text-xl font-bold text-[#2d8b6d] mb-3">Developmental Goal</h4>
            <p className="text-lg text-gray-700">
              The overall development goal of Office of Student Services and Affairs of Central Philippines State University is to
              develop disciplined, responsible and highly trained students.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-[#2d8b6d] mb-3">Enabling Goals</h4>
            <p className="text-lg text-gray-700 mb-4">
              In pursuit of the development goals, the Office of Student Services and Affairs of Central Philippines State
              University aims to:
            </p>
            <ul className="text-gray-700 space-y-4 text-lg">
              {[
                "enhance commitment and professional capability of student affairs practitioners;",
                "provide an approach/system of efficient delivery of student services and programs;",
                "create an atmosphere of democratic social interaction in the campus among students, faculty and other personnel of the state college; and",
                "Administration, scoring and release of results of CPSU College Admission Test (CCAT)."
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#3eb489] mr-3 mt-1 flex-shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Objectives Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 border border-[#3eb489]/20">
          <h3 className="text-3xl font-bold text-[#3eb489] mb-6 text-center">OSSA OBJECTIVES</h3>
          
          {/* Amendment Notice */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
            <p className="text-sm text-gray-700 italic">
              (Amendments approved by the CPSU Board of Regents' 96th Regular Meeting
              held on October 23, 2019 at Marriot Hotel, Iloilo City per Resolution No. 46, s. 2019)
            </p>
          </div>
          
          <p className="text-lg text-gray-700 mb-6">
            The Office of Student Services and Affairs of Central Philippines State University wishes to attain the following
            objectives:
          </p>
          
          <ul className="text-gray-700 space-y-4 text-lg">
            {[
              "Ensure the well-being of students;",
              "Explore, enhance and develop students' full potential for personal development, leadership and social responsibility; and",
              "Respond pro-actively to the diverse and multi-dimensional concerns of students."
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1 flex-shrink-0">{index + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
});

export default TheOfficeofstudentServiceandAffairs;
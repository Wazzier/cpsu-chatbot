import React from 'react';

const Retention = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">RETENTION</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Approved by the CPSU Board of Trustees' 11th Regular Meeting dated March 17, 2003 per Resolution No.
            108, s. 2003; Amendments approved by the CPSU Board of Regents' 98th Regular Meeting via Zoom at
            CPSU, Kabankalan City, Negros Occidental dated May 22, 2020 per Resolution No. 23, s. 2020)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
          <p>
            No students should be allowed to take higher level of courses without taking the pre-requisites; no student is
            allowed to enroll in any major field if he/she fails in the course(s) related to the major field of specialization he/she
            wants to enroll.
          </p>
          <p>
            Any student who has received two (2) failing grades at the end of semester will be given warning and shall be
            placed on probation.
          </p>
          <p>
            Probation status of a student may be lifted upon passing all the courses carried during the term he/she is on
            probation; he/she is allowed to carry 18 units load only while on probation.
          </p>
          <p>
            Any student who fails in three (3) courses with 3 units each in a semester shall be dismissed or not allowed to
            enroll in the state university and other satellite campuses of CPSU. He/she can be back to school only after one (1)
            year upon the recommendation of the Vice President for Academic Affairs and approved by the President. An approved
            clearance is required for this purpose.
          </p>
          <p>
            A student enrolled in a 2-year curricular program must have graduated first before he/she can enroll in a 4-year
            curricular program or shift to another curricular program.
          </p>
          <p>
            In no case shall a student be enrolled in any major field if he/she failed in courses related to his/her
            specialization.
          </p>
          <p>
            Students with 18% absences shall be given warning by his/her adviser if he/she incurs 20% of absences of the
            total number of hours required of the course and he/she shall be automatically dropped from the course and given a
            grade of 5.0 if he/she has already taken the midterm examination.
          </p>
        </div>
      </div>
    </section>
  );
});

export default Retention;
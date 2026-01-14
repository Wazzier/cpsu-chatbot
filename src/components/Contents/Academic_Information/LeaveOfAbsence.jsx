import React from 'react';

const LeaveOfAbsence = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">LEAVE OF ABSENCE</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            (Approved by the CPSU Board of Regents' 75th Regular Meeting dated July 9, 2015 per Resolution No. 28, s. 2015)
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            A leave of absence is granted to a student who must interrupt her/his studies for a compelling reason - for example, a complicated pregnancy (for female student), a sustained medical or psychological condition, or a personal matter requiring absence from school, contingent upon the submission of documentation from a health care professional.
          </p>
          <p>
            The student must provide documentation from a health care professional confirming that she/he is unable to engage in her/his study; such documentation may include a statement as to when the student may be expected to resume studies.
          </p>
          <p>
            A student who intends to take a leave of absence must submit a letter-request to be approved by the President.
          </p>
          <p>
            If a student has been approved of her/his application for leave of absence, she/he is exempted from the continuous registration with an assumption that she/he is registered and will be expected to fulfill her/his academic and/or financial responsibilities, including completing course work.
          </p>
          <p>
            The leave of absence is granted for one or two semesters depending on the student's personal circumstances.
          </p>
          <p>
            A student may also apply for a third or fourth semester of leave but may not exceed two years (four semesters).
          </p>
          <p>
            The student is responsible for understanding the implications of a Leave of Absence; while on leave the student may not use university facilities such as libraries, dormitory, health services, the student center, nor receive financial aid.
          </p>
          <p>
            Leave of absence is noted in the student's permanent educational records maintained at the Office of the University Registrar but it must not be entered on the student's transcript of records.
          </p>
          <p>
            In order to return to school after a leave of absence, the student must submit a request notifying the Office of Student Services and Affairs, the College Dean, and the Vice-President for Academic Affairs that she/he wishes to return.
          </p>
          <p>
            With the request, the student must submit a medical certification from the health care professional who treated the student, confirming that the student is capable of returning to school.
          </p>
          <p>
            Student returning from a leave must meet with the medical health providers of the state university for interview, counseling and assessment.
          </p>
          <p>
            The university will maintain the confidentiality of all information regarding Leave of Absence of the student.
          </p>
        </div>
      </div>
    </section>
  );
});

export default LeaveOfAbsence;
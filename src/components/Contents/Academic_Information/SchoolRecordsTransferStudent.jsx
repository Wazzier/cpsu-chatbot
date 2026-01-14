import React from 'react';

const SchoolRecordsTransferStudent = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">SCHOOL RECORDS AND TRANSFER OF STUDENT</h2>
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

        <div className="space-y-6">
          {/* Contents Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Contents</h3>
            <p className="text-gray-700 text-lg">
              The school record of every student shall contain the final rating in each subject with the corresponding credits, or the action thereon.
            </p>
          </div>

          {/* Transfer of Students and Transfer Credential Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Transfer of Students and Transfer Credential</h3>
            <div className="text-gray-700 text-lg space-y-3">
              <p>A student enrolled in the state university shall be entitled to transfer to another institution, provided, that she/he has no unsettled financial obligations to the university, or is not under disciplinary sanction imposed by the university.</p>
              <p>The university shall provide any eligible student who applies for transfer with transfer credentials appropriate for admission in another institution, subject to the latter's policies and regulations on the admission of transfer students. A transfer credential must be signed by the Registrar and issued not later than two (2) weeks after filing of the application for transfer.</p>
            </div>
          </div>

          {/* Request and Transfer of School Records Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Request and Transfer of School Records</h3>
            <div className="text-gray-700 text-lg space-y-3">
              <p>In case of a transfer of a student from another institution, transfer credentials shall be requested in writing, a return slip is always available together with her/his Certificate of Honorable Dismissal, must be sent to the previous institution.</p>
              <p>The school records should not be given to the student unless authorized in writing by the admitting institution requesting for the records.</p>
            </div>
          </div>

          {/* Withholding of Credentials Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Withholding of Credentials</h3>
            <p className="text-gray-700 text-lg">
              The University, at its own discretion may withhold the release of the transfer credentials of a student who has outstanding property and/or financial obligations, or is under disciplinary sanction. The transfer credentials shall be released upon settlement of the financial obligations or after the disciplinary measure is served or suspension lifted.
            </p>
          </div>

          {/* Request for Transcript of Records Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Request for Transcript of Records</h3>
            <p className="text-gray-700 text-lg">
              Upon submission of an approved clearance, payment of processing fee and other requirements, a student may apply for the release of her/his official transcript of record and diploma if graduated and it shall be released thirty (30) days from the receipt of the request.
            </p>
          </div>

          {/* Denial of Examinations, Withholding of Grades, and Refusal to Re-Enrol Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Denial of Examinations, Withholding of Grades, and Refusal to Re-Enrol</h3>
            <p className="text-gray-700 text-lg">
              The state university cannot deny any examination to a student who has outstanding financial or property obligations, including unpaid tuition and other school fees corresponding to the school term. However, the state university may withhold the final grades or may refuse re-enrollment of such student. Provided; that in case of withholding of final grades, the final grades are duly recorded and submitted to the Registrar together with the final grades of the rest of the students in the prescribed forms.
            </p>
          </div>

          {/* Refund of Fees Section */}
          <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
            <h3 className="text-xl font-bold text-[#3eb489] mb-4">Refund of Fees</h3>
            <p className="text-gray-700 text-lg mb-4">
              Payment of school fees upon enrolment is non-refundable except the tuition fee in accordance with the following:
            </p>
            <ul className="text-gray-700 space-y-2 text-lg ml-6">
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">1.</span>
                <span>One (1) week after the first day of class (5 working days) - 75%</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">2.</span>
                <span>Two (2) weeks after the first day of class (10 working days) - 50%</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#3eb489] mr-3 mt-1">3.</span>
                <span>On the third week and thereafter - no refund</span>
              </li>
            </ul>
            <p className="text-gray-700 text-lg mt-4">
              The student may be charged for all school fees in full, if she/he withdraws anytime after the second week of classes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

export default SchoolRecordsTransferStudent;
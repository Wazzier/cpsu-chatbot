import React from 'react';

// This component renders the "COLLEGE OF ARTS AND SCIENCES" section content, made responsive.
const ReseachonstudentAffairsandServices = React.forwardRef((props, ref) => {
  return (
     // Adjusted padding for smaller screens
    <div className="mt-16 w-full max-w-7xl mx-auto p-4 md:p-6 bg-white rounded-lg shadow-md" ref={ref}>
      {/* Adjusted font size for smaller screens */}
      <h2 className="text-2xl md:text-3xl font-bold text-[#3eb489] text-center">
        COLLEGE OF ARTS AND SCIENCES
      </h2>
       {/* Adjusted font size for smaller screens */}
      <p className="mt-4 text-gray-700 text-base md:text-lg">
        As reflected in R.A. 10228, the CPSU Charter, the Academic Council shall have the power to prescribe curricular offerings, subject to the approval of the Board. It shall fix the requirements for admission to the state university, as well as for graduation and the conferring of degrees subject to review and/or approval by the Board through the President of the state university. It shall have disciplinary power over the students and shall formulate academic policies and rules and regulations on discipline. Such policies, rules and regulations shall be approved by the Board.
      </p>
       {/* Add specific content for this college's programs, etc. here */}
    </div>
  );
});

export default ReseachonstudentAffairsandServices;
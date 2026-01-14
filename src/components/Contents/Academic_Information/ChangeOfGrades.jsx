import React from 'react';

const ChangeOfGrades = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CHANGE OF GRADES</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            Students who have received a passing grade in a given course are not allowed to take another examination for the purpose of improving his/her grade.
          </p>
          <p>
            No faculty member shall change any grade after the report of records/grading sheets have been submitted to the Office of the Registrar. In an exceptional case, such as an error has been committed by the faculty, the faculty concerned must officially request, justify and only after proper notation by the President that the correction has been made.
          </p>
        </div>
      </div>
    </section>
  );
});

export default ChangeOfGrades;
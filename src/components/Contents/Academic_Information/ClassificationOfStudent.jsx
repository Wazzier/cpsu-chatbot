import React from 'react';

const ClassificationOfStudent = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CLASSIFICATION OF STUDENTS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      <div className="p-8 md:p-12">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
          <p className="text-sm text-gray-700 italic">
            Undergraduate students are classified into regular and irregular.
          </p>
        </div>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
          <p>
            <strong>Regular students</strong> follow organized programs of study and comply with requirements that lead to the bachelor's degree or undergraduate diploma/certificate. They carry the full semestral load called by their respective curricula and for registration and classification purposes are divided generally into freshmen, sophomores, juniors and seniors.
          </p>
          <p>
            <strong>Irregular students</strong> are those students who do not carry the regular semestral load for the semester.
          </p>
        </div>
      </div>
    </section>
  );
});

export default ClassificationOfStudent;
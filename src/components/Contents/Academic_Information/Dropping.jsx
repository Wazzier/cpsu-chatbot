import React from 'react';

const Dropping = React.forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">DROPPING</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
          <p>
            Students with the consent of their instructors and the director may change or drop the course by filling out the prescribed CPSU form before 50% of the number of hours prescribed for the semester has lapsed. If a course is dropped after the mid-term examination, all grades in all subjects for that course automatically become failing grade or 5.0.
          </p>
          <p>
            A student with three (3) grades of five (5.0) is culled and the student is advised to transfer to another school. A student could possibly return after one (1) year.
          </p>
          <p>
            A student is dropped from the class if that student incurred an accumulated absence equivalent to 60% of the required attendance in that semester or summer classes.
          </p>
        </div>
      </div>
    </section>
  );
});

export default Dropping;
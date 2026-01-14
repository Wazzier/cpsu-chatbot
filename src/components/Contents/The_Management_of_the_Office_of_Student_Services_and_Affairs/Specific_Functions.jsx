import React from 'react';

const SpecificFunctions = React.forwardRef((props, ref) => {
  const specificFunctions = [
    {
      id: 1,
      description: "Prepares and implements plans and programs of the Office of Student Services and Affairs"
    },
    {
      id: 2,
      description: "Coordinates with administration, faculty and students with regards to student activities"
    },
    {
      id: 3,
      description: "Coordinates the preparation of plans of the units, programs and services under her/his office"
    },
    {
      id: 4,
      description: "Conducts mid-year and end of the year workshops for the various units of OSSA"
    },
    {
      id: 5,
      description: "Coordinates with the unit heads under her/his supervision in the preparation of the annual budget"
    },
    {
      id: 6,
      description: "Evaluates the different student development programs and projects"
    },
    {
      id: 7,
      description: "Facilitates the committee that reviews criteria on the following:",
      subItems: [
        "Student Discipline",
        "Recognition of Student Organizations", 
        "Student Awards",
        "Scholarship Grants",
        "Attendance of Students to trainings, seminars, etc."
      ]
    },
    {
      id: 8,
      description: "Recommends the use of university facilities for students' co-curricular and extra-curricular activities"
    },
    {
      id: 9,
      description: "Benchmarks with other CPSU extension campuses as regards student welfare, development programs, services and activities"
    }
  ];

  return (
    <section ref={ref} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">SPECIFIC FUNCTIONS OF THE DEAN FOR STUDENT SERVICES AND AFFAIRS</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
          <p className="text-xl leading-relaxed">
            The Dean for Student Services and Affairs performs specific operational functions to ensure effective 
            delivery of student services and programs across the university system.
          </p>
        </div>

        {/* Functions List */}
        <div className="space-y-6">
          {specificFunctions.map((func) => (
            <div key={func.id} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
              <div className="flex items-start space-x-4">
                <div className="bg-[#3eb489] text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold text-sm mt-1">
                  {func.id}
                </div>
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {func.description}
                  </p>
                  
                  {/* Sub-items for function 7 */}
                  {func.subItems && (
                    <div className="mt-4 ml-4 space-y-2">
                      {func.subItems.map((subItem, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-[#3eb489] rounded-full flex-shrink-0"></div>
                          <span className="text-gray-600">{subItem}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Key Areas */}
     
      </div>
    </section>
  );
});

export default SpecificFunctions;
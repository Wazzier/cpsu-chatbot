import React from 'react';

const AdministratorsSection = React.forwardRef((props, ref) => {
  const administrators = [
    { year: "1947 - 1952", name: "JOSE F. CRISANTO, JR.", position: "NONAS Vocational Schools Superintendent" },
    { year: "1953 – 1955", name: "DR. MARIANO M. AGUAS ", position: "NONAS Vocational Schools Superintendent" },
    { year: "1955 - 1961", name: "PEDRO PAMPLONA", position: "NONAS Vocational Schools Superintendent" },
    { year: "1961 - 1969", name: "JOSE F. LUNA", position: "NONAS Vocational Schools Superintendent" },
    { year: "1962 - 1964", name: "FRANCISCO S. ZAMORA", position: "NONAS Officer-In-Charge " },
    { year: "1964 - 1975", name: "MARIANO S. MACASAET", position: "NONAS Vocational Schools Superintendent" },
    { year: "1975 - 1976", name: "JUSTO M. BENSAN", position: "NONAS Vocational Schools Superintendent" },
    { year: "1976 - 1978", name: "CONCORDIO C. MANDAC", position: "NONAS Vocational Schools Superintendent" },
    { year: "1978 - 1981", name: "MARCELINO A. DECHAVEZ", position: "NOAC Vocational Schools Superintendent" },
    { year: "1981 - 1986", name: "ARTURO L. LANDIZA", position: "NOAC Officer-In-Charge" },
    { year: "1986 - 1987", name: "JOVITO T. MONTAÑO", position: "NOAC Officer-In-Charge" },
    { year: "1988 - 2001", name: "MARCELINO A. DECHAVEZ, EdD", position: "NOAC Vocational Schools Superintendent" },
    { year: "2001 July 3-2002 April 9", name: "MARCELINO A. DECHAVEZ, EdD", position: "Acting NSCA President" },
    { year: "2002 April 10-2003 December 22", name: "MARCELINO A. DECHAVEZ, EdD", position: "Full-Pledged NSCA President" },
    { year: "23 December 23-2003 February 22", name: "JOEL A. PEREZ, PhD", position: "OIC NSCA President" },
    { year: "2003 February 23-2006 April 9", name: "MARCELINO A. DECHAVEZ, EdD", position: "Full-Pledged NSCA President" },
    { year: "2006 August 10-2007 January 1", name: "ISABELA MAHLER, PhD DPA", position: "NSCA Officer-In-Charge" },
    { year: "2007 January 2-2017 November 10", name: "FREDDIE C. MANINGO, PhD ", position: "NSCA President" },
    { year: "2017 November 11-2018 August 14", name: "HENRY C. BOLINAS, PhD", position: "OIC CPSU President" },
    { year: "2018 – present", name: "ALADINO C. MORACA, PhD", position: "CPSU Presiden" }
  ];

  return (
    <section 
      ref={ref} 
      className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
    >
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">THE SCHOOL ADMINISTRATORS: THEN AND NOW</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="text-center mb-8">
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A historical timeline of the dedicated administrators who have shaped CPSU's legacy 
            from its foundation to the present day.
          </p>
        </div>

        {/* Timeline Table */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-6 border border-[#3eb489]/20">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b-2 border-[#3eb489]">
                  <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">No.</th>
                  <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">Year</th>
                  <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">Name</th>
                  <th className="text-left py-4 px-6 font-bold text-[#3eb489] text-lg">Position</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {administrators.map((admin, index) => (
                  <tr key={index} className="hover:bg-white/50 transition-colors duration-200 group">
                    <td className="py-4 px-6 text-center">
                      <span className="w-8 h-8 bg-[#3eb489] text-white rounded-full flex items-center justify-center mx-auto">
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-700 whitespace-nowrap">
                      {admin.year}
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-800">
                      {admin.name}
                    </td>
                    <td className="py-4 px-6 text-gray-600">
                      {admin.position}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
});

export default AdministratorsSection;
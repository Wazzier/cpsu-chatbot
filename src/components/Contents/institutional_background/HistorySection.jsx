import React from 'react';

const HistorySection = React.forwardRef((props, ref) => {
  return (
    <section 
      ref={ref} 
      className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
    >
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">HISTORY OF CPSU</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        {/* Introduction */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <p className="text-xl md:text-2xl leading-relaxed mb-8 font-light">
            Sprawling in a 4,653.7-hectare land reservation, 19 kilometers from Kabankalan City, 
            Negros Occidental and 17-kilometers from the town of Mabinay, Negros Oriental, the 
            Central Philippines State University (CPSU) is dubbed as the first Agricultural 
            Institution in the country established by a Filipino Superintendent in the name of 
            Professor Jose F. Crisanto immediately after World War II.
          </p>

          <p className="mb-8">
            The colorful history of CPSU started when House Bill No. 396 was introduced by 
            Hon. Congressman Carlos Hilado, and co-authored by Congressman Limsiaco, Medina, 
            Formilleza, Nietes and Arnaldo for the purpose of establishing one agricultural 
            school in Negros Occidental of the Central Luzon Agricultural School type.
            One of the
            immediate missions of the school was to hasten economic development of the country
            which was in the process of reconstruction by training the youth in scientific agriculture.
            House Bill No. 396 had ripened into Republic Act No. 43 that officially created the
            NEGROS OCCIDENTAL NATIONAL AGRICULTURAL SCHOOL (NONAS) on October 2,
            1946. It became operational on August 1 of the following year.
          </p>
        </div>

        {/* Carlos Hilado Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 mb-8 border border-[#3eb489]/20">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/4">
              <div className="relative group">
                <img
                  src="/img/image1.png"
                  alt="Hon. Carlos A. Hilado"
                  className="w-full h-auto rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#3eb489] rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
            </div>
            

            <div className="lg:w-3/4">
              <h3 className="text-2xl md:text-3xl font-bold text-[#3eb489] mb-4">
                HON. CARLOS A. HILADO
              </h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  <strong>1946-1957</strong>
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  Congressman, 2nd District, Negros Occidental
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  Primary Author of R.A. 43 which created NONAS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Historical Context */}
        <div className="prose prose-lg max-w-none text-gray-700 mb-8">
          <p className="mb-6">
            Had an Act No. 74 of the US Phil. Commission of 1901 been implemented as planned 
            and approved, NONAS should have been the first agricultural school established in 
            the country. Act No. 74 authorized the opening of the
            first three schools in the Philippines during the American regime namely: Philippine Normal School of Arts and Trades
            in Luzon and an agricultural School in Negros Island. The first two schools are the Philippine Normal University and
            the Technological University of the Philippines respectively, while the agricultural school supposed to have been
            established in the island of Negros was not realized due to unknown reasons.
          </p>

          <p className="mb-6">
            The school was converted to NEGROS OCCIDENTAL AGRICULTURAL COLLEGE (NOAC) by 
            virtue of Presidential Authority on September 6, 1977. NONAS has served the 
            pioneering students of 31 years from 1946 to 1977 while NOAC steadfastly turned 
            out both college and high school graduates for 24 years prior to its conversion 
            to NSCA.
          </p>
        </div>

        {/* Genaro Alvarez Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 mb-8 border border-[#3eb489]/20">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/4">
              <div className="relative group">
                <img
                  src="/img/image2.png"
                  alt="Hon. Genaro 'Lim-ao' M. Alvarez, Jr"
                  className="w-full h-auto rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#3eb489] rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
            </div>

            <div className="lg:w-3/4">
              <h3 className="text-2xl md:text-3xl font-bold text-[#3eb489] mb-4">
                HON. GENARO "LIM-AO" M. ALVAREZ, JR
              </h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  Congressman, 6th District, Negros Occidental
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  Primary Author of R.A. 9141 which created NSCA
                </p>
              </div>
            </div>
          </div>
        </div>
 <div className="prose prose-lg max-w-none text-gray-700 mb-8">
          <p className="mb-6">
            NOAC then was converted into a state college known as the NEGROS STATE COLLEGE OF AGRICULTURE
(NSCA) by virtue of R.A. 9141 dated July 3, 2001. Hon. Congressman Genaro “Lim-ao” Alvarez, Jr. of the 6th
 District
of Negros Occidental sponsored House Bill. 9873 which was co-authored by Hon. Congressman Carlos Roberto
Santiago O. Cojuangco, Montemayor, Montilla, Teodoro and Villar and the Congresswoman Marcos and Villanueva in
the House of Representatives. In the Senate Hon. Senator Juan Ponce Enrile was the first to file Senate Bill No. 1920
which was followed by Hon. Senator Loren Legarda who also filed Senate Bill No. 1927 all taking into consideration
House Bill No. 9873.
          </p>

          <p className="mb-6">
           Finally, Hon. Senators Tessie Aquino-Oreta and John H. Osmeña filed Senate
Bill No. 2263 in substitution of the Senate Bills earlier introduced by Senator
Juan Ponce Enrile and Senator Loren Legarda. The co-sponsors of Senate Bill
No. 2263 were Honorable Senators Rodolfo Biason, Juan Flavier, Robert
Jaworski, Ramon Magsaysay, Jr., BlasOple, Aquilino Pimentel, Jr., Ramon
Revilla, Raul Roco, Vicente Sotto III, and Francisco Tatad. Its conversion
mandated to maintain, strengthen and expand the originally lifted expertise
of NOAC by creating extension campuses. 
          </p>
        </div>
        {/* Mercedes Alvarez Section */}
        <div className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] rounded-2xl p-8 mb-8 border border-[#3eb489]/20">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/3">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative group">
                  <img
                    src="/img/image3.png"
                    alt="Hon. Mercedes K. Alvarez"
                    className="w-full h-auto rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#3eb489] rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>
                <div className="relative group">
                  <img
                    src="/img/image4.png"
                    alt="Hon. Mercedes K. Alvarez"
                    className="w-full h-auto rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#3eb489] rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <h3 className="text-2xl md:text-3xl font-bold text-[#3eb489] mb-4">
                HON. MERCEDES K. ALVAREZ
              </h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  Congresswoman, 6th District Negros Occidental
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-[#3eb489] rounded-full mr-3"></span>
                  Primary Author of R.A. 10228 which created CPSU
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Final Section */}
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="mb-6">
            Not so long after its conversion into a state college, through the insistent and 
            excellent leadership of Hon. Atty. Mercedes 'Cheding' K. Alvarez, Congresswoman 
            of the 6th District, Negros Occidental, NSCA was then converted into a State 
            University known as CENTRAL PHILIPPINES STATE UNIVERSITY (CPSU). Hon. Alvarez sponsored House Bill No. 1814 together cosponsors, Hon. Ignacio T. Arroyo, Congressman, 5th District, Negros Occidental and
Hon. Alfredo B. Benitez, Congressman, 3rd District, Negros Occidental
          </p>

          <p className="mb-6">
            In the Senate, Senator Ramon 'Bong' Revilla, Jr. sponsored Senate Bill No. 2874 
            that finally ripened into a law, R.A. 10228 dated October 19, 2012 paving the way 
            to the conversion of NSCA into CPSU.
          </p>

          <p className="mb-6">
            CPSU's expansion is evident all throughout the island as its campuses are 
            strategically located in the City of Sipalay, Municipalities of Hinoba-an, 
            Cauayan, Ilog and Candoni in the South, Municipalities of Hinigaran and Moises 
            Padilla in the Central Negros, and in the City of Victorias and City of San 
            Carlos in the North.
          </p>

          <p className="mb-6">
            Today, CPSU main campus is traversed by an all-weather national highway and 
            accessible to regular buses and jeepneys plying Bacolod via Kabankalan City in 
            the Occidental side and Dumaguete City via the Municipality of Mabinay in the 
            Oriental side.  It can also be reached from various points in Negros either by air through Silay City and
Dumaguete City airports or by sea through regular fast crafts and ships at any point in the Visayas. CPSU has been
attracting students not only from the different towns in Negros but also from the neighboring island provinces in the
Western Visayas Region. Its agricultural programs and projects, competent faculty and staff, pleasant and conducive
environment to learning, have constantly drawn clients who wish to acquire appropriate technology and skills for
productive, decent and gainful living.
          </p>

          {/* Mission Statement */}
          <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] rounded-2xl p-8 text-white text-center mt-8">
            <blockquote className="text-2xl md:text-3xl font-bold italic">
              "TODAY IS BETTER THAN YESTERDAY AND TOMORROW WILL BE BETTER THAN TODAY."
            </blockquote>
            <p className="mt-4 text-lg opacity-90">- CPSU Academic Culture</p>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HistorySection;
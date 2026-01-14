import React from 'react';

const LocationsSection = React.forwardRef((props, ref) => {
  return (
    <section 
      ref={ref} 
      className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
    >
      {/* Section Header */}
      <div className="bg-gradient-to-r from-[#3eb489] to-[#2d8b6d] p-8 text-white">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">STRATEGIC LOCATIONS OF CPSU CAMPUSES</h2>
          <div className="w-24 h-1 bg-white/80 rounded-full mx-auto"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 md:p-12">
        <div className="text-center mb-8">
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the strategic placement of CPSU campuses across Negros Occidental, 
            providing accessible education throughout the region.
          </p>
        </div>

        {/* Map Image */}
        <div className="relative group">
          <img
            src="/img/image5.png"
            alt="Strategic Locations of CPSU Campuses"
            className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-[#3eb489] rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
        </div>

        {/* Campus Locations List */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Main Campus - Kabankalan City",
            "Sipalay City Campus",
            "Hinoba-an Campus", 
            "Cauayan Campus",
            "Ilog Campus",
            "Candoni Campus",
            "Hinigaran Campus",
            "Moises Padilla Campus",
            "Victorias City Campus",
            "San Carlos City Campus"
          ].map((campus, index) => (
            <div key={index} className="bg-gradient-to-br from-[#f0f9f5] to-[#e6f7ef] p-4 rounded-xl border border-[#3eb489]/20">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-[#3eb489] rounded-full"></div>
                <span className="font-medium text-gray-700">{campus}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default LocationsSection;
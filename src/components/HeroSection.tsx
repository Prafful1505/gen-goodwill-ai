import React from 'react';

const HeroSection: React.FC = () => {
  const [creatorCount] = React.useState(3654);

  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Tagline */}
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Empower creators to share inspiring goodwill stories about the brands they cherish.
        </p>

        {/* Filter Section */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">Creators of</span>
            <select className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>Select Passion</option>
              <option>Fashion</option>
              <option>Lifestyle</option>
              <option>Beauty</option>
              <option>Fitness</option>
              <option>Food</option>
              <option>Travel</option>
              <option>Tech</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">From</span>
            <select className="border border-gray-300 rounded-lg px-4 py-2 bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option>Select City</option>
              <option>Singapore</option>
              <option>Malaysia</option>
              <option>Indonesia</option>
              <option>Japan</option>
              <option>Taiwan</option>
            </select>
          </div>

          <button className="text-blue-600 hover:text-blue-700 font-medium">
            More Options
          </button>
        </div>

        {/* Main Question */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Who will share your{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            goodwill story
          </span>{' '}
          today?{' '}
          <span className="text-blue-600">({creatorCount.toLocaleString()})</span>
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;
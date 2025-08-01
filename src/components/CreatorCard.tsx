import React from 'react';
import { Star, Heart } from 'lucide-react';
import { Creator } from '../types/creator';

interface CreatorCardProps {
  creator: Creator;
  onAuthRequired: () => void;
  index: number;
}

const CreatorCard: React.FC<CreatorCardProps> = ({ creator, onAuthRequired, index }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      FASHION: 'bg-blue-100 text-blue-700',
      LIFESTYLE: 'bg-blue-100 text-blue-700',
      BEAUTY: 'bg-blue-100 text-blue-700',
      FITNESS: 'bg-blue-100 text-blue-700',
      FOOD: 'bg-blue-100 text-blue-700',
      TRAVEL: 'bg-blue-100 text-blue-700',
      TECH: 'bg-blue-100 text-blue-700',
      MOM: 'bg-blue-100 text-blue-700',
      MOTHERHOOD: 'bg-blue-100 text-blue-700',
      MUM: 'bg-blue-100 text-blue-700',
      PARENTING: 'bg-blue-100 text-blue-700',
      SPORTS: 'bg-blue-100 text-blue-700',
      HOME: 'bg-blue-100 text-blue-700',
      MINIMALISM: 'bg-blue-100 text-blue-700',
      FAMILY: 'bg-blue-100 text-blue-700',
      MAKEUP: 'bg-blue-100 text-blue-700',
      BAKE: 'bg-blue-100 text-blue-700',
      COFFEE: 'bg-blue-100 text-blue-700',
    };
    return colors[category] || 'bg-blue-100 text-blue-700';
  };

  const formatFollowers = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 overflow-hidden transition-all duration-300 ${
        isHovered
          ? 'shadow-2xl transform -translate-y-2 animate-bounceOnce'
          : 'shadow-md'
      } flex flex-col h-full min-h-[400px]`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        animationDelay: `${index * 100}ms`,
        animation: 'fadeInUp 0.6s ease-out forwards',
      }}
    >
      {/* Header Section */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src={creator.profileImage}
            alt={creator.username}
            className="w-10 h-10 rounded-full object-cover border-2 border-blue-200"
          />
          <div>
            <h3 className="font-bold text-blue-900 text-sm">{creator.username}</h3>
            <p className="text-xs text-gray-500">{creator.timestamp}</p>
          </div>
        </div>
        <div className="flex space-x-1">
          {creator.categories.slice(0, 2).map((category) => (
            <span
              key={category}
              className={`px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(category)}`}
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content with Image Placeholder */}
      <div className="relative flex-grow">
        <div className="w-full h-48 bg-gray-300 flex items-center justify-center">
          {/* Placeholder for image */}
          <span className="text-gray-500">Image Placeholder</span>
        </div>
        <div className="absolute top-2 left-2 text-xs text-gray-500">
          © 26 Jul 25 17:44
        </div>
        <div className="absolute top-2 right-2 flex space-x-2 text-xs text-gray-500">
          <span>{formatFollowers(creator.metrics.followers)}</span>
          <span>{creator.metrics.engagement}</span>
        </div>
        <div className="absolute bottom-2 left-2 flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
          <span>{creator.metrics.performance}</span>
          <Heart className="w-3 h-3 text-blue-600" />
          <span>{creator.metrics.rating}</span>
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-600 text-3xl font-bold opacity-20">
          {creator.categories[0]} {/* Placeholder for overlaid text */}
        </div>
      </div>

      {/* Bio Section */}
      <div className="p-4 flex-grow">
        <p className="text-gray-700 text-sm line-clamp-3">{creator.bio}</p>
      </div>

      {/* Details Button */}
      <div className="p-4">
        <button
          onClick={onAuthRequired}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
        >
          DETAILS
        </button>
      </div>
    </div>
  );
};

// Custom bounce animation (to be added in your CSS or Tailwind config)
const styles = `
  @keyframes bounceOnce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
  .animate-bounceOnce {
    animation: bounceOnce 0.3s ease-out;
  }
`;

export default CreatorCard;
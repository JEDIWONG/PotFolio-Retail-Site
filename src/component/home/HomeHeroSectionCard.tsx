

const HomeHeroSectionCard = ({ title, desc }) => {
    return (
      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
        <h1 className="text-xl md:text-xl font-bold text-white mb-4">
          {title}
        </h1>
  
        {desc && (
          <p className="text-lg text-gray-200">
            {desc}
          </p>
        )}
      </div>
    );
  };
  
  export default HomeHeroSectionCard;
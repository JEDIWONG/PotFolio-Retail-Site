import heroImg from "../../assets/home_hero.jpg";
import { ArrowCircleRightRounded } from "@mui/icons-material";
import HomeHeroSectionCard from "./HomeHeroSectionCard";
import { Link } from "react-router";

const HomeHeroSection = () => {
  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-[60vh] bg-cover bg-center mx-1 rounded-b-4xl"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="absolute inset-0 bg-black/60 rounded-b-4xl"/>

      <div className="relative flex flex-col z-10 text-left mx-20 mt-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Pot Folio</h1>
        <div className="flex flex-col z-10 text-center px-20 max-w-4xl">
            <h1 className="text-[100px] font-bold text-white mb-4">
                Plants
            </h1>
            <p className="text-lg text-gray-200">
                Here in Pot Folio, We Are Offering Wide Range of Houseplant
                Which Can Ship Directly to You Across Malaysia!
            </p>
        </div>
      </div>

        <div className="flex items-center justify-center space-between gap-20 mt-10">
            
            <div className="flex gap-3">
                <HomeHeroSectionCard 
                    title={"Over 50+ Plants"}
                    desc = {"We offer wide range of plant species"}
                />

                <HomeHeroSectionCard 
                    title={"More than just houseplants"}
                    desc = {"Pot, Soil and Fertilizers Included"}
                />

            </div>

            <Link
              to={"shop"}
              className="!rounded-full !bg-white !text-black !font-bold !px-6 !py-3 z-50"
            >
              Shop for Plants <ArrowCircleRightRounded className="ml-3"/>
            </Link>

        </div>

    </section>
  );
};

export default HomeHeroSection;   
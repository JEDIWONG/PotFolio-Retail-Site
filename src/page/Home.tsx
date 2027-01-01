import HomeCollection from "../component/home/HomeCollection";
import HomeFaqSection from "../component/home/HomeFaqSection";
import HomeHeroSection from "../component/home/HomeHeroSection";
import HomeNewProductSection from "../component/home/HomeNewProductSection";
import HomeProductCategorySection from "../component/home/HomeProductCategorySection";
import HomePromotionalSection from "../component/home/HomePromotionalSection";

function Home() {

  return (
    <>
        <HomeHeroSection/>
        <HomePromotionalSection/>
        <HomeProductCategorySection/>
        <HomeNewProductSection/>
        <HomeCollection/>
        {/* <HomeVideoPromoSection/> */}
        <HomeFaqSection/>
    </>
  );
}
export default Home;   
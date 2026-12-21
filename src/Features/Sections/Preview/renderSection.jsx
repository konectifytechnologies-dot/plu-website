import Slider from "./Components/Slider";
import DynamicBanner from "./Variants/Pagebanner/Bannervariants";
import DynamicIntro from "./Variants/Intro/Introvariants";
import Stats from "./Components/Stats";
import Featuredproducts from "./Components/Featuredproducts";
import Cardlist from "./Components/cardlist";
import AllProjects from "./Components/allprojects";
import People from "./Components/people";
import DynamicFooter from "./Variants/Footer/DynamicFooter";
import VideoSection from "./Components/VideoSection";
import Gallery from "./Components/gallery";
import SingleImage from "./Components/SingleImage";
import DynamicCTA from "./Variants/CTA/CTAvariants";
import Servicelist from "./Components/ServicesList";
import Resource from "./Components/resources";
import DynamicPDfProfile from "./Variants/PDFProfile/PDFprofile";
import SplashScreenBanner from "./Components/splashscreenbanner";
import DisplayProducts from "./Components/DisplayProducts";
import IconCardList from "./Components/iconcards";
import ContactUs from "./Components/contactus";
import DynamicAbout from "./Variants/About/AboutVariants";
import DynamicNavbar from "./Components/DynamicNavbar";
import Logoslider from "./Components/logoslider";
import ProductCard from "./Components/ProductCard";
import Packages from "./Components/packages";
import Videolist from "./Components/videolist";
import Faqs from "./Components/faqs";
import Featuredcategories from "./Components/Featuredcategories";
import FeaturedPackages from "./Components/FeaturedPackages";
import ImageCardList from "./Components/ImageCardList";
import DynamicVideoBanner from "./Components/VideoComponent";
import Testimonials from "./Components/testimonials";
import PropertySlider from "./Components/PropertySlider";
import LocationCards from "./Components/LocationCards";
import FeaturedProperties from "./Components/FeaturedProperties";
import PropertiesFilter from "./Components/PropertiesFilter";
import SubcategoryListSection from "./Components/subcategorylistsection";
import FeaturedTours from "./Components/featuredtours";
import Featuredprojects from "./Components/featuredprojects";
import MapSection from "./Components/mapsection";
import ImageSlider from "./Components/Imageslider";
import AllBlogPosts from "./Components/AllBlogPosts";


const renderSection = (section) => {

    switch(section.type){
        case 'Slider':
            return <Slider section={section}/>
        case 'PropertySlider':
            return <PropertySlider section={section} />
        case 'introsection':
            return <DynamicIntro section={section} />
        case 'Banner':
            return <DynamicBanner section={section} />
        case 'Stats':
            return <Stats section={section} />
        case 'FeaturedProducts':
            return <Featuredproducts section={section} />
        case 'CardList':
            return <Cardlist section={section} />
        case 'AllProjects':
            return <AllProjects section={section} />
        case 'Team':
            return <People section={section} />
        case 'LogoSlider':
            return <Logoslider section={section} />
        case 'Footer':
            return <DynamicFooter section={section} />
        case 'Gallery':
            return <Gallery section={section} />
        case 'SingleImage':
            return <SingleImage section={section} />
        case 'CTA':
            return <DynamicCTA section={section} />
        case 'AboutSection':
            return <DynamicAbout section={section} />
        case 'ServiceList':
            return <Servicelist section={section} />
        case 'Resources':
            return <Resource section={section} />
        case 'PDFProfile':
            return <DynamicPDfProfile section={section} />
        case 'SplashScreenBanner':
            return <SplashScreenBanner section={section} />
        case 'DisplayProducts':
            return <DisplayProducts section={section} />
        case 'ProductCard':
            return <ProductCard section={section} />
        case 'IconCards':
            return <IconCardList section={section} />
        case 'ContactUs':
            return<ContactUs section={section} />
        case 'Packages':
            return <Packages section={section} />
        case 'VideoList':
            return <Videolist section={section} />
        case 'Gallery':
            return <Gallery section={section} />
        case 'FAQs':
            return <Faqs section={section} />
        case 'FeaturedCategories':
            return <Featuredcategories section={section} />
        case 'FeaturedPackages':
            return <FeaturedPackages section={section} />
        case 'ImgCardList':
            return <ImageCardList section={section} />
        case 'VideoBanner':
            return <DynamicVideoBanner section={section} />
        case 'Testimonials':
            return <Testimonials section={section} />
        case 'LocationCards':
            return <LocationCards section={section} />
        case 'FeaturedProperties':
            return <FeaturedProperties section={section} />
        case 'PropertiesFilter':
            return <PropertiesFilter section={section} />
        case 'SubcategoryList':
            return <SubcategoryListSection section={section} />
        case 'FeaturedTours':
            return <FeaturedTours section={section} />
        case 'FeaturedProjects':
            return <Featuredprojects section={section} />
        case 'Video':
            return <VideoSection section={section} />
        case 'ImageSlider':
            return <ImageSlider section={section} />
        case 'Map':
            return <MapSection section={section} />
        case 'AllBlogposts':
            return <AllBlogPosts section={section} />
        default:
            return <></>
    }
         
}

export default renderSection
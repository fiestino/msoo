import Hero from '../components/home/Hero';
import PromoBanners from '../components/home/PromoBanners';
import Categories from '../components/home/Categories';
import PopularFoods from '../components/home/PopularFoods';
import RestaurantCards from '../components/home/RestaurantCards';
import AllFoods from '../components/home/AllFoods';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <PromoBanners />
      <Categories />
      <PopularFoods />
      <RestaurantCards />
      <AllFoods />
    </div>
  );
}

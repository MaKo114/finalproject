import RestaurantSection from "@/components/ui/restaurants/RestaurantSection";
import ThemedCard from "@/components/ui/ThemedCard";
import ThemedView from "@/components/ui/ThemedView";

const home = () => {
  return (
    <ThemedView safe className="">
      <ThemedCard text="Categories"></ThemedCard>
      <RestaurantSection />
    </ThemedView>
  );
};

export default home;

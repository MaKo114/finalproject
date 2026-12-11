import Navbar from "@/components/ui/Navbar";
import Person from "@/components/ui/Person";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

type Movie = {
  id: string;
  title: string;
  releaseYear: string;
};

const Index = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMoviesFromApiAsync = async () => {
      try {
        const response = await fetch("https://reactnative.dev/movies.json");
        const json = await response.json();
        setMovies(json.movies ?? []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getMoviesFromApiAsync();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 5,
      }}
    >
      <ScrollView contentContainerStyle={{ padding: 12, gap: 8 }}>
        <Navbar />

        {loading ? (
          <Text>Loading movies...</Text>
        ) : (
          movies.map((item) => (
            <Text key={item.id}>
              {item.title} ({item.releaseYear})
            </Text>
          ))
        )}

        <View
          style={{
            width: 80,
            height: 80,
            backgroundColor: "green",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>hello world</Text>
        </View>

        <Person name="toto" age={20} />
        <View style={{ width: 80, height: 80, backgroundColor: "yellow" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "red" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "yellow" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "red" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "yellow" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "red" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "yellow" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "red" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "yellow" }} />
        <View style={{ width: 80, height: 80, backgroundColor: "red" }} />
      </ScrollView>
    </View>
  );
};

export default Index;
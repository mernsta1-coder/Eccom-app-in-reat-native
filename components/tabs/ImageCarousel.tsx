import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewToken,
} from "react-native";
type ViewableItemsType = {
  viewableItems: ViewToken[];
};
const { width } = Dimensions.get("window");

const data = [
  {
    id: "1",
    image: require("@/assets/images/homepage1.jpg"),
    title: "First Image",
    description: "This is first image content",
  },
  {
    id: "2",
    image: require("@/assets/images/homepage1.jpg"),
    title: "Second Image",
    description: "This is third image content",
  },
  {
    id: "3",
    image: require("@/assets/images/homepage1.jpg"),
    title: "Third Image",
    description: "This is third image content",
  },
];

export default function ImageCarousel() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewRef = useRef(({ viewableItems }: ViewableItemsType) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  });

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  return (
    <View>
      <FlatList
        data={data}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        renderItem={({ item }) => (
          <View style={{ width, alignItems: "center" }}>
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />

              <View style={styles.overlay}>
                <Text style={styles.discount}>50-40% OFF</Text>

                <Text style={styles.title}>Now in (product)</Text>
                <Text
                  style={{
                    paddingTop: 1,
                    gap: 10,
                    color: "white",
                    fontSize: 18,
                    fontWeight: 300,
                  }}
                >
                  All colours
                </Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() => router.push("/(tabs)/trendingPage")}
                >
                  <Text style={styles.buttonText}>Shop Now</Text>
                  <MaterialIcons name="arrow-forward" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.dots}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, { opacity: currentIndex === index ? 1 : 0.3 }]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "95%",
    height: 220,
    borderRadius: 15,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    position: "absolute",
    bottom: 40,
    left: 25,
  },

  discount: {
    color: "white",
    fontSize: 25,
    fontWeight: 900,
  },

  title: {
    color: "white",
    fontSize: 16,
    marginTop: 10,
    fontWeight: 300,
  },

  button: {
    flexDirection: "row",
    borderRadius: 10,

    marginTop: 10,
    borderWidth: 1,
    borderColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  textContainer: {
    padding: 16,
    alignItems: "center",
  },
 
  desc: {
    fontSize: 14,
    color: "gray",
    marginTop: 5,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "black",
    marginHorizontal: 4,
  },
});

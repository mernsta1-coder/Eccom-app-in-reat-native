import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
const OnboardingScreen = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [navigatingRouts, setnatigatingRouts] = useState(false);
  const index = 2;
  useEffect(() => {
    if (navigatingRouts) {
      router.replace("/startPages/gettingStarted");
    }
  }, [navigatingRouts]);
  const data = [
    {
      id: 1,
      title: "Choose Products",
      subtitle:
        "Amet minim mollit non deserunt ullamco est\n sit aliqua dolor do amet sint. Velit officia \n consequat duis enim velit mollit.",
      image: require("@/assets/images/fashion.png"),
    },
    {
      id: 2,
      title: "Make Payment",
      subtitle:
        "Amet minim mollit non deserunt ullamco est \n sit aliqua dolor do amet sint. Velit officia \n consequat duis enim velit mollit.",
      image: require("@/assets/images/makePayment.png"),
    },
    {
      id: 3,
      title: "Get Your Order",
      subtitle:
        "AAmet minim mollit non deserunt ullamco est\n sit aliqua dolor do amet sint. Velit officia \n consequat duis enim velit mollit.",
      image: require("@/assets/images/getOrder.png"),
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => {
      if (prev >= data.length - 1) {
        setnatigatingRouts(true);
        return prev;
      }
      return prev + 1;
    });
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 10;
      },

      onPanResponderRelease: (_, gestureState) => {
        const { dx, dy } = gestureState;

        if (Math.abs(dx) > Math.abs(dy)) {
          console.log("prev", dx > 50);
          if (dx > 50) {
            handlePrev();
          } else if (dx < -50) {
            console.log("cureent", index, data.length - 1);

            handleNext();
          }
        }
      },
    }),
  ).current;

  return (
    <View
      style={styles.container}
      {...panResponder.panHandlers}
      collapsable={false}
    >
      <View style={styles.topRow}>
        <Text style={styles.stepText}>
          {currentIndex + 1}/<Text style={{ color: "#777" }}>3</Text>
        </Text>

        <TouchableOpacity
          onPress={() => router.replace("/startPages/gettingStarted")}
        >
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.imageContainer}>
        <Image
          source={data[currentIndex].image}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{data[currentIndex].title}</Text>
          <Text style={styles.desc}>{data[currentIndex].subtitle}</Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <TouchableOpacity onPress={handlePrev} disabled={currentIndex === 0}>
          <Text style={[styles.prev, { opacity: currentIndex === 0 ? 0 : 1 }]}>
            Prev
          </Text>
        </TouchableOpacity>
        <View style={styles.dots}>
          {data.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === currentIndex && styles.activeDot]}
            />
          ))}
        </View>

        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.next}>
            {currentIndex === data.length - 1 ? "Done" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;
const styles = StyleSheet.create({
  prev: {
    color: "#999",
    fontSize: 15,
    fontWeight: "500",
  },
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    paddingHorizontal: 20,
    paddingTop: 50,
    justifyContent: "space-between",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  stepText: {
    fontSize: 14,
    color: "#000",
    fontWeight: "500",
  },

  skip: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },

  imageContainer: {
    marginTop: 20,
    width: "100%",
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 270,
  },

  textContainer: {
    alignItems: "center",
    paddingHorizontal: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#111",
    marginBottom: 10,
  },

  desc: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
    lineHeight: 20,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  dots: {
    flexDirection: "row",
    alignItems: "center",
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#CCC",
    marginHorizontal: 4,
  },

  activeDot: {
    width: 40,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#000",
  },

  next: {
    color: "#FF3B5C",
    fontSize: 15,
    fontWeight: "600",
  },
});

import React from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    View
} from "react-native";

const SkletonTrendingPage = () => {
  const leftColumn = [0, 1, 2, 3, 4, 6, 5, 7, 8, 9];
  const rightColumn = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const renderItem = (item: number, index: number, column: string) => {
    const isBig =
      (column === "left" && index % 2 === 1) ||
      (column === "right" && index % 2 === 0);

    return (
      <View style={[styles.card, { height: isBig ? 260 : 210 }]}>
        <View
          style={[
            styles.skeleton,
            { height: isBig ? 170 : 120, borderRadius: 10 },
          ]}
        />
        <Text style={[styles.titleSkeleton, styles.skeleton]}></Text>
        <Text
          style={[styles.descSkeleton, styles.skeleton]}
          numberOfLines={2}
        ></Text>
        <Text style={[styles.priceSkeleton, styles.skeleton]}></Text>
      </View>
    );
  };
  return (
    <>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          flex: 1,
        }}
      >
        <FlatList
          data={leftColumn}
          renderItem={({ item, index }) => renderItem(item, index, "left")}
          style={styles.newList}
          keyExtractor={(item, index) => index.toString()}
          scrollEnabled={false}
        />
        <FlatList
          data={rightColumn}
          renderItem={({ item, index }) => renderItem(item, index, "right")}
          style={styles.newList}
          keyExtractor={(item, index) => index.toString()}
          scrollEnabled={false}
        />
      </View>
    </>
  );
};

export default SkletonTrendingPage;

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#e0e0e0",
  },

  titleSkeleton: {
    height: 14,
    width: "60%",
    marginTop: 8,
    marginLeft: 7,
    borderRadius: 4,
  },

  descSkeleton: {
    height: 12,
    width: "80%",
    marginTop: 6,
    marginLeft: 7,
    borderRadius: 4,
  },

  priceSkeleton: {
    height: 14,
    width: "40%",
    marginTop: 6,
    marginLeft: 7,
    borderRadius: 4,
  },

  card: {
    width: 160,
    marginHorizontal: 8,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 12,
  },

  newList: {
    marginTop: 10,
  },
});

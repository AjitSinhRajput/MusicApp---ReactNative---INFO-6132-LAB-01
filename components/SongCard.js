import React from "react";
import { View, Text, Image, StyleSheet, Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;
const cardMargin = 10;
const cardWidth = (screenWidth - cardMargin * 3) / 2; // 2 cards per row with spacing

const SongCard = ({ title, subtitle, image }) => {
  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <Image style={styles.image} source={{ uri: image }} />
      <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
        {title}
      </Text>
      <Text style={styles.subtitle} numberOfLines={1} ellipsizeMode="tail">
        {subtitle}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    aspectRatio: 1, // keeps it square
    backgroundColor: "#444",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: cardMargin,
    padding: 8,
  },
  image: { width: 50, height: 50, marginBottom: 8 },
  title: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    textAlign: "center",
  },
  subtitle: { color: "#ccc", fontSize: 10, textAlign: "center" },
});

export default SongCard;

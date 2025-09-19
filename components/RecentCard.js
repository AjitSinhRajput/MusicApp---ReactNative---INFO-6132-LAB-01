import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const screenWidth = Dimensions.get("window").width;
const cardMargin = 10; // space between cards
const cardWidth = (screenWidth - cardMargin * 4) / 3; // 3 cards per row

// Move data array inside the component file
const recents = [
  "Pop mix",
  "Hot Hits",
  "Upbeat Mix",
  "Daily Wellness",
  "Hip-Hop Central",
  "80s Hard Rock",
];

const RecentCard = ({ onPress }) => {
  return (
    <View style={styles.grid}>
      {recents.map((title, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.outerCard, { width: cardWidth }]}
          onPress={onPress}
          activeOpacity={0.3}
        >
          <View style={styles.recentCard}>
            <View style={styles.headerOverlay}>
              <Text
                style={styles.headerText}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {title}
              </Text>
            </View>
            <Image
              style={styles.recentImage}
              source={require("../assets/musical-notes.png")}
            />
          </View>
          <View style={styles.footer}>
            <Text style={styles.footerLeft}>Playlist</Text>
            <Text style={styles.footerRight}>User 1</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  outerCard: {
    backgroundColor: "#333",
    borderRadius: 10,
    padding: 6,
    marginBottom: cardMargin,
  },
  recentCard: {
    backgroundColor: "#0ff",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    aspectRatio: 1,
    position: "relative",
    overflow: "hidden",
  },
  headerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  headerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  recentImage: {
    width: 50,
    height: 50,
    tintColor: "#000",
  },
  footer: {
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  footerLeft: {
    color: "#ccc",
    fontSize: 12,
  },
  footerRight: {
    color: "#ccc",
    fontSize: 12,
  },
});

export default RecentCard;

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
const cardMargin = 10; // spacing between cards
const cardWidth = (screenWidth - cardMargin * 3) / 2; // 2 cards per row with spacing

const PlaylistCard = ({ title, onPress, width }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.3}
      onPress={onPress}
      style={[styles.touchable, { width: width || cardWidth }]}
    >
      <View style={styles.playlistCard}>
        <Image
          style={styles.icon}
          source={require("../assets/musical-notes.png")}
        />
        <Text
          style={styles.playlistText}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    marginBottom: cardMargin,
  },
  playlistCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 8,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 8,
    tintColor: "#0ff",
  },
  playlistText: {
    color: "#fff",
    fontSize: 14,
  },
});

export default PlaylistCard;

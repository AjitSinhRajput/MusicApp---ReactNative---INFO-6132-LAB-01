import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import PlaylistCard from "./PlaylistCard";

const screenWidth = Dimensions.get("window").width;
const cardMargin = 10; // spacing between cards
const cardWidth = (screenWidth - cardMargin * 3) / 2; // 2 cards per row

const Tabs = () => {
  const activeTab = "All"; // Always active
  const tabs = ["All", "Music", "Podcasts", "Audiobooks"];

  const playlists = [
    "Hot Hits Canada",
    "Pop Favourites",
    "Hip-Hop Central",
    "80s Hard Rock",
    "All About Country",
    "Upbeat mix",
    "Daily Wellness",
    "Release Radar",
  ];

  return (
    <>
      {/* Tabs */}
      <View style={styles.tabs}>
        <Image
          style={styles.appleIcon}
          source={require("../assets/apple-icon.png")}
        />
        <View style={styles.tabRow}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabButton,
                tab === activeTab && styles.activeTabButton,
              ]}
              activeOpacity={0.3}
              onPress={() => {}}
            >
              <Text
                style={[
                  styles.tabText,
                  tab === activeTab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Playlists */}
      <View style={styles.playlistGrid}>
        {playlists.map((title, index) => (
          <PlaylistCard key={index} title={title} width={cardWidth} />
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  appleIcon: { width: 35, height: 35, marginRight: 10 },
  tabRow: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
  },
  tabButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#333",
  },
  activeTabButton: {
    backgroundColor: "#0f0",
  },
  tabText: {
    color: "#ccc",
    fontSize: 16,
  },
  activeTabText: {
    color: "#000",
  },
  playlistGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },
});

export default Tabs;

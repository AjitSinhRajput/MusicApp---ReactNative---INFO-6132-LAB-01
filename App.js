// App.js
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";
import Tabs from "./components/Tabs";
import RecentCard from "./components/RecentCard";
import Audiobooks from "./components/AudioBookCard";

const screenWidth = Dimensions.get("window").width;
const cardMargin = 10;

const App = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <Tabs />
        <Text style={styles.sectionTitle}>Recents</Text>
        <RecentCard />
        <Text style={styles.sectionTitle}>Audiobooks for you</Text>
        <Audiobooks />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#000" },
  container: { flex: 1 },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    paddingHorizontal: 10,
    marginVertical: 10,
  },
});

export default App;

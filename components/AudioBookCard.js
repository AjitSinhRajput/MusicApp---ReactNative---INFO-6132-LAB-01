import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import audiobookIcon from "../assets/audiobook.png";
import heartIcon from "../assets/heart.png"; // your heart icon

const screenWidth = Dimensions.get("window").width;
const cardMargin = 10;
const cardWidth = (screenWidth - cardMargin * 3) / 2; // 2 cards per row

const Audiobooks = () => {
  const audiobooks = [
    {
      title: "Mastering Conversations",
      author: "Helen Stone",
      image: audiobookIcon,
    },
    {
      title: "Control Your Mind",
      author: "Eric Robertson",
      image: audiobookIcon,
    },
    { title: "Ikigai", author: "Hector Garcia", image: audiobookIcon },
    {
      title: "The Power of Now",
      author: "Eckhart Tolle",
      image: audiobookIcon,
    },
  ];

  return (
    <View style={styles.grid}>
      {audiobooks.map((book, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.outerCard, { width: cardWidth }]}
          activeOpacity={0.3}
        >
          <View style={styles.innerCard}>
            <Image style={styles.audioImage} source={book.image} />
            <Image source={heartIcon} style={styles.heartIcon} />
          </View>

          <View style={styles.footer}>
            <Text style={styles.premium}>Included in Premium</Text>
            <Text
              style={styles.audioTitle}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {book.title}
            </Text>
            <Text style={styles.audioAuthor}>{book.author}</Text>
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
    padding: cardMargin,
  },
  outerCard: {
    borderRadius: 8,
    marginBottom: cardMargin,
    overflow: "hidden",
  },
  innerCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    width: "100%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative", // required for absolute heart
  },
  audioImage: { width: 100, height: 100 },
  heartIcon: {
    width: 38,
    height: 38,
    position: "absolute",
    bottom: 12,
    right: 12,
    tintColor: "black",
  },
  footer: {
    backgroundColor: "#333",
    padding: 10,
  },
  premium: { color: "green", fontSize: 12, marginBottom: 4 },
  audioTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 2,
  },
  audioAuthor: { color: "#aaa", fontSize: 12 },
});

export default Audiobooks;

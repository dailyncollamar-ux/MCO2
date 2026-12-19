import React, { useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";

// Shows the movie's poster image. If there is no image, or it fails to load
// (offline, bad link), it draws a colored fallback poster instead.
// Props: "movie" = the data object, "large" = bigger version used on the details page
export default function Poster({ movie, large = false }) {
  const [imageFailed, setImageFailed] = useState(false); // true if the image could not load
  const showImage = movie.poster && !imageFailed;

  return (
    <View
      style={[
        styles.poster,
        large && styles.posterLarge,
        { backgroundColor: movie.color },
      ]}
    >
      {showImage ? (
        <Image
          source={{ uri: movie.poster }}
          style={styles.posterImage}
          resizeMode="cover" // fixed spelling: resizeMode, not resizedMode
          onError={() => setImageFailed(true)}
        />
      ) : (
        <>
          <View style={styles.topLine}>
            <Text style={styles.smallText}>FRAME / {movie.year}</Text>
            <Text style={styles.smallText}>
              NO. {movie.id.slice(0, 2).toUpperCase()}
            </Text>
          </View>
          <View style={styles.center}>
            <View
              style={[
                styles.mark,
                large && styles.markLarge,
                { borderColor: movie.accent },
              ]}
            >
              <Text
                style={[
                  styles.initials,
                  large && styles.initialsLarge,
                  { color: movie.accent },
                ]}
              >
                {movie.initials}
              </Text>
            </View>
            {/* uses title because posterTitle no longer exists in the data */}
            <Text
              style={[styles.title, large && styles.titleLarge]}
              numberOfLines={3}
            >
              {movie.title.toUpperCase()}
            </Text>
            <Text style={styles.genre}>{movie.genre.toUpperCase()}</Text>
          </View>
          <View style={styles.bottomLine}>
            <Text style={styles.smallText}>A FILM FOR YOUR LIST</Text>
            <Text style={[styles.dot, { color: movie.accent }]}>*</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  poster: {
    height: 190,
    padding: 10,
    justifyContent: "space-between",
    overflow: "hidden",
    borderRadius: 3,
  },
  posterLarge: {
    height: 350,
    width: "100%",
    maxWidth: 360,
    alignSelf: "center",
    padding: 17,
  },
  // fills the whole poster box; the old height: "110%" hack is no longer needed
  posterImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  topLine: { flexDirection: "row", justifyContent: "space-between" },
  smallText: {
    color: colors.posterText,
    fontSize: 8,
    fontWeight: "700",
    opacity: 0.85,
  },
  center: { alignItems: "center" },
  mark: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 26,
    marginBottom: 12,
  },
  markLarge: {
    width: 78,
    height: 78,
    borderRadius: 39,
    marginBottom: 18,
  },
  initials: { fontFamily: "Georgia", fontSize: 18 },
  initialsLarge: { fontSize: 27 },
  title: {
    color: colors.posterText,
    fontFamily: "Georgia",
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
  },
  titleLarge: { fontSize: 25 },
  genre: {
    color: colors.posterText,
    fontSize: 8,
    fontWeight: "700",
    marginTop: 7,
    opacity: 0.8,
  },
  bottomLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dot: { fontSize: 11 },
});
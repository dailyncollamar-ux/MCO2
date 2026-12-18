import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { MoviesContext } from "../context/MoviesContext";
import { WatchlistContext } from "../context/WatchlistContext";
import { genres } from "../data/Movies"; // match your file's casing
import EmptyState from "./EmptyState";
import Feedback from "./Feedback";
import GenreFilter from "./GenreFilter";
import MovieCard from "./MovieCard";
import MovieDetails from "./MovieDetails";
import SearchBar from "./SearchBar";

// One screen layout used by both tabs. mode = "Discover" or "Watchlist".
export default function MovieBrowser({ mode }) {
  const router = useRouter();
  const isDiscover = mode === "Discover";

  // shared (global) state from the contexts
  const { movies, isLoading, error, reload } = useContext(MoviesContext);
  const { savedIds, toggleSaved, clearSaved } = useContext(WatchlistContext);

  // state that belongs to this tab only (tabs keep it alive when you switch)
  const [searchText, setSearchText] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const visibleMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;
    const matchesPage = isDiscover || savedIds.includes(movie.id);
    return matchesSearch && matchesGenre && matchesPage;
  });

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.page}>
          <View style={styles.topLine}>
            <Text style={styles.brand}>
              Movie<Text style={styles.brandAccent}>Explorer</Text>
            </Text>
            <Text style={styles.offlineLabel}>BSIT3-A</Text>
          </View>

          {selectedMovie ? (
            // Lifecycle: MovieDetails mounts here and unmounts when selectedMovie becomes null
            <MovieDetails
              movie={selectedMovie}
              backLabel={mode}
              isSaved={savedIds.includes(selectedMovie.id)}
              onBack={() => setSelectedMovie(null)}
              onToggleSave={() => toggleSaved(selectedMovie.id)}
            />
          ) : (
            <>
              <View style={styles.hero}>
                <Text style={styles.eyebrow}>
                  {isDiscover
                    ? "A SMALL COLLECTION, PICKED FOR TONIGHT"
                    : "YOUR PERSONAL SHORTLIST"}
                </Text>
                <Text style={styles.heading}>
                  {isDiscover
                    ? "Find your next\nfavorite story."
                    : "Keep the good ones\nclose by."}
                </Text>
                <Text style={styles.subheading}>
                  {isDiscover
                    ? "Twelve films. No sign-in, just something good to watch."
                    : `${savedIds.length} ${savedIds.length === 1 ? "film" : "films"} saved for later.`}
                </Text>
              </View>

              {isDiscover && (
                <>
                  <SearchBar value={searchText} onChangeText={setSearchText} />
                  <GenreFilter
                    genres={genres}
                    selected={selectedGenre}
                    onSelect={setSelectedGenre}
                  />
                </>
              )}

              <View style={styles.sectionHeading}>
                <Text style={styles.sectionTitle}>
                  {isDiscover ? "THE COLLECTION" : "SAVED FILMS"}
                </Text>
                <Text style={styles.resultCount}>
                  {visibleMovies.length} FILMS
                </Text>
              </View>

              {/* Loading, then error, then the grid, then the empty state */}
              {isLoading || error ? (
                <Feedback isLoading={isLoading} error={error} onRetry={reload} />
              ) : visibleMovies.length > 0 ? (
                <View style={styles.movieGrid}>
                  {visibleMovies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      isSaved={savedIds.includes(movie.id)}
                      onOpen={() => setSelectedMovie(movie)}
                      onToggleSave={() => toggleSaved(movie.id)}
                    />
                  ))}
                </View>
              ) : (
                <EmptyState
                  page={mode}
                  onExplore={() => router.navigate("/")}
                />
              )}

              {/* Delete all: Watchlist tab only */}
              {!isDiscover && savedIds.length > 0 && (
                <Pressable style={styles.clearButton} onPress={clearSaved}>
                  <Text style={styles.clearButtonText}>CLEAR WATCHLIST</Text>
                </Pressable>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1 },
  page: {
    width: "100%",
    maxWidth: 820,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  topLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: { color: colors.text, fontSize: 14, fontWeight: "900" },
  brandAccent: { color: colors.accent },
  offlineLabel: { color: colors.textMuted, fontSize: 9, fontWeight: "700" },
  hero: { paddingTop: 28, paddingBottom: 23 },
  eyebrow: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 16,
  },
  heading: {
    color: colors.text,
    fontFamily: "Georgia",
    fontSize: 34,
    lineHeight: 39,
    marginTop: 10,
  },
  subheading: {
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
    maxWidth: 420,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  sectionTitle: { color: colors.text, fontSize: 12, fontWeight: "800" },
  resultCount: { color: colors.textMuted, fontSize: 10, fontWeight: "700" },
  movieGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 18,
  },
  clearButton: { alignSelf: "flex-start", paddingVertical: 16 },
  clearButtonText: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "800",
  },
});
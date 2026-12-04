import { useState, useContext } from 'react';
import { StyleSheet, View, Text, ScrollView, useWindowDimensions, Platform, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GamesContext } from '../store/context/games-context';
import ManageGameModal from '../modals/manageGameModal';
import GlobalStyles from '../constants/styles';

export default function GameDetailsScreen(props) {
  const insets = useSafeAreaInsets(); // Get the safe area insets for native padding, react navigation won't handle it automatically

  // Get the games context for accessing the list of games
  const gamesCtx = useContext(GamesContext);
  const games = gamesCtx.games;

  // Get the game ID and find the corresponding game object
  const id = props.route.params.id;
  const selectedGame = games.find(gameItem => gameItem.id === id);

  const { width } = useWindowDimensions(); // Get the window width for responsive styling

  // Dynamic sizes based on window width
  const gameImageWidthFlex = width * 0.4;
  const gameImageHeightFlex = gameImageWidthFlex * 1.8;
  const gameTitleFlex = { fontSize: width * 0.07 };
  const gameReleaseDateFlex = { fontSize: width * 0.04 };
  const gameGenreFlex = { fontSize: width * 0.05 };
  const gamePlatformFlex = { fontSize: width * 0.05 };
  const gameCompletionStatusFlex = { fontSize: width * 0.05 };
  const gameDescriptionFlex = { fontSize: width * 0.045 };

  // Manage Game Modal States and Functions
    const [modalIsVisible, setModalIsVisible] = useState(false);
  
      function viewEditHandler() {
          setModalIsVisible(true);
      }
      function closeEditHandler() {
          setModalIsVisible(false);
      }

  return (
    // Game details screen with solid background
    <ScrollView
    contentInsetAdjustmentBehavior='automatic'
    style={[{ flex: 1, backgroundColor: GlobalStyles.primary },
    Platform.OS === 'android' ? {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right
    } : null ]}>
      <View style={styles.gameContainer}>
        <View style={{ width: gameImageWidthFlex, height: gameImageHeightFlex }}>
          <Image style={styles.image} source={{ uri: selectedGame.imageURL }} />
        </View>
        <Text style={[styles.title, gameTitleFlex]}>{selectedGame.title}</Text>
        <Text style={[styles.releaseDate, gameReleaseDateFlex]}>Release Date: {selectedGame.releaseDate}</Text>
      </View>
        
      <View style={styles.detailsContainer}>
        <Text style={[styles.genre, gameGenreFlex]}>{selectedGame.genre}</Text>
        <Text style={[styles.platform, gamePlatformFlex]}>{selectedGame.platform}</Text>
        <Text style={[styles.completionStatus, gameCompletionStatusFlex]}>{selectedGame.completionStatus}</Text>
        {selectedGame.completionStatus === 'Completed' ? (
          <Text style={[styles.liked, gameCompletionStatusFlex]}>{selectedGame.liked ? 'Liked' : 'Not Liked'}</Text>
        ) : null}
        <Text style={[styles.description, gameDescriptionFlex]}>{selectedGame.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.primary,
  },

  gameContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    backgroundColor: GlobalStyles.primary,
    borderWidth: 3,
    borderColor: GlobalStyles.tertiary3
  },
  title: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Aldo',
    textAlign: 'center',
    padding: 10,
  },

  releaseDate: {
    color: GlobalStyles.tertiary3,
    fontStyle: 'italic',
  },

  detailsContainer: {
    marginTop: 20,
  },

  genre: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel',
    padding: 10,
  },

  platform: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel',
    padding: 10,
  },

  completionStatus: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel',
    padding: 10,
  },

  liked: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel',
    padding: 10,
  },

  description: {
    color: GlobalStyles.tertiary3,
    textAlign:'center',
    fontStyle: 'italic',
    marginTop: 20,
    marginBottom: 40,
    padding: 10,
  },

  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GlobalStyles.tertiary1,
    borderWidth: 3,
    borderColor: GlobalStyles.primary,
    marginTop: 40,
    marginBottom: 70,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },

  buttonText: {
    width: '100%',
    color: GlobalStyles.primary,
    textAlign: 'center',
    fontWeight: 'bold',
  }
});

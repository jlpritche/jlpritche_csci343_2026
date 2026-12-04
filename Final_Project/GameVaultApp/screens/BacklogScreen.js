import { LinearGradient } from 'expo-linear-gradient';
import { useState, useContext } from 'react';
import { StyleSheet, View, Text, ScrollView, Platform, useWindowDimensions, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GamesContext } from '../store/context/games-context';
import ProgressCircle from '../components/progress-circle';
import List from '../components/list';
import GlobalStyles from '../constants/styles';

export default function BacklogScreen() {
  const insets = useSafeAreaInsets(); // Get the safe area insets for native padding, react navigation won't handle it automatically

  // Get the games context for accessing the list of games
  const gamesCtx = useContext(GamesContext); 
  const games = gamesCtx.games;

  const { width } = useWindowDimensions(); // Get the window width for responsive styling

  // Dynamic sizes based on window width
  const totalTextFlex = { fontSize: width * 0.07 };
  const labelTextFlex = { fontSize: width * 0.03 };
  const legendTextFlex = { fontSize: width * 0.035 };
  const toPlayTextFlex = { fontSize: width * 0.07 };
  const randomImageWidthFlex = width * 0.3;
  const randomImageHeightFlex = randomImageWidthFlex * 1.5;

  // Random Game States and Function
  const [randomGame, setRandomGame] = useState(null);
  const gamesBacklog = games.filter(game => game.completionStatus !== 'Completed'); 
  function pickRandomGame() {
    if (gamesBacklog.length === 0) {
      setRandomGame(null);
      return;
    }
    const randomGame = gamesBacklog[Math.floor(Math.random() * gamesBacklog.length)];
    setRandomGame(randomGame);
  }

  return (
    // Backlog screen with linear gradient background
    <LinearGradient
    colors={[
      GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.accent2
    ]}
    style={{ flex: 1 }}>
      <ScrollView
      contentInsetAdjustmentBehavior='automatic'
      style={[{ flex: 1 },
      Platform.OS === 'android' ? {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right
      } : null ]}>
          <View style={styles.headerContainer}>
            <View style={styles.circleContainer}>
              <ProgressCircle
              completed={games.filter(game => game.completionStatus == 'Completed').length}
              inProgress={games.filter(game => game.completionStatus == 'In Progress').length}
              total={games.length} />
              <View style={styles.centerTextContainer}>
                <Text style={[styles.totalText, totalTextFlex]}>{games.length}</Text>
                <Text style={[styles.labelText, labelTextFlex]}>TOTAL GAMES</Text>
              </View>
            </View>
            <Text style={[styles.legendText, legendTextFlex]}>Completed Games: {games.filter(game => game.completionStatus == 'Completed').length}{'\n'}
            Games In Progress: {games.filter(game => game.completionStatus == 'In Progress').length}{'\n'}
            Games Not Started: {games.filter(game => game.completionStatus == 'Not Started').length}</Text>
          </View>

          <View style={styles.toPlayContainer}>
            <Text style={[styles.toPlayText, toPlayTextFlex]}>Games To Play:</Text>
            <List items={gamesBacklog} />
          </View>

          <View style={styles.randomContainer}>
            <Pressable
            style={({pressed}) => [
              { alignSelf: 'center' },
              pressed && { opacity: 0.5 }
            ]}
            onPress={pickRandomGame}>
              <View style={styles.buttonContainer}> 
                <Text style={[styles.buttonText, { fontSize: width * 0.05 }]}>Pick my next game</Text>
              </View>
            </Pressable>
            <View style={[{ width: randomImageWidthFlex, height: randomImageHeightFlex }]}>
              {randomGame === null ? (
                <Image source={require('../assets/images/placeholder.jpg')} style={styles.randomImage} />
              ) : (
                <Image source={{ uri: randomGame.imageURL }} style={styles.randomImage} />
              )}
            </View>
          </View>
        </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },

  circleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  centerTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  totalText: {
    fontWeight: 'bold',
    color: GlobalStyles.tertiary3,
  },

  labelText: {
    color: GlobalStyles.tertiary3,
  },

  legendText: {
    textAlign: 'center',
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel'
  },

  toPlayContainer: {
    flex: 1,
    marginTop: 40
  },

  toPlayText: {
    textAlign: 'left',
    color: GlobalStyles.tertiary3,
    fontFamily: 'Aldo',
    margin: 15,
  },

  randomContainer: {
    flex: 1,
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly'
  },

  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GlobalStyles.tertiary1,
    borderWidth: 3,
    borderColor: GlobalStyles.primary,
    paddingVertical: 15,
    paddingHorizontal: 20,
  },

  buttonText: {
    width: '100%',
    color: GlobalStyles.primary,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  randomImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    backgroundColor: GlobalStyles.primary,
    borderWidth: 3,
    borderColor: GlobalStyles.tertiary3
  }
});

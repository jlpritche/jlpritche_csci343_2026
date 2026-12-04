import { useState, useContext } from 'react';
import { StyleSheet, View, Text, ScrollView, Platform, useWindowDimensions, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GamesContext } from '../store/context/games-context';
import List from '../components/list';
import ManageGameModal from '../modals/manageGameModal';
import GlobalStyles from '../constants/styles';

export default function HomeScreen() {
  const insets = useSafeAreaInsets(); // Get safe area insets for padding, stack navigation won't work correctly without it
  
  // Get the games context for accessing the list of games
  const gamesCtx = useContext(GamesContext); 
  const games = gamesCtx.games;

  const { width } = useWindowDimensions(); // Get the window width for responsive styling

  // Dynamic sizes based on window width
  const titleTextFlex = { fontSize: width * 0.13 };
  const topTextFlex = { fontSize: width * 0.07 };
  const bottomTextFlex = { fontSize: width * 0.07 };
  const bottomSubTextFlex = { fontSize: width * 0.04 };

  const topGames = [games[3], games[0], games[8]]; // Top 3 games to display on home screen

  // Manage Game Modal States and Functions
  const [modalIsVisible, setModalIsVisible] = useState(false);

    function viewAddHandler() {
        setModalIsVisible(true);
    }
    function closeAddHandler() {
        setModalIsVisible(false);
    }

  return (
    // Home screen with open vault background image (<ImageBackground> is deprecated, using <View> with absolute Image)
    <View style={{ flex: 1 }}>
      <Image source={require('../assets/images/open-vault-background.jpg')} style={styles.backgroundImage} />
      <ScrollView
      contentInsetAdjustmentBehavior='automatic'
      style={[{ flex: 1 },
        Platform.OS === 'android' ? {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right
        } : null ]}>
          <View style={styles.titleContainer}> 
            <Text style={[styles.title, titleTextFlex]}>GameVault</Text>
          </View>

          <View style={styles.topContainer}>
            <Text style={[styles.topText, topTextFlex]}>Top 3 Games</Text> 
            <List items={topGames} />
          </View>

          <View style={styles.bottomContainer}>
            <Text style={[styles.bottomText, bottomTextFlex]}>My Collection</Text>
            <Text style={[styles.bottomSubText, bottomSubTextFlex]}>Total Games Owned: {games.length}</Text>
            <List items={games} />
          </View>

          <Pressable
          style={({pressed}) => [
            pressed && { opacity: 0.5 }
          ]}
          onPress={viewAddHandler}>
            <View style={[styles.buttonContainer]}> 
              <Text style={[styles.buttonText, { fontSize: width * 0.05 }]}>Add Game</Text>
            </View>
          </Pressable>

        <ManageGameModal isVisible={modalIsVisible} onClose={closeAddHandler} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.2
  },

  titleContainer: {
    alignItems: 'flex-start'
  },

  title: {
    fontFamily: 'Aldo',
    color: GlobalStyles.primary,
    textShadowColor: GlobalStyles.tertiary1,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
    paddingLeft: 10
  },

  topContainer: {
    marginTop: 40
  },

  topText: {
    fontFamily: 'Pixel',
    color: GlobalStyles.primary,
    textAlign: 'center',
    borderWidth: 3,
    borderRadius: 10,
    padding: 3,
    backgroundColor: GlobalStyles.tertiary1,
    marginBottom: 10
  },

  topImagesContainer: {
    flexDirection: 'row',
    width: '100%'
  },

  bottomContainer: {
    marginTop: 40
  },

  bottomText: {
    fontFamily: 'Pixel',
    color: GlobalStyles.primary,
    textAlign: 'center',
    borderWidth: 3,
    borderRadius: 10,
    padding: 3,
    backgroundColor: GlobalStyles.tertiary1,
    marginBottom: 10
  },

  bottomSubText: {
    fontFamily: 'Pixel',
    color: GlobalStyles.primary,
    textAlign: 'left'
  },

  buttonContainer: {
    backgroundColor: GlobalStyles.tertiary1,
    borderWidth: 3,
    borderColor: GlobalStyles.primary,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 40,
    marginBottom: 70,
  },

  buttonText: {
    width: '100%',
    color: GlobalStyles.primary,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});

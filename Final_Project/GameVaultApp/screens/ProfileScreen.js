import { LinearGradient } from 'expo-linear-gradient';
import { useContext } from 'react';
import { StyleSheet, View, Text, ScrollView, Platform, useWindowDimensions, Image, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GamesContext } from '../store/context/games-context';
import List from '../components/list';
import GlobalStyles from '../constants/styles';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets(); // Get the safe area insets for native padding, react navigation won't handle it automatically
  
  // Get the games context for accessing the list of games
  const gamesCtx = useContext(GamesContext);
  const games = gamesCtx.games;

  const { width } = useWindowDimensions(); // Get the window width for responsive styling

  // Dynamic sizes based on window width
  const userImageWidthFlex = width * 0.3;
  const userImageHeightFlex = width * 0.3 ;
  const userTextFlex = { fontSize: width * 0.04 };
  const connectionsTextFlex = { fontSize: width * 0.07 };
  const connectionsSubTextFlex = { fontSize: width * 0.04 };
  const contactTextFlex = { fontSize: width * 0.04 };
  const recentlyAddedTextFlex = { fontSize: width * 0.07 };

  const recentlyAddedGames = games.slice(-4); // Get the last 4 recently added games

  return (
    // Profile screen with linear gradient background
    <LinearGradient
    colors={[
      GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.primary, GlobalStyles.accent1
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
        <View style={styles.userContainer}>
          <View style={[{ width: userImageWidthFlex }, { height: userImageHeightFlex }]}>
            <Image 
            source={require('../assets/images/user-avatar.png')}
            style={styles.userImage} />
          </View>
          <View style={styles.userTextContainer}> 
            <Text style={[styles.userText, userTextFlex]}>My name is Jacob. I am a passionate gamer and love exploring new games. I spend most of my free time playing video games and my favorite is The Last of Us.</Text>
          </View>
        </View>

        <View style={styles.connectionsContainer}>
          <Text style={[styles.connectionsText, connectionsTextFlex]}>Find me on:</Text>
          <View style={styles.connectionsSubContainer}>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex, { color: GlobalStyles.accent1 }, { fontFamily: 'Pixel' }]}>PlayStation:</Text>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex]}>jacob_gamer</Text>
          </View>
          <View style={styles.connectionsSubContainer}>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex, { color: GlobalStyles.accent2 }, { fontFamily: 'Pixel' }]}>Xbox:</Text>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex]}>jacob_gamer123</Text>
          </View>
          <View style={styles.connectionsSubContainer}>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex, { color: GlobalStyles.accent3 }, { fontFamily: 'Pixel' }]}>Nintendo:</Text>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex]}>Jacob_Gamer</Text>
          </View>
          <View style={styles.connectionsSubContainer}>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex, { color: GlobalStyles.accent4 }, { fontFamily: 'Pixel' }]}>PC:</Text>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex]}>jgames</Text>
          </View>

          <Text style={[styles.connectionsText, connectionsTextFlex]}>I'm also available on:</Text>
          <View style={styles.connectionsSubContainer}>
            <Text style={[styles.contactText, contactTextFlex, { backgroundColor: '#5865f2' }]} 
            onPress={() => Linking.openURL('https://discord.com/')}>Discord</Text>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex]}>@jacobgames</Text>
          </View>
          <View style={styles.connectionsSubContainer}>
            <Text style={[styles.contactText, contactTextFlex, { backgroundColor: '#480ab2' }]} 
            onPress={() => Linking.openURL('https://www.twitch.tv/')}>Twitch</Text>
            <Text style={[styles.connectionsSubText, connectionsSubTextFlex]}>@jacobgames</Text>
          </View>

          <View style={styles.recentlyAddedContainer}>
            <Text style={[styles.recentlyAddedText, recentlyAddedTextFlex]}>Recently Added Games:</Text>
            <List items={recentlyAddedGames} />
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  userContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  userImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50
  },

  userTextContainer: {
    flex: 1,
    marginLeft: 7,
  },

  userText: {
    color: GlobalStyles.tertiary3,
    textAlign: 'center',
    fontStyle: 'italic'
  },

  connectionsContainer: {
    flex: 1,
    marginTop: 40,
  },

  connectionsText: {
    textAlign: 'center',
    color: GlobalStyles.tertiary3,
    fontFamily: 'Aldo',
    margin: 15,
  },

  connectionsSubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  },

  connectionsSubText: {
    color: GlobalStyles.tertiary3,
    textAlign: 'center',
    fontStyle: 'italic',
    padding: 5,
  },

  contactText: {
    color: GlobalStyles.tertiary3,
    textAlign: 'center',
    fontFamily: 'Pixel',
    padding: 5,
  },

  recentlyAddedContainer: {
    flex: 1,
    marginTop: 40,
  },

  recentlyAddedText: {
    textAlign: 'left',
    color: GlobalStyles.tertiary3,
    fontFamily: 'Aldo',
    margin: 15,
  }
});

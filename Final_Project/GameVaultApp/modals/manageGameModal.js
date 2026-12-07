import { useState, useContext } from 'react';
import { StyleSheet, View, Text, ScrollView, Modal, useWindowDimensions, Image, TextInput, Pressable, Alert } from 'react-native';
import RadioForm from 'react-native-simple-radio-button';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { GamesContext } from '../store/context/games-context';
import GlobalStyles from '../constants/styles';

export default function ManageGameModal(props) {
  const { width } = useWindowDimensions(); // Get the window width for responsive styling

  // Get the games context for accessing the list of games
  const gamesCtx = useContext(GamesContext);
  const games = gamesCtx.games;

  // Dynamic sizes based on window width
  const pageTitleFlex = { fontSize: width * 0.08 };
  const gameImageWidthFlex = width * 0.4;
  const gameImageHeightFlex = gameImageWidthFlex * 1.8;
  const inputLabelFlex = { fontSize: width * 0.05 };
  const inputTextFlex = { fontSize: width * 0.045 };

  // Add/Edit Game States and Functions
  const [gameId, setGameId] = useState(Math.max(0, ...games.map(game => game.id)) + 1)
  const [gameImageURL, setGameImageURL] = useState('https://fivedollarteeshirts.com/cdn/shop/products/f16d844673c90f48150bd783569cc296_1024x1024.jpg?v=1602282292')
  const [gameTitle, setGameTitle] = useState('')
  const [gameReleaseDate, setGameReleaseDate] = useState('')
  const [gameGenre, setGameGenre] = useState('')
  const [gamePlatform, setGamePlatform] = useState('')
  const [gameCompletionStatus, setGameCompletionStatus] = useState('Not Started')
  const [gameLiked, setGameLiked] = useState(false)
  const [gameDescription, setGameDescription] = useState('')

  // Add Game Handler
  function addGameHandler() {
    // Validate the form fields before adding the game
    const formIsValid = 
      gameTitleIsValid() &&
      gameReleaseDateIsValid() &&
      gameGenreIsValid() &&
      gamePlatformIsValid() &&
      gameDescriptionIsValid();

    if (!formIsValid) {
      Alert.alert('Invalid Input', 'Please fill out all required fields before submitting.');
      return;
    }
    // Add the new game to the context
    gamesCtx.addGame({
      id: gameId,
      imageURL: gameImageURL,
      title: gameTitle,
      releaseDate: gameReleaseDate,
      genre: gameGenre,
      platform: gamePlatform,
      completionStatus: gameCompletionStatus,
      liked: gameLiked,
      description: gameDescription
    });

    // Reset the form fields after adding the game
    setGameImageURL('https://fivedollarteeshirts.com/cdn/shop/products/f16d844673c90f48150bd783569cc296_1024x1024.jpg?v=1602282292');
    setGameTitle('');
    setGameReleaseDate('');
    setGameGenre('');
    setGamePlatform('');
    setGameCompletionStatus('Not Started');
    setGameLiked(false);
    setGameDescription('');

    // Increment the game ID for the next game and close the modal
    setGameId(currentId => currentId + 1)
    props.onClose();
  }

  function closeGameHandler() {
    // Reset the form fields when closing the modal
    setGameImageURL('https://fivedollarteeshirts.com/cdn/shop/products/f16d844673c90f48150bd783569cc296_1024x1024.jpg?v=1602282292');
    setGameTitle('');
    setGameReleaseDate('');
    setGameGenre('');
    setGamePlatform('');
    setGameCompletionStatus('Not Started');
    setGameLiked(false);
    setGameDescription('');

    props.onClose();
  }

  function gameTitleIsValid() {
    return gameTitle.trim().length > 0;
  }

  function gameReleaseDateIsValid() {
    return gameReleaseDate.trim().length > 0;
  }

  function gameGenreIsValid() {
    return gameGenre.trim().length > 0;
  }

  function gamePlatformIsValid() {
    return gamePlatform.trim().length > 0;
  }

  function gameDescriptionIsValid() {
    return gameDescription.trim().length > 0;
  }

  return(
      <Modal
      visible={props.isVisible}
      animationType="slide"
      transparent={false}>
        <ScrollView style={styles.container}>
        <View style={styles.modalContainer}>
          <View style={styles.headerContainer}>
            <Text style={[styles.pageTitle, pageTitleFlex]}>Add Game</Text>
            <View style={[{ width: gameImageWidthFlex }, { height: gameImageHeightFlex }]}>
              <Image 
              source={{ uri: gameImageURL }}
              style={styles.gameImage} />
            </View>
            <View style={styles.imageInputGroup}>
              <Text style={[styles.imageLabel, { fontSize: width * 0.04 }]}>Optional Image URL</Text>
              <TextInput 
              onChangeText={setGameImageURL}
              style={[styles.imageInput, { fontSize: width * 0.04 }]} />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, inputLabelFlex]}>Game Title</Text>
              <TextInput 
              onChangeText={setGameTitle}
              style={[styles.input, inputTextFlex]} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, inputLabelFlex]}>Release Date</Text>
              <TextInput 
              onChangeText={setGameReleaseDate}
              placeholder="MM-DD-YYYY"
              placeholderTextColor={GlobalStyles.tertiary3}
              keyboardType="numeric"
              maxLength={10}
              style={[styles.input, inputTextFlex]} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, inputLabelFlex]}>Genre</Text>
              <TextInput 
              onChangeText={setGameGenre}
              style={[styles.input, inputTextFlex]} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, inputLabelFlex]}>Platform</Text>
              <TextInput 
              onChangeText={setGamePlatform}
              style={[styles.input, inputTextFlex]} />
            </View>

            <View style={styles.inputStatus}>
              <Text style={[styles.statusLabel, inputLabelFlex]}>Completion Status</Text>
              <RadioForm
                  radio_props={[
                    {label: 'Completed', value: 0},
                    {label: 'In Progress', value: 1},
                    {label: 'Not Started', value: 2}
                  ]}
                  initial={2}
                  onPress={(value) => setGameCompletionStatus(value === 0 ? "Completed" : value === 1 ? "In Progress" : "Not Started")}
                  formHorizontal={true}
                  labelHorizontal={true}
                  buttonColor={GlobalStyles.tertiary1}
                  selectedButtonColor={GlobalStyles.tertiary1}
                  buttonSize={width * 0.035}
                  labelStyle={{
                    color: GlobalStyles.tertiary3,
                    paddingRight: 15,
                    lineHeight: width * 0.04,
                    fontSize: width * 0.03,
                  }} />
            </View>
            {gameCompletionStatus === "Completed" && (
              <View style={styles.inputGroup}>
                <Text style={[styles.label, inputLabelFlex]}>Liked</Text>
                <BouncyCheckbox
                  isChecked={gameLiked}
                  onPress={(isChecked) => setGameLiked(isChecked)}
                  fillColor={GlobalStyles.tertiary1}
                  size={width * 0.035} />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={[styles.label, inputLabelFlex]}>Description</Text>
              <TextInput 
              onChangeText={setGameDescription}
              style={[styles.input, inputTextFlex]}
              multiline={true}
              numberOfLines={5} />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Pressable
            style={({pressed}) => [
              pressed && { opacity: 0.5 }
            ]}
            onPress={closeGameHandler}>
              <Text style={[styles.cancelButton, { fontSize: width * 0.05 }]}>Cancel</Text>
            </Pressable>
            <Pressable
            style={({pressed}) => [
              pressed && { opacity: 0.5 }
            ]}
            onPress={addGameHandler}>
              <Text style={[styles.submitButton, { fontSize: width * 0.05 }]}>Submit</Text>
            </Pressable>
          </View>
        </View>
        </ScrollView>
      </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: GlobalStyles.tertiary2,
  },

  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  pageTitle: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Aldo',
    textAlign: 'center',
    padding: 10,
  },

  gameImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    backgroundColor: GlobalStyles.primary,
    borderWidth: 3,
    borderColor: GlobalStyles.tertiary3
  },

  imageInputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },

  imageLabel: {
    color: GlobalStyles.tertiary3,
    textAlign: 'left',
    paddingLeft: 5,
    paddingRight: 10,
  },
  
  imageInput: {
    color: GlobalStyles.tertiary3,
    borderWidth: 1,
    borderColor: GlobalStyles.tertiary3,
    width: '58%'
  },

  inputContainer: {
    flex: 1,
    marginTop: 40,
  },

  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  label: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel',
    textAlign: 'left',
    paddingLeft: 5,
    paddingRight: 10,
  },

  input: {
    color: GlobalStyles.tertiary3,
    borderWidth: 1,
    borderColor: GlobalStyles.tertiary3,
    width: '58%'
  },

  inputStatus: {
    marginVertical: 30,
    alignItems: 'center',
  },

  statusLabel: {
    color: GlobalStyles.tertiary3,
    fontFamily: 'Pixel',
    textAlign: 'center',
    marginBottom: 10,
  },


  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },

  submitButton: {
    alignSelf: 'center',
    textAlign: 'center',
    backgroundColor: 'green',
    fontWeight: 'bold',
    paddingVertical: 10,
    paddingHorizontal: 20
  },

  cancelButton: {
    alignSelf: 'center',
    textAlign: 'center',
    backgroundColor: 'red',
    fontWeight: 'bold',
    paddingVertical: 10,
    paddingHorizontal: 20
  }
});
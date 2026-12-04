import { StyleSheet, View, Pressable, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function GameItem(props) {
    const navigation = useNavigation(); // Get navigation object

    function selectedGameHandler() { // Navigate to the game details screen with the selected game's ID
        navigation.navigate('GameDetails', { id: props.id });
    }
    return (
    // Render a pressable game item with an image
        <View>
            <Pressable onPress={selectedGameHandler}>
                <View style={[styles.imageContainer, { width: props.itemWidth, height: props.itemHeight }]}> 
                    <Image style={styles.image} source={{ uri: props.imageURL }}  />
                </View>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    imageContainer: {
    },

    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
        backgroundColor: '#000000',
        borderWidth: 3,
        borderColor: '#ffffff'
    }
})

import { View, FlatList, useWindowDimensions } from "react-native";
import GameItem from "./gameItem";

export default function List(props) {
    const { width } = useWindowDimensions(); // Get the window width
    const itemWidth = width * 0.3; // Calculate the item width based on the window width
    const itemHeight = itemWidth * 1.5; // Calculate the item height based on the window height

    function renderGameItem(itemData) {
        const GameItemProps = {
            id: itemData.item.id,
            itemWidth: itemWidth,
            itemHeight: itemHeight,
            imageURL: itemData.item.imageURL,
            title: itemData.item.title,
            releaseDate: itemData.item.releaseDate,
            genre: itemData.item.genre,
            platform: itemData.item.platform,
            completionStatus: itemData.item.completionStatus,
            liked: itemData.item.liked,
            description: itemData.item.description,
            listIndex: itemData.index
        };
        return <GameItem {...GameItemProps} />;
    }

    return (
        <View style={{ width: width }}>
            <FlatList
                data={props.items}
                keyExtractor={(item) => item.id}
                renderItem={renderGameItem}
                horizontal={true}
                nestedScrollEnabled={true}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 15 }}
            />
        </View>
    );
}

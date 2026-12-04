import { createContext, useState } from 'react';
import { GAMES } from '../../data/dummy-data';

export const GamesContext = createContext({
    games: [],
    addGame: (game) => {}
});

export default function GamesContextProvider({ children }) {
    const [games, setGames] = useState(GAMES);

    function addGame(game) {
        setGames((currentGames) => {
            return [...currentGames, game];
        });
    }

    const value = {
        games: games,
        addGame: addGame
    };

    return (
        <GamesContext.Provider value={value}>{children}</GamesContext.Provider>
    );
}
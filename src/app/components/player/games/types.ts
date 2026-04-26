export interface GameProps {
    gameId: string;
    userId: string;
    primaryColor: string;
    secondaryColor: string;
    difficulty: 'facil' | 'media' | 'dificil';
    onFinish: () => void;
}
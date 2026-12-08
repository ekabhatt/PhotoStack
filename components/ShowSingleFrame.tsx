interface ShowSingleFrameProps {
    onHold: () => void;
    onRelease: () => void;
}

export default function ShowSingleFrame({ onHold, onRelease }: ShowSingleFrameProps) {
    return (
        <button
            className="button"
            onPointerDown={onHold}
            onPointerUp={onRelease}
        >
            Hold to see a single frame
        </button>
    );
}
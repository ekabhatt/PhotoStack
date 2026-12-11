// hold to compare button shows one original frame while pressed
// made by yi

import styled from "styled-components";

const HoldButton = styled.button`
    display: inline-block;
    background-color: #111316;
    color: #eef0f3;
    border: 1px solid #565b65;
    padding: calc(6px + 0.5vh) calc(10px + 0.6vw);
    margin: 0 2% 1vh 0;
    font-family: Arial, sans-serif;
    font-size: calc(14px + 0.2vw);

    &:hover {
        background-color: #1c1f24;
        border-color: #f3b34b;
    }
`;

interface ShowSingleFrameProps {
    onHold: () => void;
    onRelease: () => void;
}

export default function ShowSingleFrame({ onHold, onRelease }: ShowSingleFrameProps) {
    // onPointerDown fires when the button is pressed, onPointerUp when it is let go.
    return (
        <HoldButton
            onPointerDown={onHold}
            onPointerUp={onRelease}
        >
            Hold to see a single frame
        </HoldButton>
    );
}

// shows the stacked photo or one original frame with a caption
// made by yi

import styled from "styled-components";

const FinalPhoto = styled.div`
    margin: 2vh 0;

    img {
        width: 100%;
    }
`;

interface FinalImageProps {
    src: string;
    count: number;
    showOriginal: boolean;
}

export default function FinalImage({ src, count, showOriginal }: FinalImageProps) {
    return (
        <FinalPhoto>
            <img
                src={src}
                alt={showOriginal ? "A single original frame" : "The stacked photo"}
            />
            <p>
                {showOriginal ? "One original frame" : "Stacked from " + count + " photos"}
            </p>
        </FinalPhoto>
    );
}

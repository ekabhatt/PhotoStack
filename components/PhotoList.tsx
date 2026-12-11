// photo list grid of photos each with a tick box
// made by ekabhat

import styled from "styled-components";
import type { FolderPhoto } from "@/app/folder-photos";

// three per row on desktop two on phone
const Photos = styled.ul`
    padding: 0;

    li {
        display: inline-block;
        width: 30%;
        margin: 0 3% 3% 0;
    }

    img {
        margin: 0 0 1vh;
    }

    @media screen and (max-width: 768px) {
        li {
            width: 45%;
            margin: 0 5% 5% 0;
        }
    }
`;

interface PhotoListProps {
    photos: FolderPhoto[];
    selected: string[];
    onToggle: (name: string) => void;
}

export default function PhotoList({ photos, selected, onToggle }: PhotoListProps) {
    return (
        <Photos>
            {photos.map((photo) => (
                <li key={photo.name}>
                    <img src={photo.url} alt={photo.name} />
                    {/* ticked if name is in selected and clicking tells the page to toggle it */}
                    <label>
                        <input
                            type="checkbox"
                            checked={selected.includes(photo.name)}
                            onChange={() => onToggle(photo.name)}
                        />
                        {photo.name}
                    </label>
                </li>
            ))}
        </Photos>
    );
}

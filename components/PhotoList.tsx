import type { FolderPhoto } from "@/app/folder-photos";

interface PhotoListProps {
    photos: FolderPhoto[];
    selected: string[];
    onToggle: (name: string) => void;
}

export default function PhotoList({ photos, selected, onToggle }: PhotoListProps) {
    return (
        <ul className="folder-photos">
            {photos.map((photo) => (
                <li key={photo.name}>
                    <img src={photo.url} alt={photo.name} />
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
        </ul>
    );
}

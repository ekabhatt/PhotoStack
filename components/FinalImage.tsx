interface FinalImageProps {
    src: string;
    count: number;
    showOriginal: boolean;
}

export default function FinalImage({ src, count, showOriginal }: FinalImageProps) {
    return (
        <div className="final-photo">
            <img
                src={src}
                alt={showOriginal ? "A single original frame" : "The stacked photo"}
                className="final-image"
            />
            <p>
                {showOriginal ? "One original frame" : "Stacked from " + count + " photos"}
            </p>
        </div>
    );
}

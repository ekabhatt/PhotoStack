interface FinalImageProps {
    src: string;
    count: number;
    showOriginal: boolean;
}

export default function FinalImage({ src, count, showOriginal }: FinalImageProps) {
    return (
        <figure>
            <img src={src} alt="" className="final-image" />
            <figcaption>
                {showOriginal ? "One original frame" : "Stacked from " + count + " photos"}
            </figcaption>
        </figure>
    );
}

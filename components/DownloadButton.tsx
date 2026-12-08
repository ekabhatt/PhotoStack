interface DownloadButtonProps {
    src: string;
}

export default function DownloadButton({ src }: DownloadButtonProps) {
    return (
        <a href={src} download="stacked-photo.jpg" className="button primary">
            Download stacked photo
        </a>
    );
}

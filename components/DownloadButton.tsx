export default function DownloadButton({ src }: { src: string }) {
    return (
        <a href={src} download="stacked-photo.jpg" className="primary link-button">
            Download stacked photo
        </a>
    );
}
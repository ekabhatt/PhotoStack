// gold link that downloads the stacked photo
// made by yi

import styled from "styled-components";

const DownloadLink = styled.a`
    display: inline-block;
    background-color: #f3b34b;
    color: #1b1200;
    border: 1px solid #f3b34b;
    padding: calc(6px + 0.5vh) calc(10px + 0.6vw);
    margin: 0 2% 1vh 0;
    font-family: Arial, sans-serif;
    font-size: calc(14px + 0.2vw);
    text-decoration: none;

    &:hover {
        background-color: #ffc768;
        border-color: #ffc768;
    }
`;

interface DownloadButtonProps {
    src: string;
}

export default function DownloadButton({ src }: DownloadButtonProps) {
    // The download attribute makes the link save the file as "stacked-photo.jpg"
    return (
        <DownloadLink href={src} download="stacked-photo.jpg">
            Download stacked photo
        </DownloadLink>
    );
}

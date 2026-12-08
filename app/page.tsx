"use client";

import styled from "styled-components";
import PhotoUploader from "@/components/PhotoUploader";

const Card = styled.div`
    background-color: #111316;
    border: 1px solid #30343a;
    padding: 3vh 4%;
    margin-bottom: 3vh;
`;

export default function Home() {
    return (
        <main>
            <h1>PhotoStacker</h1>
            <Card>
                <h2>What is PhotoStacker?</h2>
                <p>
                    PhotoStacker combines a burst of photos of the same scene into one cleaner photo.
                    Every single shot has some grainy noise. Stacking averages the shots, so the noise
                    fades and the details stay.
                </p>
                <ol>
                    <li>Choose a folder of photos.</li>
                    <li>Pick the photos you want to stack.</li>
                    <li>Wait a few seconds, then compare the result with a single frame and download it.</li>
                </ol>
            </Card>
            <Card>
                <h2>Choose a folder</h2>
                <PhotoUploader />
            </Card>
        </main>
    );
}

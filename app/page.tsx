// home page explains the app and holds the folder picker
// made by yi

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
                    Every single shot has some grainy noise. Stacking averages the shots.
                </p>
                <ol>
                    <li>Choose a folder of photos.</li>
                    <li>Pick the photos you want to stack.</li>
                    <li>Download the stacked photos.</li>
                </ol>
            </Card>
            <Card>
                <h2>Choose a folder</h2>
                <PhotoUploader />
            </Card>
        </main>
    );
}

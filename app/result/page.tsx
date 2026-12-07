"use client";

import { useContext, useEffect, useState } from "react";
import { PhotoContext } from "@/components/PhotoProvider";
import ReturnHomeButton from "@/components/ReturnHomeButton";
import ProgressBar from "@/components/ProgressBar";
import FinalImage from "@/components/FinalImage";
import ShowSingleFrame from "@/components/ShowSingleFrame";
import DownloadButton from "@/components/DownloadButton";

const TOTAL_SECONDS = 5;

export default function Result() {
    const { folder, selected } = useContext(PhotoContext);
    const [seconds, setSeconds] = useState(0);
    const [imageUrl, setImageUrl] = useState("");
    const [showOriginal, setShowOriginal] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (seconds < TOTAL_SECONDS) {
                setSeconds(seconds + 1);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [seconds]);

    useEffect(() => {
        async function fetchResult(): Promise<void> {
            const rawData = await fetch("/api/results");
            const data: { imageUrl: string } = await rawData.json();
            setImageUrl(data.imageUrl);
        }
        fetchResult()
            .catch((e: Error) => console.log("This was the error: " + e));
    }, []);

    useEffect(() => {
        return () => {
            setSeconds(0);
            setShowOriginal(false);
        };
    }, []);

    if (!folder || selected.length === 0) {
        return (
            <main>
                <h1>No photos chosen yet</h1>
                <ReturnHomeButton />
            </main>
        );
    }

    const firstPhoto = folder.photos.filter((photo) => selected.includes(photo.name))[0];

    return (
        <main>
            {
                seconds < TOTAL_SECONDS || imageUrl === ""
                    ?
                    <>
                        <h1>Stacking {selected.length} photos...</h1>
                        <ProgressBar done={seconds} total={TOTAL_SECONDS} />
                    </>
                    :
                    <>
                        <h1>Your stacked photo</h1>
                        <FinalImage
                            src={showOriginal ? firstPhoto.url : imageUrl}
                            count={selected.length}
                            showOriginal={showOriginal}
                        />
                        <ShowSingleFrame
                            onHold={() => setShowOriginal(true)}
                            onRelease={() => setShowOriginal(false)}
                        />
                        <DownloadButton src={imageUrl} />
                    </>
            }
        </main>
    );
}
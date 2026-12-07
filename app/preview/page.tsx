"use client";

import { useContext } from "react";
import PhotoList from "@/components/PhotoList";
import ProcessButton from "@/components/ProcessButton";
import ReturnHomeButton from "@/components/ReturnHomeButton";
import { PhotoContext } from "@/components/PhotoProvider";

export default function Preview() {
    const { folder, selected, setSelected } = useContext(PhotoContext);

    function togglePhoto(name: string) {
        if (selected.includes(name)) {
            setSelected(selected.filter((picked) => picked !== name));
        } else {
            setSelected([...selected, name]);
        }
    }

    if (!folder) {
        return (
            <main>
                <h1>No folder chosen yet</h1>
                <ReturnHomeButton />
            </main>
        );
    }

    return (
        <main>
            <h1>Choose photos to stack</h1>
            <p>{folder.name} · {selected.length} of {folder.photos.length} photos selected</p>
            <PhotoList photos={folder.photos} selected={selected} onToggle={togglePhoto} />
            <ProcessButton count={selected.length} />
        </main>
    );
}

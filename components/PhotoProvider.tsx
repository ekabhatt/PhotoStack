"use client";

import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { PhotoFolder } from "@/app/folder-photos";

interface PhotoState {
    folder: PhotoFolder | null;
    chooseFolder: (folder: PhotoFolder) => void;
    selected: string[];
    setSelected: (names: string[]) => void;
    stackedUrl: string;
    setStackedUrl: (url: string) => void;
}

export const PhotoContext = createContext<PhotoState>({
    folder: null,
    chooseFolder: () => {},
    selected: [],
    setSelected: () => {},
    stackedUrl: "",
    setStackedUrl: () => {},
});

export default function PhotoProvider({ children }: { children: ReactNode }) {
    const [folder, setFolder] = useState<PhotoFolder | null>(null);
    const [selected, setSelected] = useState<string[]>([]);
    // The stacked photo from the API, kept here so the Result page only stacks once per folder.
    const [stackedUrl, setStackedUrl] = useState("");

    function chooseFolder(next: PhotoFolder) {
        setFolder(next);
        setSelected(next.photos.map((photo) => photo.name));
        setStackedUrl("");
    }

    return (
        <PhotoContext.Provider value={{ folder, chooseFolder, selected, setSelected, stackedUrl, setStackedUrl }}>
            {children}
        </PhotoContext.Provider>
    );
}

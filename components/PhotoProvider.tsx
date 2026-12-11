// photo provider shares the folder ticked photos and result between pages with context
// made by ekabhat stackedUrl part by yi

"use client";

import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { PhotoFolder } from "@/app/folder-photos";

// everything pages can read or change
interface PhotoState {
    folder: PhotoFolder | null;
    chooseFolder: (folder: PhotoFolder) => void;
    selected: string[];
    setSelected: (names: string[]) => void;
    stackedUrl: string;
    setStackedUrl: (url: string) => void;
}

// defaults before anything is picked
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
    // stacked photo from the api kept here so result page only stacks once per folder
    const [stackedUrl, setStackedUrl] = useState("");

    // new folder ticks every photo and clears the old result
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

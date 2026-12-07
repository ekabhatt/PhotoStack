"use client";

import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { PhotoFolder } from "@/app/folder-photos";

interface PhotoState {
    folder: PhotoFolder | null;
    chooseFolder: (folder: PhotoFolder) => void;
    selected: string[];
    setSelected: (names: string[]) => void;
}

export const PhotoContext = createContext<PhotoState>({
    folder: null,
    chooseFolder: () => {},
    selected: [],
    setSelected: () => {},
});

export default function PhotoProvider({ children }: { children: ReactNode }) {
    const [folder, setFolder] = useState<PhotoFolder | null>(null);
    const [selected, setSelected] = useState<string[]>([]);

    function chooseFolder(next: PhotoFolder) {
        setFolder(next);
        setSelected(next.photos.map((photo) => photo.name));
    }

    return (
        <PhotoContext.Provider value={{ folder, chooseFolder, selected, setSelected }}>
            {children}
        </PhotoContext.Provider>
    );
}

"use client";

import { useContext } from "react";
import Link from "next/link";
import type { ChangeEvent } from "react";
import { readChosenFolder } from "@/app/folder-photos";
import { PhotoContext } from "@/components/PhotoProvider";

export default function PhotoUploader() {
    const { folder, chooseFolder } = useContext(PhotoContext);

    function handleFolderChoice(e: ChangeEvent<HTMLInputElement>) {
        if (e.target.files) {
            chooseFolder(readChosenFolder(e.target.files));
        }
    }

    return (
        <div>
            <label htmlFor="folder-choice">Pick a folder of photos </label>
            <input id="folder-choice" type="file" webkitdirectory="" onChange={handleFolderChoice} />
            {folder ? (
                <p>
                    <Link href="/preview">Continue with {folder.photos.length} photos from {folder.name}</Link>
                </p>
            ) : null}
        </div>
    );
}

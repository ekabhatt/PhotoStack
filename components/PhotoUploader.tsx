// folder picker on the home page with the no photos message or the continue button
// made by yi

"use client";

import styled from "styled-components";
import { useContext } from "react";
import { readChosenFolder } from "@/app/folder-photos";
import { PhotoContext } from "@/components/PhotoProvider";
import LinkButton from "@/components/LinkButton";

const Uploader = styled.div`
    p {
        margin-top: 2vh;
    }
`;

export default function PhotoUploader() {
    const { folder, chooseFolder } = useContext(PhotoContext);

    return (
        <Uploader>
            <label htmlFor="folder-choice">Pick a folder of photos </label>
            {/* type="file" is the browser's built-in file picker: it draws the "Choose File" button */}
            <input
                id="folder-choice"
                type="file"
                webkitdirectory=""
                onChange={(e) => {
                    if (e.target.files) {
                        chooseFolder(readChosenFolder(e.target.files));
                    }
                }}
            />
            {folder && folder.photos.length === 0 ? (
                <p>No photos found in this folder. Pick a folder with JPG, PNG or WebP photos.</p>
            ) : null}
            {folder && folder.photos.length > 0 ? (
                <p>
                    <LinkButton
                        href="/preview"
                        text={"Continue with " + folder.photos.length + (folder.photos.length === 1 ? " photo" : " photos")}
                    />
                </p>
            ) : null}
        </Uploader>
    );
}

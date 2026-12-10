export interface FolderPhoto {
    name: string;
    url: string;
}

export interface PhotoFolder {
    photos: FolderPhoto[];
}

const photoTypes = [".jpg", ".jpeg", ".png", ".webp"];

function isPhoto(file: File) {
    for (const type of photoTypes) {
        if (file.name.toLowerCase().endsWith(type)) {
            return true;
        }
    }
    return false;
}

//Filelist is a browser type for a list of files the user picked with a file input.

export function readChosenFolder(files: FileList): PhotoFolder {
    const photos = [];

    for (const file of files) {
        if (isPhoto(file)) {
            photos.push({ name: file.name, url: URL.createObjectURL(file) });
        }
    }

    return { photos: photos };
}


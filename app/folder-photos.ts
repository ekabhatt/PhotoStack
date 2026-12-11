// keeps only photo files from the picked folder and gives each one its address on our website
// made by yi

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

// FileList and File are the browser's types for the files picked in a file input.

// The picked files only tell us WHICH photos were chosen (their names).
// The photos themselves are shown from our website: public/demo-photos/ is served at /demo-photos/.
export function readChosenFolder(files: FileList): PhotoFolder {
    const photos = [];

    for (const file of files) {
        if (isPhoto(file)) {
            photos.push({ name: file.name, url: "/demo-photos/" + file.name });
        }
    }

    return { photos: photos };
}


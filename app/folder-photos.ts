export interface FolderPhoto {
    name: string;
    url: string;
}

export interface PhotoFolder {
    name: string;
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

export function readChosenFolder(files: FileList): PhotoFolder {
    let folderName = "";
    const photos = [];

    for (const file of files) {
        folderName = file.webkitRelativePath.split("/")[0];
        if (file.webkitRelativePath === `${folderName}/${file.name}` && isPhoto(file)) {
            photos.push({ name: file.name, url: URL.createObjectURL(file) });
        }
    }

    return { name: folderName, photos: photos };
}


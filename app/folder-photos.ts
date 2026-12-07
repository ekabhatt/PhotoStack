export interface FolderPhoto {
    name: string;
    url: string;
}

export interface PhotoFolder {
    name: string;
    photos: FolderPhoto[];
}

const samplePhotos = [
    { name: "IMG_2084.CR3", size: 15220370, url: "/burst/IMG_2084.jpg" },
    { name: "IMG_2085.CR3", size: 15233170, url: "/burst/IMG_2085.jpg" },
    { name: "IMG_2086.CR3", size: 15239826, url: "/burst/IMG_2086.jpg" },
    { name: "IMG_2087.CR3", size: 15248018, url: "/burst/IMG_2087.jpg" },
    { name: "IMG_2088.CR3", size: 15249042, url: "/burst/IMG_2088.jpg" },
    { name: "IMG_2089.CR3", size: 15233682, url: "/burst/IMG_2089.jpg" },
    { name: "IMG_2090.CR3", size: 15244434, url: "/burst/IMG_2090.jpg" },
    { name: "IMG_2091.CR3", size: 15234706, url: "/burst/IMG_2091.jpg" },
];

const photoTypes = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".cr2", ".cr3", ".dng", ".nef", ".arw", ".raf"];

function isPhoto(file: File) {
    for (const type of photoTypes) {
        if (file.name.toLowerCase().endsWith(type)) {
            return true;
        }
    }
    return false;
}

function getUrl(file: File) {
    for (const sample of samplePhotos) {
        if (sample.name === file.name && sample.size === file.size) {
            return sample.url;
        }
    }
    return URL.createObjectURL(file);
}

export function readChosenFolder(files: FileList): PhotoFolder {
    let folderName = "";
    const photos = [];

    for (const file of files) {
        folderName = file.webkitRelativePath.split("/")[0];
        if (file.webkitRelativePath === `${folderName}/${file.name}` && isPhoto(file)) {
            photos.push({ name: file.name, url: getUrl(file) });
        }
    }

    return { name: folderName, photos: photos };
}

export interface FolderPhoto {
    name: string;
    url: string;
}

export interface PhotoFolder {
    name: string;
    photos: FolderPhoto[];
    isSampleBurst: boolean;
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

const webImage = /\.(avif|bmp|gif|heic|heif|ico|jpe?g|jfif|png|svg|tiff?|webp)$/i;
const rawImage = /\.(arw|cr2|cr3|dng|nef|orf|raf|raw|rw2)$/i;

function previewFolder(name: string, files: File[]): PhotoFolder {
    // Browsers sometimes leave the MIME type blank for local files, especially RAW photos.
    const images = files
        .filter((file) => file.type.startsWith("image/") || webImage.test(file.name) || rawImage.test(file.name))
        .sort((first, second) => first.name.localeCompare(second.name));

    if (images.length === 0) {
        throw new Error("This folder has no photos directly inside it.");
    }

    // Match the original RAW inputs by name and size to use their saved JPEG previews.
    const matches = images.map((file) => samplePhotos.find((sample) => (
        sample.name === file.name && sample.size === file.size
    )));

    const photos = images.map((file, index) => {
        // Browser API: an object URL lets <img> read the selected File locally.
        const url = matches[index]?.url || (rawImage.test(file.name) ? "" : URL.createObjectURL(file));
        return { name: file.name, url };
    });

    return {
        name,
        photos,
        isSampleBurst: images.length === samplePhotos.length && matches.every((match) => match !== undefined),
    };
}

export async function readDroppedFolder(items: DataTransferItemList): Promise<PhotoFolder> {
    // Browser API: read the directory entry during the drop event, before awaiting files.
    const fileItems = Array.from(items).filter((item) => item.kind === "file");
    const entry = fileItems[0]?.webkitGetAsEntry?.();

    if (fileItems.length !== 1 || !entry?.isDirectory) {
        throw new Error("Drop one folder here, or use the folder picker.");
    }

    const reader = (entry as FileSystemDirectoryEntry).createReader();
    const files: File[] = [];

    // Browser API: directory readers return batches. Keep reading until a batch is empty.
    while (true) {
        const entries = await new Promise<FileSystemEntry[]>((resolve, reject) => {
            reader.readEntries(resolve, reject);
        });

        if (entries.length === 0) {
            break;
        }

        for (const entry of entries) {
            // The original workflow uses the photos directly inside the chosen folder.
            if (entry.isFile) {
                const file = await new Promise<File>((resolve, reject) => {
                    (entry as FileSystemFileEntry).file(resolve, reject);
                });
                files.push(file);
            }
        }
    }

    return previewFolder(entry.name, files);
}

export function readChosenFolder(files: File[]): PhotoFolder {
    // Browser API: the directory picker includes each file's path relative to the chosen folder.
    const folderName = files[0]?.webkitRelativePath.split("/")[0];

    if (!folderName) {
        throw new Error("Choose a folder that contains photos.");
    }

    const directFiles = files.filter((file) => file.webkitRelativePath.split("/").length === 2);
    return previewFolder(folderName, directFiles);
}

export function releaseFolderPreviews(folder: PhotoFolder) {
    // Browser API: release temporary object URLs when the gallery is replaced or closed.
    for (const photo of folder.photos) {
        if (photo.url.startsWith("blob:")) {
            URL.revokeObjectURL(photo.url);
        }
    }
}

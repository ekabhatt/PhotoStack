import Link from "next/link";

const MIN_PHOTOS = 2;

export default function ProcessButton({ count }: { count: number }) {
    if (count < MIN_PHOTOS) {
        return (
            <button type="button" disabled>
                Tick at least {MIN_PHOTOS} photos
            </button>
        );
    }

    return <Link href="/result">Continue with {count} photos</Link>;
}

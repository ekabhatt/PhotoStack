import NextStepButton from "@/components/NextStepButton";

export const MIN_PHOTOS = 2;

interface ProcessButtonProps {
    count: number;
}

export default function ProcessButton({ count }: ProcessButtonProps) {
    if (count < MIN_PHOTOS) {
        return (
            <button className="button disabled" disabled>
                Tick at least {MIN_PHOTOS} photos
            </button>
        );
    }

    return <NextStepButton href="/result" text={"Continue with " + count + " photos"} />;
}

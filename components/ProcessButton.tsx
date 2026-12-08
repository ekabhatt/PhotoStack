import styled from "styled-components";
import NextStepButton from "@/components/NextStepButton";

export const MIN_PHOTOS = 2;

const DisabledButton = styled.button`
    display: inline-block;
    background-color: #111316;
    color: #6b7079;
    border: 1px solid #30343a;
    padding: calc(6px + 0.5vh) calc(10px + 0.6vw);
    margin: 0 2% 1vh 0;
    font-family: Arial, sans-serif;
    font-size: calc(14px + 0.2vw);
`;

interface ProcessButtonProps {
    count: number;
}

export default function ProcessButton({ count }: ProcessButtonProps) {
    if (count < MIN_PHOTOS) {
        return (
            <DisabledButton disabled>
                Tick at least {MIN_PHOTOS} photos
            </DisabledButton>
        );
    }

    return <NextStepButton href="/result" text={"Continue with " + count + " photos"} />;
}

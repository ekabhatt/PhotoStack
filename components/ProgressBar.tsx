// progress bar that fills up as the seconds count up
// made by yi

import styled from "styled-components";

const Track = styled.div`
    height: 1.5vh;
    background-color: #30343a;
`;

// $percent is passed in as a prop (like $status on Lec-9 slide 2), so the width can change every second.
const Fill = styled.div<{ $percent: number }>`
    height: 100%;
    width: ${(props) => props.$percent}%;
    background-color: #f3b34b;
`;

interface ProgressBarProps {
    done: number;
    total: number;
}

export default function ProgressBar({ done, total }: ProgressBarProps) {
    const percent = (done / total) * 100;

    return (
        <div>
            <Track>
                <Fill $percent={percent}></Fill>
            </Track>
            <p>{done} of {total} seconds</p>
        </div>
    );
}

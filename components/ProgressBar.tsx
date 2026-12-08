import styled from "styled-components";

const Track = styled.div`
    height: 1.5vh;
    background-color: #30343a;
`;

const Fill = styled.div`
    height: 100%;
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
                <Fill style={{ width: percent + "%" }}></Fill>
            </Track>
            <p>{done} of {total} seconds</p>
        </div>
    );
}

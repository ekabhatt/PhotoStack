interface ProgressBarProps {
    done: number;
    total: number;
}

export default function ProgressBar({ done, total }: ProgressBarProps) {
    const percent = (done / total) * 100;

    return (
        <div>
            <div className="progress-track">
                <div className="progress-fill" style={{ width: percent + "%" }}></div>
            </div>
            <p>{done} of {total} seconds</p>
        </div>
    );
}
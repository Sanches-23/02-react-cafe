import clsx from "clsx";
import styles from "./VoteOptions.module.css";
import type {VoteType} from "@/types/votes.ts";

type VoteOptionsProps = {
    onVote: (type: VoteType) => void;
    onReset: () => void;
    canReset: boolean;
}

export function VoteOptions({onVote, onReset, canReset}: VoteOptionsProps) {
    return (
        <div className={styles.container}>
            <button onClick={() => onVote("good")} type="button" className={clsx(styles.button, styles.good)}>
                Good
            </button>
            <button onClick={() => onVote("neutral")} type="button" className={clsx(styles.button, styles.neutral)}>
                Neutral
            </button>
            <button onClick={() => onVote("bad")} type="button" className={clsx(styles.button, styles.bad)}>
                Bad
            </button>
            {canReset && (
                <button onClick={onReset} type="button" className={clsx(styles.button, styles.reset)}>
                    Reset
                </button>
            )}
        </div>
    );
}
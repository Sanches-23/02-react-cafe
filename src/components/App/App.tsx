import styles from "./App.module.css";
import {CafeInfo} from "@/components/CafeInfo/CafeInfo.tsx";
import type {Votes, VoteType} from "@/types/votes.ts";
import {useState} from "react";
import {VoteOptions} from "@/components/VoteOptions/VoteOptions.tsx";
import {VoteStats} from "@/components/VoteStats/VoteStats.tsx";
import {Notification} from "@/components/Notification/Notification.tsx";

const initialVotes: Votes = {
    good: 0,
    neutral: 0,
    bad: 0,
}

export function App() {
    const [votes, setVotes] = useState<Votes>(initialVotes);

    const addVote = (type: VoteType): void => {
        setVotes((prev: Votes) => ({...prev, [type]: prev[type] + 1}));
    };
    const resetVotes = (): void => setVotes(initialVotes);

    const totalVotes = votes.good + votes.neutral + votes.bad;

    const positiveRate = totalVotes
        ? Math.round((votes.good / totalVotes) * 100)
        : 0;

    const hasVotes: boolean = totalVotes > 0;

    return (
        <div className={styles.app}>
            <CafeInfo/>
            <VoteOptions onVote={addVote} onReset={resetVotes} canReset={hasVotes}/>
            {hasVotes
                ? (<VoteStats votes={votes} totalVotes={totalVotes} positiveRate={positiveRate}/>)
                : <Notification/>
            }
        </div>
    );
}
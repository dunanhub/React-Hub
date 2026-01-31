import StepCounter from "./StepCounter";

export default function CounterApp() {
    return (
        <div style={styles.page}>
            <h1 style={styles.h1}>Lab 03 - Task 1</h1>
            <p style={styles.p}>
                Ниже два независимых счетчика: простой счетчик и счетчик с шагом.
            </p>

            <div style={styles.grid}>
                <div>
                    <h3 style={styles.h3}>Step Counter</h3>
                    <StepCounter initialValue={0} step={1} />
                </div>

                <div>
                    <h3 style={styles.h3}>Simple Counter</h3>
                    <StepCounter initialValue={0} step={1} />
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        padding: 24, fontFamily: 'Arial, sans-serif'
    },
    h1: {
        margin: 0, marginBottom: 8,
    },
    h3: {
        margin: 0, marginBottom: 12,
    },
    p: {
        marginTop: 0, color: '#4b5563'
    },
    grid: {
        display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 16
    },
};
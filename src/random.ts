import { PRNG_GENERATORS } from "./prng.ts";
import type { PRNGSettings, PRNGType, PsuedoRandomNumberGenerator, Seed, State } from "./prng.ts";

// reference python random for what functions to have
// https://docs.python.org/3/library/random.html
interface RandomInterface extends PsuedoRandomNumberGenerator {
    // ranges
    randomRange(start: number, stop: number): number;
    randomInteger(start: number, stop: number, step: number): number;

    // sequences
    choice<T>(sequence: T[]): T;
    choices<T>(sequence: T[], k: number, weights: number[], cumWeights: number[]): T[];
    shuffle<T>(sequence: T[]): T[];
    sample<T>(sequence: T[], k: number, counts: number[]): T[];

    // TODO: discrete distributions
    // binomialVariate(n: number, p: number): number;

    // TODO: real valued distributions
    // triangular(low: number, high: number, mode: number): number;
    // betaVariate(alpha: number, beta: number): number;
    // expoVariate(lambda: number): number;
    // gamaVariate(alpha: number, beta: number): number;
    // guass(mu: number, sigma: number): number;
    // lognormVariate(mu: number, sigma: number): number;
    // normalVariate(mu: number, sigma: number): number;
    // vonmisesVariate(mu: number, kappa: number): number;
    // paretoVariate(alpha: number): number;
    // weibullVariate(alpha: number, beta: number): number;
}

export interface RandomSettings {
    prng?: PRNGType;
    prngSettings?: PRNGSettings;
}

export class Random implements RandomInterface {
    private prng: PsuedoRandomNumberGenerator;

    constructor(settings: RandomSettings={}) {
        const {
            prng,
            prngSettings,
        }: RandomSettings = {...{
            prng: 'lcg',
            prngSettings: {}
        }, ...settings};

        this.prng = PRNG_GENERATORS[prng](prngSettings);
    }

    setSeed(seed?: Seed): void {
        this.prng.setSeed(seed);
    }

    getSeed(): Seed {
        return this.prng.getSeed();
    }

    setState(state?: State): void {
        this.prng.setState(state);
    }

    getState(): State {
        return this.prng.getState();
    }

    reset() {
        this.prng.reset();
    }

    random(): number {
        return this.prng.random();
    }

    randomRange(start: number, stop: number): number {
        if (stop <= start) throw Error("Range start must be less than range stop.");
        return (this.prng.random() * (stop - start)) + start;
    }

    randomInteger(start: number, stop: number, step: number=1): number {
        if (stop <= start) throw Error("Range start must be less than range stop.");
        return (Math.floor(this.prng.random() * (stop - start) / step) * step) + start;
    }

    choice<T>(sequence: T[]): T {
        if (sequence.length === 0) throw Error("Sequence needs a length greater than 0.");

        const index = Math.floor(this.prng.random() * sequence.length);
        return sequence[index];
    }

    choices<T>(sequence: T[], k: number, weights: number[]=Array(sequence.length).fill(1), cumWeights: number[]=weights.map((_, index: number, array: number[]) => {
        const sum = array.slice(0, index + 1).reduce((x: number, y: number) => {return x + y});
        return sum; 
    })): T[] {
        if (sequence.length === 0) throw Error("Sequence needs a length greater than 0.");
        if (sequence.length !== cumWeights.length) throw Error("Weights length must be equal to sequence length.");

        const choices: T[] = [];

        for(let i = 0; i < k; i++) {
            const weight_index = Math.floor(this.prng.random() * cumWeights[cumWeights.length - 1]);
            
            for(let j = 0; j < cumWeights.length; j++) {
                if (cumWeights[j] >= weight_index) {
                    choices.push(sequence[j]);
                    break;
                }
            }
        }

        return choices;
    }

    shuffle<T>(sequence: T[]): T[] {
        let buffer = [...sequence.keys()];
        const shuffled_sequence: T[] = [];

        while(buffer.length > 0) {
            const index = this.randomInteger(0, buffer.length);
            shuffled_sequence.push(sequence[buffer[index]]);
            buffer = [...buffer.slice(0,index), ...buffer.slice(index+1, buffer.length)];
        }

        return shuffled_sequence;
    }

    sample<T>(sequence: T[], k: number, counts: number[] = new Array(sequence.length).fill(1)): T[] {
        if(counts.length !== sequence.length) throw Error("Counts array must be same length as sequence.");

        let counted_sequence: T[] = [];

        sequence.forEach((v, i) => counted_sequence = counted_sequence.concat(new Array(counts[i]).fill(v)));

        if(k > counted_sequence.length) throw Error("K must be less than or equal to sequence length after counts are applied.");

        let buffer = [...counted_sequence.keys()];
        const samples: T[] = [];

        for(let i = 0; i < k; i++) {
            const index = this.randomInteger(0, buffer.length);
            samples.push(counted_sequence[buffer[index]]);
            buffer = [...buffer.slice(0,index), ...buffer.slice(index+1, buffer.length)];
        }

        return samples;
    }
}
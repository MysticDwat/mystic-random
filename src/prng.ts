export type PRNGType = 'lcg';

export type Seed = number;
export type State = number;

export interface PsuedoRandomNumberGenerator {
    setSeed(seed?: Seed): void;
    getSeed(): Seed;
    setState(state?: State): void;
    getState(): State;
    reset(): void;
    random(): number;
};

export interface PRNGSettings {
    seed?: Seed;
    state?: number;
};

// wikipedia pages used as reference for various types of prng
// https://en.wikipedia.org/wiki/List_of_random_number_generators
// https://en.wikipedia.org/wiki/Pseudorandom_number_generator

// list of prime numbers if needed
// https://en.wikipedia.org/wiki/List_of_prime_numbers

// Linear Congruential Generator (LCG)
// https://en.wikipedia.org/wiki/Linear_congruential_generator

export interface LCGSettings extends PRNGSettings {
    modulus?: number;
    multiplier?: number;
    increment?: number;
};

export class LCG implements PsuedoRandomNumberGenerator {
    private seed: Seed=0;
    private state: State=0;

    private modulus: number;
    private multiplier: number;
    private increment: number;

    // TODO: switch to m=2^64?
    // modulus m=2^32, multiplier a=2891336453, increment c=7, based on [10] L'Ecuyer, Pierre (January 1999) paper
    constructor(settings: LCGSettings={}) {
        const {
            seed, 
            state, 
            modulus, 
            multiplier, 
            increment
        }: LCGSettings = {...{
            modulus: 4294967296,
            multiplier: 2891336453,
            increment: 7
        }, ...settings};

        if (modulus <= 0) throw Error("LCG modulus must be greater than 0.");
        if (multiplier <= 0) throw Error("LCG multiplier must be greater than 0.");
        if (multiplier >= modulus) throw Error("LCG multiplier must be less than modulus.");
        if (increment < 0) throw Error("LCG increment must be equal to or greater than 0.");
        if (increment >= modulus) throw Error("LCG increment must be less than modulus.");

        this.modulus = modulus;
        this.multiplier = multiplier;
        this.increment = increment;
        
        this.setSeed(seed);
        this.setState(state);
    }

    setSeed(seed?: Seed) {
        this.seed = (seed ?? Date.now()) % this.modulus;
    }

    getSeed() {
        return this.seed;
    }

    setState(state?: State) {
        this.state = (state ?? this.seed) % this.modulus;
    }

    getState() {
        return this.state;
    }

    reset() {
        this.state = this.seed;
    }

    random() {
        const result = this.state;

        this.state = (this.multiplier * this.state + this.increment) % this.modulus;

        return result / this.modulus;
    }
}

// https://en.wikipedia.org/wiki/Permuted_congruential_generator
// export class PCG implements PsuedoRandomNumberGenerator {}

// https://en.wikipedia.org/wiki/Xorshift
// export class Xorshift implements PsuedoRandomNumberGenerator {}

// https://en.wikipedia.org/wiki/Linear-feedback_shift_register
// export class LFSR implements PsuedoRandomNumberGenerator {}

// https://en.wikipedia.org/wiki/Mersenne_Twister
// export class MersenneTwister implements PsuedoRandomNumberGenerator {}

// https://en.wikipedia.org/wiki/Well_equidistributed_long-period_linear
// export class WELL implements PsuedoRandomNumberGenerator {}

export const PRNG_GENERATORS: Record<PRNGType, (settings?: LCGSettings) => PsuedoRandomNumberGenerator> = {
    'lcg': (settings: LCGSettings={}) => { return new LCG(settings) }
}
import { LCG } from "../prng.ts";

describe('LCG', () => {
    it('throws an error when recieving a modulus less than or equal to 0', () => {
        expect.assertions(1);

        try {
            new LCG({modulus: 0});
        } catch(err: any) {
            expect(err.message).toEqual("LCG modulus must be greater than 0.");
        }
    });

    it('throws an error when recieving a multiplier less than or equal to 0', () => {
        expect.assertions(1);

        try {
            new LCG({multiplier: 0});
        } catch(err: any) {
            expect(err.message).toEqual("LCG multiplier must be greater than 0.");
        }
    });

    it('throws an error when recieving a multiplier greater than or equal to modulus', () => {
        expect.assertions(1);

        try {
            new LCG({modulus: 2, multiplier: 2});
        } catch(err: any) {
            expect(err.message).toEqual("LCG multiplier must be less than modulus.");
        }
    });

    it('throws an error when recieving a incrementer less than 0', () => {
        expect.assertions(1);

        try {
            new LCG({increment: -1});
        } catch(err: any) {
            expect(err.message).toEqual("LCG increment must be equal to or greater than 0.");
        }
    });

    it('throws an error when recieving a incrementer greater than or equal to modulus', () => {
        expect.assertions(1);

        try {
            new LCG({modulus: 2, multiplier: 1, increment: 2});
        } catch(err: any) {
            expect(err.message).toEqual("LCG increment must be less than modulus.");
        }
    });
});
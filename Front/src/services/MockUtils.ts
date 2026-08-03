export default class MockUtils {
    private static readonly NUMBERS = '0123456789';
    private static readonly UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    private static readonly LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
    /*
        Mulberry32 from DeepSeek, only for testing
    */
    private static randSeeded(seed: number): number {
        if (seed < 1.0) { seed *= 1971.173; }
        seed |= 0;
        seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    private static combineSeeds(seed0: number, seed1: number): number {
        let state: number = seed0 << 13;
        state ^= seed1 >> 17;
        state ^= state << 5;
        return state;
    }
    private static stringToSeed(str: string): number {
        let seed: number = 0;
        for (let i = 0; i < str.length; i++) {
            seed += str.charCodeAt(i) << i;
        }
        return seed;
    }
    private static seedToString(seed: number, chars: string, size: number): string {
        let rand: number = seed;
        let result: string = "";
        for (let i = 0; i < size; i++) {
            rand = this.randSeeded(rand);
            result += chars.charAt(Math.floor(rand * chars.length));
        }
        return result;
    }
    public static randInt(rand: number, min: number, max: number): number {
        return Math.floor(rand * (max - min + 1)) + min;
    }
    public static genId(): string {
        const size: number = 32;
        const chars = this.NUMBERS + this.UPPERCASE + this.LOWERCASE;
        const seed = Math.random();
        return this.seedToString(seed, chars, size);
    }
    public static genUserName(id: string): string {
        let seed: number = this.stringToSeed(id);
        seed = this.combineSeeds(seed, 190191);

        const size: number = this.randInt(this.randSeeded(seed), 10, 20);
        const chars = this.UPPERCASE + this.LOWERCASE;
        return this.seedToString(seed, chars, size);
    }
    public static genVideoTitle(id: string): string {
        let seed: number = this.stringToSeed(id);
        seed = this.combineSeeds(seed, 1621);

        const size: number = this.randInt(this.randSeeded(seed), 20, 35);
        const chars = this.UPPERCASE + this.LOWERCASE;
        return this.seedToString(seed, chars, size);
    }
    public static genVideoDuration(id: string): Date {
        let seed: number = this.stringToSeed(id);
        seed = this.combineSeeds(seed, -1298);

        return new Date(this.randInt(this.randSeeded(seed), 1, 100) * 1000000);
    }
    public static genCommentText(id: string): string {
        let seed: number = this.stringToSeed(id);
        seed = this.combineSeeds(seed, 1557621);

        const size: number = this.randInt(this.randSeeded(seed), 10, 80);
        const chars = this.UPPERCASE + this.LOWERCASE;
        return this.seedToString(seed, chars, size);
    }
    public static genCommentDate(id: string): Date {
        let seed: number = this.stringToSeed(id);
        seed = this.combineSeeds(seed, -1222798);

        return new Date(
            2026,
            this.randInt(this.randSeeded(seed), 1, 12),
            this.randInt(this.randSeeded(seed), 1, 28),
            this.randInt(this.randSeeded(seed), 1, 23),
            this.randInt(this.randSeeded(seed), 1, 59),
            this.randInt(this.randSeeded(seed), 1, 59));
    }
    public static async delay(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    public static async randDelay(): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, this.randInt(Math.random(), 200, 2000)));
    }
}
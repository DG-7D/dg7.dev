/**
 * tweetParams.ts — deobfuscated from webpack module 22675 of
 * https://platform.twitter.com/embed/embed.Tweet.70198ef24afe05adbecf.js.
 *
 * The original module is obfuscated with a base64+RC4 string decoder and thin
 * wrapper functions, per-function operator dispatch tables, and control-flow
 * flattening full of dead branches. This file reduces every function
 * (S, w, j, _ and the inner D/M/G/K) to its live code path, inlining the
 * global aliases the decoder exposed (Number, Math, toString(36), the token
 * cleaner) and restoring the original single-letter local names.
 *
 * S   — seed the tweet id into one integer (hash over charCodes, then E^(E>>>9)).
 * w   — splitmix32 closure seeded by S(id); yields floats in [0,1).
 * j   — maps e into [t,n], keeping 2 decimals unless r is truthy.
 * _   — builds the signature params: j(M(),4,10) pairs of
 *       <6-char base36 name> : <reversed-digit value in base36>.
 *
 * Usage:
 *   const qs = getTweetParams("20");
 *   fetch(`https://cdn.syndication.twimg.com/tweet-result?${qs}`, {
 *     headers: { Origin: "https://platform.twitter.com" },
 *   });
 */

function S(e: string): number {
    let E = 9, O = 0;
    while (O < e.length) {
        E = Math.imul(E ^ e.charCodeAt(O++), Math.pow(9, 9));
    }
    return E ^ (E >>> 9);
}

function w(e: number): () => number {
    return function () {
        let h = e += 1831565813;
        h = Math.imul(h ^ (h >>> 15), h | 1);
        h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
        return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
    };
}

function j(e: number, t: number, n: number, r?: number): number {
    const d = (e * (n - t)) / 255 + t;
    return r ? Math.floor(d) : Number(d.toFixed(2));
}

function _(e: string): Record<string, string> {
    let t = "";
    const D = w(S(e));
    const M = (): number => Math.floor(D() * 256);
    const G = (e: number): string => D().toString(36).slice(2, e);
    function K(): string {
        const d = String(Number(e) * M()).slice(-j(M(), 7, 15)).split("e")[0] || "-1";
        return (Number(d.split("").reverse().join("").replace(/0/g, "")) * Math.PI).toString(36).replace(".", "8");
    }
    const F: Record<string, string> = {};
    for (let B = 0; B < j(M(), 4, 10); B++) {
        F[t + G(8)] = K();
    }
    return F;
}

export function generateSearchParams(id: string): URLSearchParams {
    return new URLSearchParams({
        id,
        token: (Number(id) / 1e15 * Math.PI).toString(36).replace(/(0+|\.)/g, ""),
        ..._(id),
    });
}

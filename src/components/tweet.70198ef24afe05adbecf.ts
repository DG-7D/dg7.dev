// https://platform.twitter.com/embed/embed.Tweet.70198ef24afe05adbecf.js

function S(e: string) {
    for (var E = 9, O = 0; O < e.length;) {
        E = Math.imul(E ^ e.charCodeAt(O++), Math.pow(9, 9));
    }
    return E ^ (E >>> 9);
}

function w(e: number) {
    return function () {
        var h = (e += 1831565813);
        h = Math.imul(h ^ (h >>> 15), h | 1);
        h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
        return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
    };
}

var j = function (e: number, t: number, n: number, r?: boolean) {
    var d = (e * (n - t)) / (255 - 0) + t;
    return r ? Math.floor(d) : Number(d.toFixed(2));
};

function _(e: string, t?: string) {
    if (t === void 0) t = "";
    var D = w(S(e));
    var M = function () {
        return Math.floor(D() * 256);
    };
    var G = function (e: number) {
        return D().toString(36).slice(2, e);
    };
    function K() {
        var d =
            String(Number(e) * M())
                .slice(-j(M(), 7, 15))
                .split("e")[0] || "-1";
        return (Number(d.split("").reverse().join("").replace(/0/g, "")) * Math.PI)
            .toString(Math.pow(6, 2))
            .replace(".", "8");
    }
    var F: Record<string, string> = {};
    for (var B = 0; B < j(M(), 4, 10); B++) {
        F[t + G(8)] = K();
    }
    return F;
}

export function generateSearchParams(id: string): URLSearchParams {
    var token = ((Number(id) / 1e15) * Math.PI)
        .toString(Math.pow(6, 2))
        .replace(/(0+|\.)/g, "");
    return new URLSearchParams({id, token, ..._(id)});
}

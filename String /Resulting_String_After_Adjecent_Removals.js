/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const res = [];
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (res.length > 0) {
            const d = Math.abs(res[res.length - 1].charCodeAt(0) - ch.charCodeAt(0));
            if (d === 1 || d === 25) {
                res.pop();
                continue;
            }
        }
        res.push(ch);
    }
    return res.join("");
};

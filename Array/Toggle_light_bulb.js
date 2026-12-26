/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let mp = new Map();
    for(let num of bulbs){
        mp.set(num,(mp.get(num)||0)+1);
    }
    let res = [];
    for(let [num,count] of mp){
        if(count%2!==0){
            res.push(num);
        }
    }
    return res.sort((a,b)=>a-b);
};

/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @returns {boolean}
 */

class Solution {
    checkPath(adj, u, v) {
        // code here
        let vis = new Array(v).fill(false);
        let q = [];
        q.push(u);
        vis[u]=true;
        while(q.length>0){
            let node = q.shift();
            for(let nbr of adj[node]){
                if(!vis[nbr]){
                    vis[nbr]=true;
                    q.push(nbr);
                }
                if(nbr===v){
                    return true;
                }
            }
        }
        return false;
    }
}

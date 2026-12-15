/**
 * @param {number[][]} adj
 * @param {number} x
 * @return {number}
 */

class Solution {
    nodeLevel(adj, x) {
        // code here
        let v = adj.length;
        let vis = new Array(v).fill(false);
        let level = new Array(v).fill(-1);
        vis[0]=true;
        level[0]=0;
        let q = [0];
        let front=0;
        while(front<q.length){
            let node=q[front++];
            for(let nbr of adj[node]){
                if(!vis[nbr]){
                    vis[nbr]=true;
                    level[nbr]=level[node]+1;
                    q.push(nbr);
                }
            }
        }
        return level[x];
    }
}

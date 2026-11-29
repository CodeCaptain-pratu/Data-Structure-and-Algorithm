/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @returns {number}
 */

class Solution {
    minEdges(adj, u, v) {
        // code here
        let vis = new Array(v + 1).fill(false);
        let q = [];
        q.push([u, 0]);
        vis[u] = true;
        let front = 0;
        while (front < q.length) {
            let node = q[front][0];
            let edge = q[front][1];
            front++;
            for (let nbr of adj[node]) {
                if (nbr === v) {
                    return edge + 1;
                }
                if (!vis[nbr]) {
                    vis[nbr] = true;
                    q.push([nbr, edge + 1]);
                }
            }
        }
        return -1;
    }
}

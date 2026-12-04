/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
    iscycle(u,adj,vis,inrec){
        vis[u]=true;
        inrec[u]=true;
        for(let nbr of adj[u]){
            if(!vis[nbr] && this.iscycle(nbr,
            adj,vis,inrec)){
                return true;
            }else if(inrec[nbr]){
                return true;
            }
        }
        inrec[u]=false;
        return false;
    }
    isCyclic(adj) {
        // code here
        let v = adj.length;
        let vis = new Array(v).fill(false);
        let inrec = new Array(v).fill(false);
        for(let i=0;i<v;i++){
            if(!vis[i] && this.iscycle(i,adj,
            vis,inrec)){
                return true;
            }
        }
        return false;
    }
}

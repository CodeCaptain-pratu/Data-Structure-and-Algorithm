/**
 * @param {number[][][]} adj
 * @return {number[]}
 */

class Solution {
    primMST(adj) {
        // code here
        let V = adj.length;
        let vis = new Array(V).fill(false);
        let pq=[[0,0]];
        let sum=0;
        while(pq.length>0){
            pq.sort((a,b)=>a[0]-b[0]);
            let [wt,node]=pq.shift();
            if(vis[node]){
                continue;
            }
            vis[node]=true;
            sum+=wt;
            for(let [nbr,wgt] of adj[node]){
                if(!vis[nbr]){
                    pq.push([wgt,nbr]);    
                }
            }
        }
        return sum;
    }
}

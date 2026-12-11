/**
 * @param {number} V
 * @param {number[][]} edges
 * @returns {number}
 */

class Solution {
    bfs(adj, source){
        let q=[];
        q.push(source);
        let vist=new Set();
        vist.add(source);
        let dist=0;
        let farthest;
        while(q.length>0){
            let size=q.length;
            while(size--){
                let curr=q.shift();
                farthest=curr;
                for(let nbr of adj[curr]
                || []){
                    if(!vist.has(nbr)){
                        vist.add(nbr);
                        q.push(nbr);
                    }
                }
            }
            if(q.length>0){
                dist++;
            }
        }
        return [farthest,dist];
    }
    diameter(V, edges) {
        // Code here
       let adj={};
       for(let [u,v] of edges){
           if(!adj[u]){
               adj[u]=[];
           }
           if(!adj[v]){
               adj[v]=[];
           }
           adj[u].push(v);
           adj[v].push(u);
       }
       let [farthest]=this.bfs(adj,0);
       let [another,diameter]=this.bfs(adj,
       farthest);
       return diameter;
    }
}

/**
 * @param {number} V
 * @param {number[][]} edges
 * @returns {boolean}
 */

class Solution {
    isTree(V, edges) {
        // code here
        let adj = Array.from({length:V},()=>[]);
        for(let [u,v] of edges){
            adj[u].push(v);
            adj[v].push(u);
        }
        let vis = new Array(V).fill(false);
        let hascycle = false;
        function dfs(node,parent){
            vis[node]=true;
            for(let nbr of adj[node]){
                if(!vis[nbr]){
                    dfs(nbr,node);
                }else if(nbr!==parent){
                    hascycle=true;
                    return;
                }
                if(hascycle){
                    return false;
                }
            }
        }
        dfs(0,-1);
        if(hascycle){
            return false;
        }
        for(let i=0;i<V;i++){
            if(!vis[i]){
                return false;
            }
        }
        return true;
    }
}

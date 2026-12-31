/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let n = edges.length+1
    let adj = Array.from({length:n+1},()=>[]);
    for(let [u,v] of edges){
        adj[u].push(v);
        adj[v].push(u);
    }
    for(let node = 1; node<=n; node++){
        if(adj[node].length===n-1){
            return node;
        }
    }
};

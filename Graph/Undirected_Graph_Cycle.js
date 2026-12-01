
// User function Template for javascript

/**
 * @param {number} V
 * @param {number[][]} adj
 * @returns {boolean}
 */
class Solution {
    isCycleBFS(graph,visited,node){
        let q=[];
        q.push([node,-1]);
        visited[node]=true;
        while(q.length>0){
            let [curr,parent]=q.shift();
            for(let nbr of graph[curr]){
                if(!visited[nbr]){
                    q.push([nbr,curr]);
                    visited[nbr]=true;
                }else if(nbr!==parent){
                    return true;
                }
            }
        }
        return false;
        
    }
    createList(edges,v){
        let graph=new Array(v).fill().map(
            ()=>[]);
        for(let [u,v] of edges){
            graph[u].push(v);
            graph[v].push(u);
        }
        return graph;
    }
    isCycle(V, edges) {
        //using  BFS 
        let graph=this.createList(edges,V);
        let visited=
        new Array(V).fill(false);
        for(let i=0;i<V;i++){
            if(!visited[i] &&
            this.isCycleBFS(graph,visited,i)){
                return true;
            }
        }
        return false;
        
    }
}

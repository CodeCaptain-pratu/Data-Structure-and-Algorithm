/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    longestCycle(adj) {
        // code here
        let v = adj.length;
        let vis=new Array(v).fill(0);
        let ans = -1;
        for(let i=0;i<v;i++){
            if(vis[i]===0){
                let curr=i
                let path=[];
                while(curr!==-1 && vis[curr]===0){
                    vis[curr]=1;
                    path.push(curr);
                    if(adj[curr].length===0){
                        curr=-1;
                    }else{
                        curr=adj[curr][0]
                    }
                }
                if(curr!==-1 && vis[curr]===1){
                    let len = 0;
                    let found = false;
                    for(let node of path){
                        if(curr===node){
                            found=true;
                        }
                        if(found){
                            len++;
                        }
                    }
                    ans=Math.max(ans,len);
                }
                for(let node of path){
                    vis[node]=2;
                }
            }
        }
        return ans;
    }
}

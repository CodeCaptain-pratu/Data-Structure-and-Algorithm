/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
    let m=land.length;
    let n=land[0].length;
    let ans=[];
    let directions = [[0,1],[1,0],[0,-1],[-1,0]];
    for(let i=0;i<m;i++){
        for(let j=0;j<n;j++){
            if(land[i][j]===1){
                land[i][j]=0;
                let minrow=i;
                let mincol=j;
                let maxrow=i;
                let maxcol=j;
                let front=0;
                let q=[[i,j]];
                while(front<q.length){
                    let [r,c]=q[front++];
                    minrow=Math.min(minrow,r);
                    mincol=Math.min(mincol,c);
                    maxrow=Math.max(maxrow,r);
                    maxcol=Math.max(maxcol,c);
                    for(let [x,y] of directions){
                        let nr=r+x;
                        let nc=c+y;
                        if(nr>=0 && nr<m && nc>=0 && nc<n && land[nr][nc]===1){
                            q.push([nr,nc]);
                            land[nr][nc]=0;
                        }
                    }
                }
                ans.push([minrow,mincol,maxrow,maxcol]);
            }
        }
    }
    return ans;
};

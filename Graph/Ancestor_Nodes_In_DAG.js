
class Solution {
    getAncestors(V, adj) {
        let ans = Array.from({length: V}, () => []);

        for (let i = 0; i < V; i++) {
            let vis = new Array(V).fill(false);

            this.dfs(i, i, adj, vis, ans);
        }

        for (let arr of ans) {
            arr.sort((a, b) => a - b);
        }

        return ans;
    }

    dfs(src, node, adj, vis, ans) {
        vis[node] = true;

        for (let nbr of adj[node]) {
            if (!vis[nbr]) {
                vis[nbr] = true;
                ans[nbr].push(src);

                this.dfs(src, nbr, adj, vis, ans);
            }
        }
    }
}

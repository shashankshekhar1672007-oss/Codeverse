const { build } = require("./build");

module.exports = build(
  "graphbound-kingdom",
  [
    {
      title: "Connected Warp Clusters",
      treasure: "Component Counter Core",
      intro: "Count isolated planetary warp clusters across an undirected star network.",
      statement: "Given N vertices (1..N) and M undirected edges, print the number of connected components.",
      input: "First line: N and M. Next M lines: u and v.",
      output: "One integer: count of connected components.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000.",
      samples: [
        ["5 3\n1 2\n2 3\n4 5\n", "2", "{1,2,3} and {4,5} form 2 components."],
        ["4 0\n", "4", "4 isolated vertices."],
      ],
      hidden: [
        ["3 3\n1 2\n2 3\n3 1\n", "1"],
        ["1 0\n", "1"],
        ["6 3\n1 2\n3 4\n5 6\n", "3"],
      ],
      hints: [
        "Use DSU (Union-Find) or iterate u = 1..N running BFS on unvisited nodes.",
        "Count each newly launched component.",
        "O(N + M) total.",
      ],
      editorial: "Disjoint Set Union or BFS/DFS over 1..N counts components cleanly in O(N + M).",
      time: "O(N + M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<int>p(n+1); iota(p.begin(),p.end(),0);
function<int(int)> f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};
int comp=n; while(m--){int u,v;cin>>u>>v; u=f(u);v=f(v); if(u!=v){p[u]=v;comp--;}} cout<<comp;`,
      java: String.raw`int n=integer(),m=integer(); int[] p=new int[n+1]; for(int i=1;i<=n;i++)p[i]=i; int comp=n;
while(m-->0){int u=integer(),v=integer(); while(p[u]!=u){p[u]=p[p[u]];u=p[u];} while(p[v]!=v){p[v]=p[p[v]];v=p[v];} if(u!=v){p[u]=v;comp--;}}
System.out.print(comp);`,
      py: String.raw`n=I(); m=I(); p=list(range(n+1)); comp=n
def find(x):
    while p[x]!=x: p[x]=p[p[x]]; x=p[x]
    return x
for _ in range(m):
    u=find(I()); v=find(I())
    if u!=v: p[u]=v; comp-=1
print(comp)`,
    },
    {
      title: "Bipartite Relay Check",
      treasure: "Two-Color Phase Detector",
      intro: "Check whether warp nodes can be partitioned into two teams so every relay lane links nodes on opposite teams.",
      statement: "Given N nodes (1..N) and M undirected edges (possibly disconnected), print YES if the graph is 2-colorable (bipartite) and NO otherwise.",
      input: "First line: N and M. Next M lines: u and v.",
      output: "YES or NO.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000.",
      samples: [
        ["4 4\n1 2\n2 3\n3 4\n4 1\n", "YES", "4-cycle alternates teams 0,1,0,1."],
        ["3 3\n1 2\n2 3\n3 1\n", "NO", "3-cycle contains an odd-length cycle."],
      ],
      hidden: [
        ["5 0\n", "YES"],
        ["2 2\n1 2\n2 1\n", "YES"],
        ["4 5\n1 2\n2 3\n3 4\n4 1\n1 3\n", "NO"],
      ],
      hints: [
        "Run BFS coloring across every unvisited node s = 1..N (since graph may be disconnected).",
        "Assign color 0 to root and 1 - color[u] to unvisited neighbors.",
        "If an edge connects same-colored endpoints, output NO.",
      ],
      editorial: "Multi-component BFS 2-coloring detects odd cycles in O(N + M).",
      time: "O(N + M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<int>>g(n+1);
while(m--){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>col(n+1,-1);
for(int s=1;s<=n;s++)if(col[s]==-1){queue<int>q;q.push(s);col[s]=0;
while(!q.empty()){int u=q.front();q.pop();for(int v:g[u]){if(col[v]==-1){col[v]=1-col[u];q.push(v);}else if(col[v]==col[u]){cout<<"NO";return 0;}}}}
cout<<"YES";`,
      java: String.raw`int n=integer(),m=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
while(m-->0){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] col=new int[n+1]; Arrays.fill(col,-1);
for(int s=1;s<=n;s++)if(col[s]==-1){Queue<Integer> q=new ArrayDeque<>(); q.add(s); col[s]=0;
while(!q.isEmpty()){int u=q.poll(); for(int v:g[u]){if(col[v]==-1){col[v]=1-col[u];q.add(v);}else if(col[v]==col[u]){System.out.print("NO");return;}}}}
System.out.print("YES");`,
      py: String.raw`from collections import deque
n=I(); m=I(); g=[[] for _ in range(n+1)]
for _ in range(m): u=I(); v=I(); g[u].append(v); g[v].append(u)
col=[-1]*(n+1); ok=True
for s in range(1,n+1):
    if col[s]==-1:
        col[s]=0; q=deque([s])
        while q and ok:
            u=q.popleft()
            for v in g[u]:
                if col[v]==-1: col[v]=1-col[u]; q.append(v)
                elif col[v]==col[u]: ok=False; break
print("YES" if ok else "NO")`,
    },
    {
      title: "Unweighted Shortest Warp Hops",
      treasure: "Minimum Hop Compass",
      intro: "Compute minimum warp hops from node 1 to every destination 1..N (or -1 if unreachable).",
      statement: "Given N nodes (1..N) and M undirected unweighted edges, output N space-separated integers: shortest hop distance from node 1 to node i (0 for node 1, -1 if unreachable).",
      input: "First line: N and M. Next M lines: u and v.",
      output: "N space-separated integers.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000.",
      samples: [
        ["5 4\n1 2\n2 3\n1 4\n4 5\n", "0 1 2 1 2", "1->4->5 reaches 5 in 2 hops."],
        ["3 1\n1 2\n", "0 1 -1", "Node 3 is unreachable."],
      ],
      hidden: [
        ["1 0\n", "0"],
        ["4 4\n1 2\n2 3\n3 4\n1 4\n", "0 1 2 1"],
        ["4 1\n2 3\n", "0 -1 -1 -1"],
      ],
      hints: [
        "Initialize dist[1..N] = -1, set dist[1] = 0, and push 1 into FIFO queue.",
        "Relax unvisited neighbors setting dist[v] = dist[u] + 1.",
        "Print dist[1..N].",
      ],
      editorial: "Standard single-source BFS finds unweighted shortest hop counts in O(N + M).",
      time: "O(N + M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<int>>g(n+1);
while(m--){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>d(n+1,-1); queue<int>q; d[1]=0; q.push(1);
while(!q.empty()){int u=q.front();q.pop();for(int v:g[u])if(d[v]==-1){d[v]=d[u]+1;q.push(v);}}
for(int i=1;i<=n;i++){if(i>1)cout<<' ';cout<<d[i];}`,
      java: String.raw`int n=integer(),m=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
while(m-->0){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] d=new int[n+1]; Arrays.fill(d,-1); Queue<Integer> q=new ArrayDeque<>(); d[1]=0; q.add(1);
while(!q.isEmpty()){int u=q.poll();for(int v:g[u])if(d[v]==-1){d[v]=d[u]+1;q.add(v);}}
StringBuilder sb=new StringBuilder(); for(int i=1;i<=n;i++){if(i>1)sb.append(' ');sb.append(d[i]);} System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); m=I(); g=[[] for _ in range(n+1)]
for _ in range(m): u=I(); v=I(); g[u].append(v); g[v].append(u)
d=[-1]*(n+1); d[1]=0; q=deque([1])
while q:
    u=q.popleft()
    for v in g[u]:
        if d[v]==-1: d[v]=d[u]+1; q.append(v)
print(' '.join(map(str,d[1:])))`,
    },
    {
      title: "Undirected Cycle Detector",
      treasure: "DSU Loop Sensor",
      intro: "Detect whether any closed loop exists in an undirected graph.",
      statement: "Given N nodes (1..N) and M undirected simple edges, print YES if any cycle exists and NO if it is a forest.",
      input: "First line: N and M. Next M lines: u and v.",
      output: "YES or NO.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000; no self-loops or parallel edges.",
      samples: [
        ["4 4\n1 2\n2 3\n3 4\n4 1\n", "YES", "Closed 4-cycle exists."],
        ["4 3\n1 2\n2 3\n3 4\n", "NO", "Acyclic tree."],
      ],
      hidden: [
        ["3 0\n", "NO"],
        ["3 3\n1 2\n2 3\n1 3\n", "YES"],
        ["5 3\n1 2\n3 4\n4 5\n", "NO"],
      ],
      hints: [
        "Walk edges (u, v) using Union-Find.",
        "If find(u) == find(v) BEFORE union, adding this edge closes a cycle!",
        "Otherwise union u and v.",
      ],
      editorial: "DSU checks undirected cycle formation in near-constant time per edge in O(N + M alpha(N)).",
      time: "O(N + M alpha(N))",
      space: "O(N)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<int>p(n+1); iota(p.begin(),p.end(),0);
function<int(int)> f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};
while(m--){int u,v;cin>>u>>v; u=f(u);v=f(v); if(u==v){cout<<"YES";return 0;} p[u]=v;} cout<<"NO";`,
      java: String.raw`int n=integer(),m=integer(); int[] p=new int[n+1]; for(int i=1;i<=n;i++)p[i]=i;
while(m-->0){int u=integer(),v=integer(); while(p[u]!=u){p[u]=p[p[u]];u=p[u];} while(p[v]!=v){p[v]=p[p[v]];v=p[v];} if(u==v){System.out.print("YES");return;} p[u]=v;}
System.out.print("NO");`,
      py: String.raw`n=I(); m=I(); p=list(range(n+1)); cyc=False
def find(x):
    while p[x]!=x: p[x]=p[p[x]]; x=p[x]
    return x
for _ in range(m):
    u=find(I()); v=find(I())
    if u==v: cyc=True
    else: p[u]=v
print("YES" if cyc else "NO")`,
    },
    {
      title: "Directed Graph Cycle Check",
      treasure: "Kahn Indegree Sensor",
      intro: "Verify whether a directed dependency graph contains any directed cycle.",
      statement: "Given N nodes (1..N) and M directed edges u -> v, print YES if any directed cycle exists and NO if the graph is a DAG.",
      input: "First line: N and M. Next M lines: u v.",
      output: "YES or NO.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000.",
      samples: [
        ["3 3\n1 2\n2 3\n3 1\n", "YES", "1->2->3->1 is a directed cycle."],
        ["3 2\n1 2\n2 3\n", "NO", "Acyclic DAG."],
      ],
      hidden: [
        ["2 1\n1 1\n", "YES"],
        ["4 4\n1 2\n1 3\n2 4\n3 4\n", "NO"],
        ["4 4\n1 2\n2 3\n3 2\n3 4\n", "YES"],
      ],
      hints: [
        "Track incoming edge counts indeg[1..N].",
        "Run Kahn's topological BFS starting from all zero-indegree nodes.",
        "If processed node count < N, a directed cycle traps remaining nodes!",
      ],
      editorial: "Kahn's indegree peeling detects directed cycles cleanly in O(N + M) without recursion.",
      time: "O(N + M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<int>>g(n+1); vector<int>ind(n+1,0);
while(m--){int u,v;cin>>u>>v;g[u].push_back(v);ind[v]++;}
queue<int>q; for(int i=1;i<=n;i++)if(!ind[i])q.push(i); int seen=0;
while(!q.empty()){int u=q.front();q.pop();seen++;for(int v:g[u])if(--ind[v]==0)q.push(v);}
cout<<(seen<n?"YES":"NO");`,
      java: String.raw`int n=integer(),m=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>(); int[] ind=new int[n+1];
while(m-->0){int u=integer(),v=integer();g[u].add(v);ind[v]++;}
Queue<Integer> q=new ArrayDeque<>(); for(int i=1;i<=n;i++)if(ind[i]==0)q.add(i); int seen=0;
while(!q.isEmpty()){int u=q.poll();seen++;for(int v:g[u])if(--ind[v]==0)q.add(v);}
System.out.print(seen<n?"YES":"NO");`,
      py: String.raw`from collections import deque
n=I(); m=I(); g=[[] for _ in range(n+1)]; ind=[0]*(n+1)
for _ in range(m): u=I(); v=I(); g[u].append(v); ind[v]+=1
q=deque(i for i in range(1,n+1) if ind[i]==0); seen=0
while q:
    u=q.popleft(); seen+=1
    for v in g[u]:
        ind[v]-=1
        if ind[v]==0: q.append(v)
print("YES" if seen<n else "NO")`,
    },
    {
      title: "Smallest Topological Sequence",
      treasure: "Min-Heap Kahn Sorter",
      intro: "Emit the lexicographically smallest valid topological ordering of tasks 1..N (or IMPOSSIBLE if a cycle exists).",
      statement: "Given N tasks (1..N) and M prerequisite edges u -> v (u must finish before v), print the lexicographically smallest valid ordering, or IMPOSSIBLE.",
      input: "First line: N and M. Next M lines: u v.",
      output: "Space-separated N integers, or IMPOSSIBLE.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000.",
      samples: [
        ["4 2\n2 4\n1 3\n", "1 2 3 4", "Smallest zero-indegree node pops at every step."],
        ["2 2\n1 2\n2 1\n", "IMPOSSIBLE", "Cycle blocks scheduling."],
      ],
      hidden: [
        ["3 2\n3 1\n2 1\n", "2 3 1"],
        ["1 0\n", "1"],
        ["4 3\n4 3\n3 2\n2 1\n", "4 3 2 1"],
      ],
      hints: [
        "Replace FIFO queue in Kahn's algorithm with a min-priority queue (min-heap)!",
        "At each step pop the smallest node ID with indegree 0.",
        "If output size < N, emit IMPOSSIBLE.",
      ],
      editorial: "Min-heap Kahn's algorithm guarantees lexicographically smallest topological sort in O((N + M) log N).",
      time: "O((N + M) log N)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<int>>g(n+1); vector<int>ind(n+1,0),ord;
while(m--){int u,v;cin>>u>>v;g[u].push_back(v);ind[v]++;}
priority_queue<int,vector<int>,greater<int>> pq; for(int i=1;i<=n;i++)if(!ind[i])pq.push(i);
while(!pq.empty()){int u=pq.top();pq.pop();ord.push_back(u);for(int v:g[u])if(--ind[v]==0)pq.push(v);}
if((int)ord.size()<n)cout<<"IMPOSSIBLE"; else for(int i=0;i<n;i++){if(i)cout<<' ';cout<<ord[i];}`,
      java: String.raw`int n=integer(),m=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>(); int[] ind=new int[n+1];
while(m-->0){int u=integer(),v=integer();g[u].add(v);ind[v]++;}
PriorityQueue<Integer> pq=new PriorityQueue<>(); for(int i=1;i<=n;i++)if(ind[i]==0)pq.add(i);
StringBuilder sb=new StringBuilder(); int cnt=0;
while(!pq.isEmpty()){int u=pq.poll(); if(cnt++>0)sb.append(' '); sb.append(u); for(int v:g[u])if(--ind[v]==0)pq.add(v);}
System.out.print(cnt<n?"IMPOSSIBLE":sb.toString());`,
      py: String.raw`import heapq
n=I(); m=I(); g=[[] for _ in range(n+1)]; ind=[0]*(n+1)
for _ in range(m): u=I(); v=I(); g[u].append(v); ind[v]+=1
pq=[i for i in range(1,n+1) if ind[i]==0]; heapq.heapify(pq); ord_=[]
while pq:
    u=heapq.heappop(pq); ord_.append(str(u))
    for v in g[u]:
        ind[v]-=1
        if ind[v]==0: heapq.heappush(pq,v)
print("IMPOSSIBLE" if len(ord_)<n else ' '.join(ord_))`,
    },
    {
      title: "Minimum Spanning Warp Backbone",
      treasure: "Kruskal MST Relay",
      intro: "Connect all N star hubs using minimum total link cost across candidate weighted undirected warp cables.",
      statement: "Given N nodes (1..N) and M weighted undirected edges (u, v, w), compute total weight of a Minimum Spanning Tree, or -1 if disconnected.",
      input: "First line: N and M. Next M lines: u, v, w.",
      output: "One integer: MST total weight or -1.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000; 0 <= w <= 10^9.",
      samples: [
        ["4 5\n1 2 10\n1 3 6\n1 4 5\n2 4 15\n3 4 4\n", "19", "Edges (3,4)=4, (1,4)=5, (1,2)=10 sum to 19."],
        ["3 1\n1 2 5\n", "-1", "Node 3 cannot connect."],
      ],
      hidden: [
        ["1 0\n", "0"],
        ["3 3\n1 2 1\n2 3 2\n1 3 3\n", "3"],
        ["4 3\n1 2 100\n2 3 200\n3 4 300\n", "600"],
      ],
      hints: [
        "Sort edges ascending by weight w.",
        "Use DSU to add edge (u, v) whenever find(u) != find(v).",
        "Check pickedEdges == N - 1 before emitting total weight.",
      ],
      editorial: "Kruskal's greedy edge sort + Union-Find constructs an MST in O(M log M) time.",
      time: "O(M log M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<array<long long,3>>e(m); for(auto&x:e)cin>>x[1]>>x[2]>>x[0];
sort(e.begin(),e.end()); vector<int>p(n+1); iota(p.begin(),p.end(),0);
function<int(int)> f=[&](int x){return p[x]==x?x:p[x]=f(p[x]);};
long long tot=0; int used=0;
for(auto[w,u,v]:e){u=f(u);v=f(v);if(u!=v){p[u]=v;tot+=w;used++;}}
cout<<(used==n-1?tot:-1);`,
      java: String.raw`int n=integer(),m=integer(); long[][] e=new long[m][3];
for(int i=0;i<m;i++){e[i][0]=num();e[i][1]=num();e[i][2]=num();}
Arrays.sort(e,(x,y)->Long.compare(x[2],y[2]));
int[] p=new int[n+1]; for(int i=1;i<=n;i++)p[i]=i; long tot=0; int used=0;
for(long[] ed:e){int u=(int)ed[0],v=(int)ed[1]; while(p[u]!=u){p[u]=p[p[u]];u=p[u];} while(p[v]!=v){p[v]=p[p[v]];v=p[v];} if(u!=v){p[u]=v;tot+=ed[2];used++;}}
System.out.print(used==n-1?tot:-1);`,
      py: String.raw`n=I(); m=I(); e=sorted(((I(),I(),I()) for _ in range(m)), key=lambda x:x[2])
p=list(range(n+1)); tot=used=0
def find(x):
    while p[x]!=x: p[x]=p[p[x]]; x=p[x]
    return x
for u,v,w in e:
    ru,rv=find(u),find(v)
    if ru!=rv: p[ru]=rv; tot+=w; used+=1
print(tot if used==n-1 else -1)`,
    },
    {
      title: "Asteroid Grid Islands",
      treasure: "Flood-Fill Sector Scanner",
      intro: "Count distinct orthogonally connected '1' landmass clusters inside an R x C binary orbital radar grid.",
      statement: "Given R, C and an R x C grid of '0' and '1', count 4-directionally connected components of '1'.",
      input: "First line: R and C. Next R lines: C-char string of 0/1.",
      output: "One integer: island count.",
      constraints: "1 <= R, C <= 400.",
      samples: [
        ["4 5\n11110\n11010\n11000\n00000\n", "1", "All land cells connect as 1 island."],
        ["4 5\n11000\n11000\n00100\n00011\n", "3", "Three disconnected islands."],
      ],
      hidden: [
        ["2 2\n00\n00\n", "0"],
        ["1 1\n1\n", "1"],
        ["3 3\n101\n010\n101\n", "5"],
      ],
      hints: [
        "Scan every grid cell (r, c).",
        "When grid[r][c] == '1', increment count and run iterative BFS/stack flood fill marking visited cells '0'.",
        "Check N/S/E/W bounds cleanly.",
      ],
      editorial: "Iterative BFS flood fill over 4 neighbors counts connected grid components in O(R * C).",
      time: "O(R * C)",
      space: "O(R * C)",
      cpp: String.raw`int r,c; cin>>r>>c; vector<string>g(r); for(auto&row:g)cin>>row;
int dr[4]={-1,1,0,0},dc[4]={0,0,-1,1},cnt=0;
for(int i=0;i<r;i++)for(int j=0;j<c;j++)if(g[i][j]=='1'){cnt++;queue<pair<int,int>>q;q.push({i,j});g[i][j]='0';
while(!q.empty()){auto[x,y]=q.front();q.pop();for(int d=0;d<4;d++){int nx=x+dr[d],ny=y+dc[d];if(nx>=0&&nx<r&&ny>=0&&ny<c&&g[nx][ny]=='1'){g[nx][ny]='0';q.push({nx,ny});}}}}
cout<<cnt;`,
      java: String.raw`int r=integer(),c=integer(); char[][] g=new char[r][]; for(int i=0;i<r;i++)g[i]=token().toCharArray();
int[] dr={-1,1,0,0},dc={0,0,-1,1}; int cnt=0;
for(int i=0;i<r;i++)for(int j=0;j<c;j++)if(g[i][j]=='1'){cnt++; Queue<int[]> q=new ArrayDeque<>(); q.add(new int[]{i,j}); g[i][j]='0';
while(!q.isEmpty()){int[] cur=q.poll(); for(int d=0;d<4;d++){int nx=cur[0]+dr[d],ny=cur[1]+dc[d]; if(nx>=0&&nx<r&&ny>=0&&ny<c&&g[nx][ny]=='1'){g[nx][ny]='0';q.add(new int[]{nx,ny});}}}}
System.out.print(cnt);`,
      py: String.raw`from collections import deque
r=I(); c=I(); g=[list(next(tokens).decode()) for _ in range(r)]; cnt=0
for i in range(r):
    for j in range(c):
        if g[i][j]=='1':
            cnt+=1; g[i][j]='0'; q=deque([(i,j)])
            while q:
                x,y=q.popleft()
                for nx,ny in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
                    if 0<=nx<r and 0<=ny<c and g[nx][ny]=='1': g[nx][ny]='0'; q.append((nx,ny))
print(cnt)`,
    },
    {
      title: "Multi-Source Signal Infection",
      treasure: "Wavefront Diffusion Timer",
      intro: "Every cell holds 0 (empty), 1 (unactivated relay), or 2 (active transmitter). Each minute every active cell activates 4-adjacent '1' cells. Report minutes until zero '1's remain (or -1).",
      statement: "Given R, C and R x C grid of 0/1/2 integers, find minimum minutes for all 1s to turn into 2s (0 if none exist, -1 if any 1 stays unreachable).",
      input: "First line: R and C. Next R lines: C integers in {0, 1, 2}.",
      output: "One integer: minimum minutes or -1.",
      constraints: "1 <= R, C <= 400.",
      samples: [
        ["3 3\n2 1 1\n1 1 0\n0 1 1\n", "4", "Spreads to corner (2,2) in 4 minutes."],
        ["3 3\n2 1 1\n0 1 1\n1 0 1\n", "-1", "Bottom-left relay (2,0) is isolated."],
      ],
      hidden: [
        ["1 2\n0 2\n", "0"],
        ["1 2\n0 1\n", "-1"],
        ["2 2\n2 1\n1 2\n", "1"],
      ],
      hints: [
        "Seed multi-source BFS queue simultaneously with ALL initial '2' cells and count initial '1' cells (fresh).",
        "Process BFS level by level (1 minute per wave), decrementing fresh on each conversion.",
        "Return minutes if fresh == 0 else -1.",
      ],
      editorial: "Multi-source BFS computes simultaneous grid activation waves in O(R * C).",
      time: "O(R * C)",
      space: "O(R * C)",
      cpp: String.raw`int r,c; cin>>r>>c; vector<vector<int>>g(r,vector<int>(c)); queue<pair<int,int>>q; int fresh=0;
for(int i=0;i<r;i++)for(int j=0;j<c;j++){cin>>g[i][j];if(g[i][j]==2)q.push({i,j});else if(g[i][j]==1)fresh++;}
int mins=0,dr[4]={-1,1,0,0},dc[4]={0,0,-1,1};
while(!q.empty()&&fresh>0){mins++; int sz=q.size(); while(sz--){auto[x,y]=q.front();q.pop();
for(int d=0;d<4;d++){int nx=x+dr[d],ny=y+dc[d]; if(nx>=0&&nx<r&&ny>=0&&ny<c&&g[nx][ny]==1){g[nx][ny]=2;fresh--;q.push({nx,ny});}}}}
cout<<(fresh==0?mins:-1);`,
      java: String.raw`int r=integer(),c=integer(); int[][] g=new int[r][c]; Queue<int[]> q=new ArrayDeque<>(); int fresh=0;
for(int i=0;i<r;i++)for(int j=0;j<c;j++){g[i][j]=integer();if(g[i][j]==2)q.add(new int[]{i,j});else if(g[i][j]==1)fresh++;}
int mins=0; int[] dr={-1,1,0,0},dc={0,0,-1,1};
while(!q.isEmpty()&&fresh>0){mins++; int sz=q.size(); while(sz-->0){int[] cur=q.poll();
for(int d=0;d<4;d++){int nx=cur[0]+dr[d],ny=cur[1]+dc[d]; if(nx>=0&&nx<r&&ny>=0&&ny<c&&g[nx][ny]==1){g[nx][ny]=2;fresh--;q.add(new int[]{nx,ny});}}}}
System.out.print(fresh==0?mins:-1);`,
      py: String.raw`from collections import deque
r=I(); c=I(); g=[[I() for _ in range(c)] for _ in range(r)]; q=deque(); fresh=0
for i in range(r):
    for j in range(c):
        if g[i][j]==2: q.append((i,j))
        elif g[i][j]==1: fresh+=1
mins=0
while q and fresh>0:
    mins+=1
    for _ in range(len(q)):
        x,y=q.popleft()
        for nx,ny in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
            if 0<=nx<r and 0<=ny<c and g[nx][ny]==1: g[nx][ny]=2; fresh-=1; q.append((nx,ny))
print(mins if fresh==0 else -1)`,
    },
    {
      title: "Weighted Dijkstra Shortest Path",
      treasure: "Priority Warp Compass",
      intro: "Find the minimum fuel weight from star 1 to star N across positive-weighted directed warp lanes.",
      statement: "Given N nodes (1..N) and M directed edges (u, v, w >= 0), find shortest path weight from 1 to N, or -1 if unreachable.",
      input: "First line: N and M. Next M lines: u, v, w.",
      output: "One integer: shortest distance from 1 to N, or -1.",
      constraints: "1 <= N <= 50000; 0 <= M <= 100000; 0 <= w <= 10^9.",
      samples: [
        ["4 5\n1 2 2\n1 3 6\n2 3 3\n2 4 7\n3 4 1\n", "6", "1 -> 2 -> 3 -> 4 costs 2+3+1 = 6."],
        ["3 1\n1 2 5\n", "-1", "Node 3 unreachable."],
      ],
      hidden: [
        ["1 0\n", "0"],
        ["3 2\n1 2 1000000000\n2 3 1000000000\n", "2000000000"],
        ["4 4\n1 2 4\n1 3 1\n3 2 2\n2 4 5\n", "8"],
      ],
      hints: [
        "Use a min-priority queue storing (dist, node) with 64-bit distances initialized to INF.",
        "Discard stale entries where d > dist[u].",
        "Relax outgoing edges whenever dist[u] + w < dist[v].",
      ],
      editorial: "Standard heap Dijkstra computes non-negative shortest distances in O((N + M) log N).",
      time: "O((N + M) log N)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<pair<int,long long>>>g(n+1);
while(m--){int u,v;long long w;cin>>u>>v>>w;g[u].push_back({v,w});}
const long long INF=4e18; vector<long long>dist(n+1,INF); dist[1]=0;
priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<pair<long long,int>>> pq; pq.push({0,1});
while(!pq.empty()){auto[d,u]=pq.top();pq.pop();if(d>dist[u])continue;for(auto[v,w]:g[u])if(d+w<dist[v]){dist[v]=d+w;pq.push({dist[v],v});}}
cout<<(dist[n]>=INF?-1:dist[n]);`,
      java: String.raw`int n=integer(),m=integer(); List<long[]>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
while(m-->0){int u=integer(),v=integer(); long w=num(); g[u].add(new long[]{v,w});}
long INF=Long.MAX_VALUE/4; long[] dist=new long[n+1]; Arrays.fill(dist,INF); dist[1]=0;
PriorityQueue<long[]> pq=new PriorityQueue<>((x,y)->Long.compare(x[0],y[0])); pq.add(new long[]{0,1});
while(!pq.isEmpty()){long[] cur=pq.poll(); long d=cur[0]; int u=(int)cur[1]; if(d>dist[u])continue;
for(long[] ed:g[u]){int v=(int)ed[0]; long nd=d+ed[1]; if(nd<dist[v]){dist[v]=nd;pq.add(new long[]{nd,v});}}}
System.out.print(dist[n]>=INF?-1:dist[n]);`,
      py: String.raw`import heapq
n=I(); m=I(); g=[[] for _ in range(n+1)]
for _ in range(m): g[I()].append((I(),I()))
INF=10**18; dist=[INF]*(n+1); dist[1]=0; pq=[(0,1)]
while pq:
    d,u=heapq.heappop(pq)
    if d>dist[u]: continue
    for v,w in g[u]:
        if d+w<dist[v]: dist[v]=d+w; heapq.heappush(pq,(dist[v],v))
print(-1 if dist[n]>=INF else dist[n])`,
    },
    {
      title: "Signed Relay Bellman-Ford",
      treasure: "Negative Drift Detector",
      intro: "Navigate directed lanes that may carry negative gravity assists. Detect reachable negative cycles from node 1 or report shortest distance to node N.",
      statement: "Given N nodes (1..N) and M directed weighted edges (possibly negative), compute shortest distance from 1 to N. Print NEGATIVE_CYCLE if any reachable negative-weight cycle exists (even if not on 1..N? Wait: say 'NEGATIVE_CYCLE if any negative cycle is reachable from 1', or 'UNREACHABLE' if N cannot be reached). Keep it super clear!",
      input: "First line: N and M. Next M lines: u, v, w.",
      output: "Shortest distance, UNREACHABLE, or NEGATIVE_CYCLE.",
      constraints: "1 <= N <= 1000; 0 <= M <= 5000; -10^6 <= w <= 10^6.",
      samples: [
        ["4 4\n1 2 5\n2 3 -3\n3 4 2\n1 4 10\n", "4", "1->2->3->4 totals 5 - 3 + 2 = 4."],
        ["3 3\n1 2 1\n2 3 -2\n3 2 -2\n", "NEGATIVE_CYCLE", "Cycle 2<->3 nets -4 and is reachable from 1."],
      ],
      hidden: [
        ["3 1\n2 3 -10\n", "UNREACHABLE"],
        ["1 0\n", "0"],
        ["3 4\n1 2 3\n2 3 -5\n3 1 1\n1 3 4\n", "NEGATIVE_CYCLE"],
      ],
      hints: [
        "Initialize dist[1] = 0, others = INF.",
        "Relax all edges (u, v, w) where dist[u] < INF for N - 1 iterations.",
        "Run one N-th pass: if any reachable edge still relaxes dist[v], print NEGATIVE_CYCLE.",
      ],
      editorial: "Bellman-Ford relaxes all edges N - 1 times and uses an N-th pass check to detect reachable negative cycles.",
      time: "O(N * M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<array<long long,3>>e(m); for(auto&x:e)cin>>x[0]>>x[1]>>x[2];
const long long INF=4e18; vector<long long>d(n+1,INF); d[1]=0;
for(int it=1;it<n;it++)for(auto[u,v,w]:e)if(d[u]<INF&&d[u]+w<d[v])d[v]=d[u]+w;
for(auto[u,v,w]:e)if(d[u]<INF&&d[u]+w<d[v]){cout<<"NEGATIVE_CYCLE";return 0;}
if(d[n]>=INF)cout<<"UNREACHABLE"; else cout<<d[n];`,
      java: String.raw`int n=integer(),m=integer(); long[][] e=new long[m][3]; for(int i=0;i<m;i++){e[i][0]=num();e[i][1]=num();e[i][2]=num();}
long INF=Long.MAX_VALUE/4; long[] d=new long[n+1]; Arrays.fill(d,INF); d[1]=0;
for(int it=1;it<n;it++)for(long[] x:e){int u=(int)x[0],v=(int)x[1]; if(d[u]<INF&&d[u]+x[2]<d[v])d[v]=d[u]+x[2];}
for(long[] x:e){int u=(int)x[0],v=(int)x[1]; if(d[u]<INF&&d[u]+x[2]<d[v]){System.out.print("NEGATIVE_CYCLE");return;}}
System.out.print(d[n]>=INF?"UNREACHABLE":String.valueOf(d[n]));`,
      py: String.raw`n=I(); m=I(); e=[(I(),I(),I()) for _ in range(m)]; INF=10**18; d=[INF]*(n+1); d[1]=0
for _ in range(n-1):
    for u,v,w in e:
        if d[u]<INF and d[u]+w<d[v]: d[v]=d[u]+w
neg=any(d[u]<INF and d[u]+w<d[v] for u,v,w in e)
print("NEGATIVE_CYCLE" if neg else "UNREACHABLE" if d[n]>=INF else d[n])`,
    },
    {
      title: "All-Pairs Floyd-Warshall Matrix",
      treasure: "Pairwise Warp Table",
      intro: "Precompute minimum distances between ALL pairs of stations 1..N across directed non-negative lanes to answer Q queries instantaneously.",
      statement: "Given N (<= 150), M directed weighted edges (w >= 0), and Q queries (u, v), print shortest path distance u -> v or -1 if unreachable.",
      input: "First line: N, M, Q. Next M lines: u, v, w. Next Q lines: u, v.",
      output: "One integer per query line.",
      constraints: "1 <= N <= 150; 0 <= M <= 10000; 1 <= Q <= 10000; 0 <= w <= 10^9.",
      samples: [
        ["4 4 3\n1 2 5\n2 3 3\n1 3 10\n3 4 2\n1 3\n1 4\n4 1\n", "8\n10\n-1", "1->2->3=8, 1->4=10, 4->1 unreachable (-1)."],
        ["2 1 2\n1 2 7\n1 1\n1 2\n", "0\n7", "Self-distance is 0."],
      ],
      hidden: [
        ["1 0 1\n1 1\n", "0"],
        ["3 3 2\n1 2 4\n1 2 2\n2 3 5\n1 3\n2 1\n", "7\n-1"],
        ["3 2 1\n1 3 100\n3 2 100\n1 2\n", "200"],
      ],
      hints: [
        "Set d[i][i] = 0 and keep min(d[u][v], w) when reading duplicate edges.",
        "Run triple loop k, i, j with intermediate vertex k OUTSIDE i and j!",
        "Guard against INF + INF overflow.",
      ],
      editorial: "Floyd-Warshall's O(N^3) intermediate-vertex DP solves all-pairs shortest queries cleanly in O(1) lookup.",
      time: "O(N^3 + Q)",
      space: "O(N^2)",
      cpp: String.raw`int n,m,q; cin>>n>>m>>q; const long long INF=4e18; vector<vector<long long>>d(n+1,vector<long long>(n+1,INF));
for(int i=1;i<=n;i++)d[i][i]=0;
while(m--){int u,v;long long w;cin>>u>>v>>w;d[u][v]=min(d[u][v],w);}
for(int k=1;k<=n;k++)for(int i=1;i<=n;i++)if(d[i][k]<INF)for(int j=1;j<=n;j++)if(d[k][j]<INF)d[i][j]=min(d[i][j],d[i][k]+d[k][j]);
while(q--){int u,v;cin>>u>>v;cout<<(d[u][v]>=INF?-1:d[u][v])<<'\n';}`,
      java: String.raw`int n=integer(),m=integer(),q=integer(); long INF=Long.MAX_VALUE/4; long[][] d=new long[n+1][n+1];
for(int i=1;i<=n;i++){Arrays.fill(d[i],INF);d[i][i]=0;}
while(m-->0){int u=integer(),v=integer(); long w=num(); d[u][v]=Math.min(d[u][v],w);}
for(int k=1;k<=n;k++)for(int i=1;i<=n;i++)if(d[i][k]<INF)for(int j=1;j<=n;j++)if(d[k][j]<INF)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
StringBuilder sb=new StringBuilder(); while(q-->0){int u=integer(),v=integer(); sb.append(d[u][v]>=INF?-1:d[u][v]).append('\n');} System.out.print(sb.toString().trim());`,
      py: String.raw`n=I(); m=I(); q=I(); INF=10**18; d=[[INF]*(n+1) for _ in range(n+1)]
for i in range(1,n+1): d[i][i]=0
for _ in range(m): u=I(); v=I(); w=I(); d[u][v]=min(d[u][v],w)
for k in range(1,n+1):
    dk=d[k]
    for i in range(1,n+1):
        dik=d[i][k]
        if dik<INF:
            di=d[i]
            for j in range(1,n+1):
                if dik+dk[j]<di[j]: di[j]=dik+dk[j]
print('\n'.join(str(-1 if d[u][v]>=INF else d[u][v]) for u,v in ((I(),I()) for _ in range(q))))`,
    },
    {
      title: "Critical Bridge Counter",
      treasure: "Tarjan Lowlink Sensor",
      intro: "Count how many undirected edges in a simple graph are critical bridges (whose removal splits their component).",
      statement: "Given N nodes (1..N) and M simple undirected edges, count total bridge edges.",
      input: "First line: N and M. Next M lines: u and v.",
      output: "One integer: count of bridges.",
      constraints: "1 <= N <= 20000; 0 <= M <= 50000; simple graph.",
      samples: [
        ["4 4\n1 2\n2 3\n3 1\n3 4\n", "1", "Only edge 3-4 is a bridge."],
        ["4 4\n1 2\n2 3\n3 4\n4 1\n", "0", "Every edge lies on the 4-cycle."],
      ],
      hidden: [
        ["5 4\n1 2\n2 3\n3 4\n4 5\n", "4"],
        ["2 0\n", "0"],
        ["5 5\n1 2\n2 3\n1 3\n4 5\n3 4\n", "2"],
      ],
      hints: [
        "Run Tarjan bridge DFS maintaining discovery time tin[u] and lowest reachable ancestor low[u].",
        "Iterate over all unvisited roots 1..N.",
        "An edge (u, v) is a bridge iff low[v] > tin[u].",
      ],
      editorial: "Tarjan's discovery/low-link DFS detects every bridge edge in O(N + M).",
      time: "O(N + M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<int>>g(n+1);
while(m--){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>tin(n+1,0),low(n+1,0); int timer=0,br=0;
function<void(int,int)> dfs=[&](int u,int p){tin[u]=low[u]=++timer;
for(int v:g[u]){if(v==p)continue; if(tin[v])low[u]=min(low[u],tin[v]);
else{dfs(v,u); low[u]=min(low[u],low[v]); if(low[v]>tin[u])br++;}}};
for(int i=1;i<=n;i++)if(!tin[i])dfs(i,0); cout<<br;`,
      java: String.raw`int n=integer(),m=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
while(m-->0){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] tin=new int[n+1],low=new int[n+1]; int[] st={0,0};
class T{void dfs(int u,int p){tin[u]=low[u]=++st[0]; for(int v:g[u]){if(v==p)continue; if(tin[v]!=0)low[u]=Math.min(low[u],tin[v]);
else{dfs(v,u); low[u]=Math.min(low[u],low[v]); if(low[v]>tin[u])st[1]++;}}}}
T t=new T(); for(int i=1;i<=n;i++)if(tin[i]==0)t.dfs(i,0); System.out.print(st[1]);`,
      py: String.raw`import sys
sys.setrecursionlimit(100000)
n=I(); m=I(); g=[[] for _ in range(n+1)]
for _ in range(m): u=I(); v=I(); g[u].append(v); g[v].append(u)
tin=[0]*(n+1); low=[0]*(n+1); timer=0; br=0
def dfs(u,p):
    global timer,br
    timer+=1; tin[u]=low[u]=timer
    for v in g[u]:
        if v==p: continue
        if tin[v]: low[u]=min(low[u],tin[v])
        else:
            dfs(v,u); low[u]=min(low[u],low[v])
            if low[v]>tin[u]: br+=1
for i in range(1,n+1):
    if not tin[i]: dfs(i,0)
print(br)`,
    },
    {
      title: "Strongly Connected Relay Rings",
      treasure: "Kosaraju SCC Counter",
      intro: "Count how many Strongly Connected Components exist inside a directed star map (nodes mutually reachable in both directions).",
      statement: "Given N nodes (1..N) and M directed edges, compute the number of Strongly Connected Components.",
      input: "First line: N and M. Next M lines: directed edges u v.",
      output: "One integer: count of SCCs.",
      constraints: "1 <= N <= 20000; 0 <= M <= 50000.",
      samples: [
        ["5 5\n1 2\n2 3\n3 1\n3 4\n4 5\n", "3", "{1,2,3}, {4}, {5} form 3 SCCs."],
        ["3 3\n1 2\n2 3\n3 1\n", "1", "Entire ring is 1 SCC."],
      ],
      hidden: [
        ["4 0\n", "4"],
        ["1 0\n", "1"],
        ["4 4\n1 2\n2 1\n3 4\n4 3\n", "2"],
      ],
      hints: [
        "Run Kosaraju: DFS on forward graph pushing finish order.",
        "Reverse edges and run DFS in reverse finish order.",
        "Count each launched reverse-graph component.",
      ],
      editorial: "Kosaraju's two-pass DFS computes exact SCC count in O(N + M) time.",
      time: "O(N + M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m; cin>>n>>m; vector<vector<int>>g(n+1),rg(n+1);
while(m--){int u,v;cin>>u>>v;g[u].push_back(v);rg[v].push_back(u);}
vector<int>vis(n+1,0),ord;
function<void(int)> d1=[&](int u){vis[u]=1;for(int v:g[u])if(!vis[v])d1(v);ord.push_back(u);};
function<void(int)> d2=[&](int u){vis[u]=0;for(int v:rg[u])if(vis[v])d2(v);};
for(int i=1;i<=n;i++)if(!vis[i])d1(i);
int scc=0; for(int i=n-1;i>=0;i--)if(vis[ord[i]]){d2(ord[i]);scc++;} cout<<scc;`,
      java: String.raw`int n=integer(),m=integer(); List<Integer>[] g=new ArrayList[n+1],rg=new ArrayList[n+1];
for(int i=1;i<=n;i++){g[i]=new ArrayList<>();rg[i]=new ArrayList<>();}
while(m-->0){int u=integer(),v=integer();g[u].add(v);rg[v].add(u);}
boolean[] vis=new boolean[n+1]; int[] ord=new int[n]; int[] ptr={0};
class K{void d1(int u){vis[u]=true;for(int v:g[u])if(!vis[v])d1(v);ord[ptr[0]++]=u;}
void d2(int u){vis[u]=false;for(int v:rg[u])if(vis[v])d2(v);}}
K k=new K(); for(int i=1;i<=n;i++)if(!vis[i])k.d1(i);
int scc=0; for(int i=n-1;i>=0;i--)if(vis[ord[i]]){k.d2(ord[i]);scc++;} System.out.print(scc);`,
      py: String.raw`import sys
sys.setrecursionlimit(100000)
n=I(); m=I(); g=[[] for _ in range(n+1)]; rg=[[] for _ in range(n+1)]
for _ in range(m): u=I(); v=I(); g[u].append(v); rg[v].append(u)
vis=[False]*(n+1); ord_=[]
def d1(u):
    vis[u]=True
    for v in g[u]:
        if not vis[v]: d1(v)
    ord_.append(u)
def d2(u):
    vis[u]=False
    for v in rg[u]:
        if vis[v]: d2(v)
for i in range(1,n+1):
    if not vis[i]: d1(i)
scc=0
for u in reversed(ord_):
    if vis[u]: d2(u); scc+=1
print(scc)`,
    },
    {
      title: "Cheapest Flight Within K Stops",
      treasure: "Stop-Bounded Relay DP",
      intro: "Fly from station src to dst with at most K intermediate relay stops (i.e., at most K + 1 flights) using minimum total fuel.",
      statement: "Given N (0..N-1), M directed flights (u, v, cost), src, dst, and K, find minimum flight cost from src to dst with <= K stops, or -1 if impossible.",
      input: "First line: N, M, src, dst, K. Next M lines: u, v, cost.",
      output: "One integer: minimum cost or -1.",
      constraints: "1 <= N <= 500; 0 <= K < N; 0 <= M <= 10000; 1 <= cost <= 10^6.",
      samples: [
        ["4 5 0 3 1\n0 1 100\n1 2 100\n2 0 100\n1 3 600\n2 3 200\n", "700", "0->1->3 costs 100+600 = 700 within 1 stop."],
        ["3 3 0 2 0\n0 1 100\n1 2 100\n0 2 500\n", "500", "Zero stops allows only direct flight 0->2."],
      ],
      hidden: [
        ["3 2 0 2 0\n0 1 50\n1 2 50\n", "-1"],
        ["2 1 0 0 0\n0 1 10\n", "0"],
        ["4 4 0 3 2\n0 1 10\n1 2 10\n2 3 10\n0 3 100\n", "30"],
      ],
      hints: [
        "Run K + 1 iterations of Bellman-Ford using a snapshot of previous iteration distances!",
        "Copying prev = dist ensures at most 1 extra flight edge is added per round.",
        "Return dist[dst] if < INF else -1.",
      ],
      editorial: "Stop-synchronized Bellman-Ford computes minimum cost within K + 1 flights in O((K + 1) * M).",
      time: "O(K * M)",
      space: "O(N + M)",
      cpp: String.raw`int n,m,src,dst,k; cin>>n>>m>>src>>dst>>k; vector<array<long long,3>>e(m);
for(auto&x:e)cin>>x[0]>>x[1]>>x[2];
const long long INF=4e18; vector<long long>d(n,INF); d[src]=0;
for(int step=0;step<=k;step++){auto nd=d; for(auto[u,v,w]:e)if(d[u]<INF&&d[u]+w<nd[v])nd[v]=d[u]+w; d.swap(nd);}
cout<<(d[dst]>=INF?-1:d[dst]);`,
      java: String.raw`int n=integer(),m=integer(),src=integer(),dst=integer(),k=integer(); long[][] e=new long[m][3];
for(int i=0;i<m;i++){e[i][0]=num();e[i][1]=num();e[i][2]=num();}
long INF=Long.MAX_VALUE/4; long[] d=new long[n]; Arrays.fill(d,INF); d[src]=0;
for(int step=0;step<=k;step++){long[] nd=d.clone(); for(long[] x:e){int u=(int)x[0],v=(int)x[1]; if(d[u]<INF&&d[u]+x[2]<nd[v])nd[v]=d[u]+x[2];} d=nd;}
System.out.print(d[dst]>=INF?-1:d[dst]);`,
      py: String.raw`n=I(); m=I(); src=I(); dst=I(); k=I(); e=[(I(),I(),I()) for _ in range(m)]
INF=10**18; d=[INF]*n; d[src]=0
for _ in range(k+1):
    nd=d[:]
    for u,v,w in e:
        if d[u]<INF and d[u]+w<nd[v]: nd[v]=d[u]+w
    d=nd
print(-1 if d[dst]>=INF else d[dst])`,
    },
    {
      title: "Shortest Path Breaking K Obstacles",
      treasure: "Boss Core: Layered Grid Pathfinder",
      intro: "Boss Trial: Traverse an R x C grid from (0,0) to (R-1,C-1) moving N/S/E/W where '1' cells are walls you may blast through at most K times total. Find minimum steps or -1.",
      statement: "Given R, C, K, and an R x C binary grid (0 = open, 1 = obstacle; start & end open), find shortest steps from (0,0) to (R-1,C-1) passing through at most K '1' cells, or -1.",
      input: "First line: R, C, K. Next R lines: C-char string of 0/1.",
      output: "One integer: minimum steps or -1.",
      constraints: "1 <= R, C <= 40; 0 <= K <= R * C.",
      samples: [
        ["5 3 1\n000\n110\n000\n011\n000\n", "6", "Eliminate obstacle at (3,2) or (1,1) to finish in 6 steps."],
        ["3 3 0\n011\n111\n110\n", "-1", "Zero blasts cannot pass obstacles."],
      ],
      hidden: [
        ["1 1 0\n0\n", "0"],
        ["2 2 1\n01\n10\n", "2"],
        ["3 3 1\n010\n010\n010\n", "4"],
      ],
      hints: [
        "Run BFS on state (row, col, blastsUsed).",
        "Maintain bestBlasts[r][c] = minimum blasts spent reaching (r, c) so far! Only enqueue (nr, nc, nb) if nb <= K AND nb < bestBlasts[nr][nc].",
        "Check (R-1, C-1) immediately when popped or on enqueue.",
      ],
      editorial: "State-space BFS pruning strictly worse remaining blast budgets resolves K-obstacle grid traversal in O(R * C * K).",
      time: "O(R * C * K)",
      space: "O(R * C)",
      cpp: String.raw`int r,c,k; cin>>r>>c>>k; vector<string>g(r); for(auto&row:g)cin>>row;
if(r==1&&c==1){cout<<0;return 0;}
vector<vector<int>>best(r,vector<int>(c,k+1)); best[0][0]=0;
queue<array<int,4>>q; q.push({0,0,0,0}); int dr[4]={-1,1,0,0},dc[4]={0,0,-1,1};
while(!q.empty()){auto[x,y,b,steps]=q.front();q.pop();
for(int d=0;d<4;d++){int nx=x+dr[d],ny=y+dc[d]; if(nx<0||nx>=r||ny<0||ny>=c)continue;
int nb=b+(g[nx][ny]=='1'); if(nb>k||nb>=best[nx][ny])continue;
if(nx==r-1&&ny==c-1){cout<<steps+1;return 0;} best[nx][ny]=nb; q.push({nx,ny,nb,steps+1});}}
cout<<-1;`,
      java: String.raw`int r=integer(),c=integer(),k=integer(); char[][] g=new char[r][]; for(int i=0;i<r;i++)g[i]=token().toCharArray();
if(r==1&&c==1){System.out.print(0);return;}
int[][] best=new int[r][c]; for(int[] row:best)Arrays.fill(row,k+1); best[0][0]=0;
Queue<int[]> q=new ArrayDeque<>(); q.add(new int[]{0,0,0,0}); int[] dr={-1,1,0,0},dc={0,0,-1,1};
while(!q.isEmpty()){int[] cur=q.poll(); int x=cur[0],y=cur[1],b=cur[2],s=cur[3];
for(int d=0;d<4;d++){int nx=x+dr[d],ny=y+dc[d]; if(nx<0||nx>=r||ny<0||ny>=c)continue;
int nb=b+(g[nx][ny]=='1'?1:0); if(nb>k||nb>=best[nx][ny])continue;
if(nx==r-1&&ny==c-1){System.out.print(s+1);return;} best[nx][ny]=nb; q.add(new int[]{nx,ny,nb,s+1});}}
System.out.print(-1);`,
      py: String.raw`from collections import deque
r=I(); c=I(); k=I(); g=[next(tokens).decode() for _ in range(r)]
if r==1 and c==1: print(0)
else:
    best=[[k+1]*c for _ in range(r)]; best[0][0]=0; q=deque([(0,0,0,0)]); ans=-1
    while q and ans==-1:
        x,y,b,s=q.popleft()
        for nx,ny in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
            if 0<=nx<r and 0<=ny<c:
                nb=b+(1 if g[nx][ny]=='1' else 0)
                if nb<=k and nb<best[nx][ny]:
                    if nx==r-1 and ny==c-1: ans=s+1; break
                    best[nx][ny]=nb; q.append((nx,ny,nb,s+1))
    print(ans)`,
    },
  ],
  9
);

const { build } = require("./build");

module.exports = build(
  "tree-of-secrets",
  [
    {
      title: "Rooted Tree Height & Leaves",
      treasure: "Canopy Depth Gauge",
      intro: "Given an unrooted tree rooted at node 1, compute both maximum depth (in edges) and total leaf count (nodes != 1 with degree 1, or 1 if N == 1).",
      statement: "Given N nodes (1..N) and N - 1 undirected edges rooted at node 1, output two integers: maxDepth (0 if N==1) and leafCount.",
      input: "First line: N. Next N - 1 lines: u and v.",
      output: "Two integers: maxDepth and leafCount.",
      constraints: "1 <= N <= 50000.",
      samples: [
        ["5\n1 2\n1 3\n2 4\n2 5\n", "2 3", "Max depth 2 (1-2-4); leaves are 3, 4, 5."],
        ["1\n", "0 1", "Single root node has depth 0 and 1 leaf."],
      ],
      hidden: [
        ["3\n1 2\n2 3\n", "2 1"],
        ["4\n1 2\n1 3\n1 4\n", "1 3"],
        ["2\n1 2\n", "1 1"],
      ],
      hints: [
        "Traverse from node 1 using iterative BFS/DFS tracking parent and depth.",
        "A node is a leaf if it has zero children (for N > 1, u != 1 with degree == 1).",
        "Update maxDepth across all nodes.",
      ],
      editorial: "Iterative BFS/DFS from root 1 computes tree height and leaf count in O(N) without recursion overflow.",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<vector<int>>g(n+1);
for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
if(n==1){cout<<"0 1";return 0;}
vector<int>p(n+1,0),d(n+1,0); queue<int>q; q.push(1); int md=0,lf=0;
while(!q.empty()){int u=q.front();q.pop();md=max(md,d[u]);int ch=0;for(int v:g[u])if(v!=p[u]){p[v]=u;d[v]=d[u]+1;q.push(v);ch++;}if(!ch)lf++;}
cout<<md<<' '<<lf;`,
      java: String.raw`int n=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
if(n==1){System.out.print("0 1");return;}
int[] p=new int[n+1],d=new int[n+1]; Queue<Integer> q=new ArrayDeque<>(); q.add(1); int md=0,lf=0;
while(!q.isEmpty()){int u=q.poll(); md=Math.max(md,d[u]); int ch=0; for(int v:g[u])if(v!=p[u]){p[v]=u;d[v]=d[u]+1;q.add(v);ch++;} if(ch==0)lf++;}
System.out.print(md+" "+lf);`,
      py: String.raw`from collections import deque
n=I(); g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
if n==1: print("0 1")
else:
    p=[0]*(n+1); d=[0]*(n+1); q=deque([1]); md=lf=0
    while q:
        u=q.popleft(); md=max(md,d[u]); ch=0
        for v in g[u]:
            if v!=p[u]: p[v]=u; d[v]=d[u]+1; q.append(v); ch+=1
        if ch==0: lf+=1
    print(md,lf)`,
    },
    {
      title: "Tree Network Diameter",
      treasure: "Longest Branch Beacon",
      intro: "Measure the longest simple path (number of edges) between any two nodes in Yggdra-Core.",
      statement: "Given N nodes (1..N) and N - 1 undirected tree edges, compute the tree's diameter in number of edges.",
      input: "First line: N. Next N - 1 lines: u and v.",
      output: "One integer: diameter (edge count).",
      constraints: "1 <= N <= 50000.",
      samples: [
        ["5\n1 2\n1 3\n2 4\n2 5\n", "3", "Longest path 4-2-1-3 has 3 edges."],
        ["1\n", "0", "Single node has diameter 0."],
      ],
      hidden: [
        ["2\n1 2\n", "1"],
        ["4\n1 2\n2 3\n3 4\n", "3"],
        ["6\n1 2\n1 3\n2 4\n2 5\n3 6\n", "4"],
      ],
      hints: [
        "Run two BFS passes!",
        "Pass 1 starts at node 1 and finds farthest node A.",
        "Pass 2 starts at A; the maximum distance reached from A is the exact tree diameter.",
      ],
      editorial: "Two-pass BFS computes exact tree diameter in O(N) time without deep recursion.",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<vector<int>>g(n+1);
for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
auto bfs=[&](int s){vector<int>d(n+1,-1);queue<int>q;d[s]=0;q.push(s);int f=s;
while(!q.empty()){int u=q.front();q.pop();if(d[u]>d[f])f=u;for(int v:g[u])if(d[v]==-1){d[v]=d[u]+1;q.push(v);}}return pair<int,int>{f,d[f]};};
cout<<bfs(bfs(1).first).second;`,
      java: String.raw`int n=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
class B{int[] run(int s){int[] d=new int[n+1]; Arrays.fill(d,-1); Queue<Integer> q=new ArrayDeque<>(); d[s]=0; q.add(s); int f=s;
while(!q.isEmpty()){int u=q.poll(); if(d[u]>d[f])f=u; for(int v:g[u])if(d[v]==-1){d[v]=d[u]+1;q.add(v);}} return new int[]{f,d[f]};}}
B b=new B(); System.out.print(b.run(b.run(1)[0])[1]);`,
      py: String.raw`from collections import deque
n=I(); g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
def bfs(s):
    d=[-1]*(n+1); d[s]=0; q=deque([s]); f=s
    while q:
        u=q.popleft()
        if d[u]>d[f]: f=u
        for v in g[u]:
            if d[v]==-1: d[v]=d[u]+1; q.append(v)
    return f,d[f]
print(bfs(bfs(1)[0])[1])`,
    },
    {
      title: "Zigzag Level Order Sweep",
      treasure: "Alternating Canopy Scanner",
      intro: "Traverse a rooted binary tree level by level: odd levels left-to-right, even levels right-to-left.",
      statement: "Given level-order binary tree array of N tokens ('null' for missing child, non-empty root at index 0), output zigzag level-order values separated by spaces.",
      input: "First line: N. Second line: N space-separated integers or 'null'.",
      output: "Space-separated node values in zigzag level order.",
      constraints: "1 <= N <= 50000; root != null.",
      samples: [
        ["7\n3 9 20 null null 15 7\n", "3 20 9 15 7", "Level 0: [3]; Level 1 (rev): [20,9]; Level 2: [15,7]."],
        ["1\n1\n", "1", "Root alone."],
      ],
      hidden: [
        ["3\n1 2 3\n", "1 3 2"],
        ["5\n1 2 3 4 null\n", "1 3 2 4"],
        ["7\n1 2 3 4 5 6 7\n", "1 3 2 4 5 6 7"],
      ],
      hints: [
        "Build children links from the level-order input queue cleanly.",
        "Run BFS level-by-level collecting each level's values.",
        "Reverse collected vector on odd 0-based depth levels (1, 3, 5...).",
      ],
      editorial: "Standard BFS level grouping reverses alternating levels in O(N) time.",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<string>tok(n); for(auto&s:tok)cin>>s;
vector<int>vals(n),L(n,-1),R(n,-1); vals[0]=stoi(tok[0]); queue<int>q; q.push(0); int idx=1;
while(!q.empty()&&idx<n){int u=q.front();q.pop();
if(idx<n&&tok[idx]!="null"){vals[idx]=stoi(tok[idx]);L[u]=idx;q.push(idx);} idx++;
if(idx<n&&tok[idx]!="null"){vals[idx]=stoi(tok[idx]);R[u]=idx;q.push(idx);} idx++;}
queue<int>b; b.push(0); int lvl=0; bool f=false;
while(!b.empty()){int sz=b.size(); vector<int>cur; while(sz--){int u=b.front();b.pop();cur.push_back(vals[u]);if(L[u]!=-1)b.push(L[u]);if(R[u]!=-1)b.push(R[u]);}
if(lvl&1)reverse(cur.begin(),cur.end()); for(int x:cur){if(f)cout<<' ';cout<<x;f=true;} lvl++;}`,
      java: String.raw`int n=integer(); String[] tok=new String[n]; for(int i=0;i<n;i++)tok[i]=token();
int[] vals=new int[n],L=new int[n],R=new int[n]; Arrays.fill(L,-1); Arrays.fill(R,-1);
vals[0]=Integer.parseInt(tok[0]); Queue<Integer> q=new ArrayDeque<>(); q.add(0); int idx=1;
while(!q.isEmpty()&&idx<n){int u=q.poll();
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Integer.parseInt(tok[idx]);L[u]=idx;q.add(idx);} idx++;
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Integer.parseInt(tok[idx]);R[u]=idx;q.add(idx);} idx++;}
Queue<Integer> b=new ArrayDeque<>(); b.add(0); int lvl=0; StringBuilder sb=new StringBuilder();
while(!b.isEmpty()){int sz=b.size(); List<Integer> cur=new ArrayList<>(); while(sz-->0){int u=b.poll();cur.add(vals[u]);if(L[u]!=-1)b.add(L[u]);if(R[u]!=-1)b.add(R[u]);}
if((lvl&1)==1)Collections.reverse(cur); for(int x:cur){if(sb.length()>0)sb.append(' ');sb.append(x);} lvl++;}
System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); tok=[next(tokens).decode() for _ in range(n)]
vals=[0]*n; L=[-1]*n; R=[-1]*n; vals[0]=int(tok[0]); q=deque([0]); idx=1
while q and idx<n:
    u=q.popleft()
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); L[u]=idx; q.append(idx)
    idx+=1
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); R[u]=idx; q.append(idx)
    idx+=1
b=deque([0]); lvl=0; out=[]
while b:
    cur=[]
    for _ in range(len(b)):
        u=b.popleft(); cur.append(vals[u])
        if L[u]!=-1: b.append(L[u])
        if R[u]!=-1: b.append(R[u])
    if lvl&1: cur.reverse()
    out.extend(map(str,cur)); lvl+=1
print(' '.join(out))`,
    },
    {
      title: "Rooted Tree Ancestor Queries",
      treasure: "Binary Lifting Matrix",
      intro: "Answer Q Lowest Common Ancestor queries on a tree rooted at node 1 using binary lifting.",
      statement: "Given N, Q, N - 1 undirected tree edges rooted at node 1, and Q pairs (u, v), print LCA(u, v) one per line.",
      input: "First line: N and Q. Next N - 1 lines: edges a b. Next Q lines: u v.",
      output: "One LCA node ID per query line.",
      constraints: "1 <= N, Q <= 30000.",
      samples: [
        ["5 2\n1 2\n1 3\n2 4\n2 5\n4 5\n4 3\n", "2\n1", "LCA(4,5)=2 and LCA(4,3)=1."],
        ["3 1\n1 2\n2 3\n2 3\n", "2", "2 is ancestor of 3."],
      ],
      hidden: [
        ["4 2\n1 2\n2 3\n3 4\n4 4\n1 4\n", "4\n1"],
        ["1 1\n1 1\n", "1"],
        ["6 2\n1 2\n1 3\n2 4\n3 5\n5 6\n4 6\n5 3\n", "1\n3"],
      ],
      hints: [
        "Precompute depth[u] and 2^k-th ancestor up[k][u] via BFS.",
        "Equalize depths of u and v by lifting the deeper node.",
        "If u != v, lift both together descending k from LOG down to 0 whenever up[k][u] != up[k][v], then return up[0][u].",
      ],
      editorial: "Binary lifting preprocesses O(N log N) jump tables to answer every LCA query in O(log N).",
      time: "O((N + Q) log N)",
      space: "O(N log N)",
      cpp: String.raw`int n,q; cin>>n>>q; vector<vector<int>>g(n+1);
for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
int L=16; vector<vector<int>>up(L,vector<int>(n+1,0)); vector<int>d(n+1,0),vis(n+1,0);
queue<int>qu; qu.push(1); vis[1]=1;
while(!qu.empty()){int u=qu.front();qu.pop();for(int v:g[u])if(!vis[v]){vis[v]=1;d[v]=d[u]+1;up[0][v]=u;qu.push(v);}}
for(int k=1;k<L;k++)for(int i=1;i<=n;i++)up[k][i]=up[k-1][up[k-1][i]];
while(q--){int u,v;cin>>u>>v; if(d[u]<d[v])swap(u,v); int diff=d[u]-d[v];
for(int k=0;k<L;k++)if(diff&(1<<k))u=up[k][u];
if(u==v){cout<<u<<'\n';continue;}
for(int k=L-1;k>=0;k--)if(up[k][u]!=up[k][v]){u=up[k][u];v=up[k][v];} cout<<up[0][u]<<'\n';}`,
      java: String.raw`int n=integer(),q=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int L=16; int[][] up=new int[L][n+1]; int[] d=new int[n+1]; boolean[] vis=new boolean[n+1];
Queue<Integer> qu=new ArrayDeque<>(); qu.add(1); vis[1]=true;
while(!qu.isEmpty()){int u=qu.poll();for(int v:g[u])if(!vis[v]){vis[v]=true;d[v]=d[u]+1;up[0][v]=u;qu.add(v);}}
for(int k=1;k<L;k++)for(int i=1;i<=n;i++)up[k][i]=up[k-1][up[k-1][i]];
StringBuilder sb=new StringBuilder();
while(q-->0){int u=integer(),v=integer(); if(d[u]<d[v]){int t=u;u=v;v=t;} int diff=d[u]-d[v];
for(int k=0;k<L;k++)if((diff&(1<<k))!=0)u=up[k][u];
if(u==v){sb.append(u).append('\n');continue;}
for(int k=L-1;k>=0;k--)if(up[k][u]!=up[k][v]){u=up[k][u];v=up[k][v];} sb.append(up[0][u]).append('\n');}
System.out.print(sb.toString().trim());`,
      py: String.raw`from collections import deque
n=I(); q=I(); g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
L=16; up=[[0]*(n+1) for _ in range(L)]; d=[0]*(n+1); vis=[False]*(n+1)
qu=deque([1]); vis[1]=True
while qu:
    u=qu.popleft()
    for v in g[u]:
        if not vis[v]: vis[v]=True; d[v]=d[u]+1; up[0][v]=u; qu.append(v)
for k in range(1,L):
    for i in range(1,n+1): up[k][i]=up[k-1][up[k-1][i]]
out=[]
for _ in range(q):
    u=I(); v=I()
    if d[u]<d[v]: u,v=v,u
    diff=d[u]-d[v]
    for k in range(L):
        if diff&(1<<k): u=up[k][u]
    if u==v: out.append(str(u))
    else:
        for k in range(L-1,-1,-1):
            if up[k][u]!=up[k][v]: u=up[k][u]; v=up[k][v]
        out.append(str(up[0][u]))
print('\n'.join(out))`,
    },
    {
      title: "Subtree Weight Queries",
      treasure: "Bottom-Up Subtree Aggregator",
      intro: "Root a weighted tree at node 1 and compute total weight inside every node's subtree to answer queries in O(1).",
      statement: "Given N nodes (1..N) with weights w[1..N], N - 1 tree edges, and Q queries asking for subtreeSum[u], answer each query.",
      input: "First line: N and Q. Second line: N node weights w[1..N]. Next N - 1 lines: edges. Next Q lines: query node u.",
      output: "One integer subtreeSum[u] per query line.",
      constraints: "1 <= N, Q <= 50000; -10^7 <= w[i] <= 10^7.",
      samples: [
        ["5 3\n10 20 30 5 5\n1 2\n1 3\n2 4\n2 5\n1\n2\n3\n", "70\n30\n30", "Subtree(2) = 20+5+5 = 30."],
        ["2 1\n-5 8\n1 2\n1\n", "3", "Root subtree sums -5 + 8 = 3."],
      ],
      hidden: [
        ["1 1\n42\n1\n", "42"],
        ["3 2\n1 2 3\n1 2\n2 3\n2\n3\n", "5\n3"],
        ["4 2\n5 -2 4 -1\n1 2\n1 3\n1 4\n1\n4\n", "6\n-1"],
      ],
      hints: [
        "Compute BFS order from root 1 and record parent[u].",
        "Iterate nodes in REVERSE BFS order (leaves up to root).",
        "Accumulate sub[parent[u]] += sub[u] iteratively in O(N) with zero stack depth issues.",
      ],
      editorial: "Bottom-up accumulation along reverse BFS order computes all subtree sums in linear O(N) time safely.",
      time: "O(N + Q)",
      space: "O(N)",
      cpp: String.raw`int n,q; cin>>n>>q; vector<long long>sub(n+1); for(int i=1;i<=n;i++)cin>>sub[i];
vector<vector<int>>g(n+1); for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>order,p(n+1,0); queue<int>qu; qu.push(1); p[1]=-1;
while(!qu.empty()){int u=qu.front();qu.pop();order.push_back(u);for(int v:g[u])if(!p[v]){p[v]=u;qu.push(v);}}
for(int i=n-1;i>=1;i--){int u=order[i]; sub[p[u]]+=sub[u];}
while(q--){int u;cin>>u;cout<<sub[u]<<'\n';}`,
      java: String.raw`int n=integer(),q=integer(); long[] sub=new long[n+1]; for(int i=1;i<=n;i++)sub[i]=num();
List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] order=new int[n],p=new int[n+1]; p[1]=-1; int h=0,t=0; order[t++]=1;
while(h<t){int u=order[h++]; for(int v:g[u])if(p[v]==0){p[v]=u;order[t++]=v;}}
for(int i=n-1;i>=1;i--){int u=order[i]; sub[p[u]]+=sub[u];}
StringBuilder sb=new StringBuilder(); while(q-->0)sb.append(sub[integer()]).append('\n'); System.out.print(sb.toString().trim());`,
      py: String.raw`from collections import deque
n=I(); q=I(); sub=[0]+[I() for _ in range(n)]; g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
p=[0]*(n+1); p[1]=-1; qu=deque([1]); order=[]
while qu:
    u=qu.popleft(); order.append(u)
    for v in g[u]:
        if p[v]==0: p[v]=u; qu.append(v)
for u in reversed(order[1:]): sub[p[u]]+=sub[u]
print('\n'.join(str(sub[I()]) for _ in range(q)))`,
    },
    {
      title: "Maximum Tree Path Sum",
      treasure: "Weighted Canopy Path Core",
      intro: "Find the maximum non-empty simple path weight sum anywhere inside a node-weighted tree.",
      statement: "Given N nodes (1..N) with signed weights w[1..N] and N - 1 tree edges, output the largest sum over any simple path (at least one node).",
      input: "First line: N. Second line: N signed integers. Next N - 1 lines: u and v.",
      output: "One integer: max path sum.",
      constraints: "1 <= N <= 50000; -10^7 <= w[i] <= 10^7.",
      samples: [
        ["5\n-10 9 20 15 7\n1 2\n1 3\n3 4\n3 5\n", "42", "Path 4-3-5 sums 15 + 20 + 7 = 42."],
        ["3\n-5 -2 -9\n1 2\n1 3\n", "-2", "Pick lone best node -2."],
      ],
      hidden: [
        ["1\n7\n", "7"],
        ["3\n1 2 3\n1 2\n1 3\n", "6"],
        ["4\n5 -3 8 4\n1 2\n2 3\n3 4\n", "14"],
      ],
      hints: [
        "At each node u, combine best downward chain weights from children: track top1 and top2 >= 0.",
        "Update globalBest = max(globalBest, w[u] + top1 + top2).",
        "Return w[u] + top1 upward to parent; run iteratively via reverse BFS order to handle N=50000 safely.",
      ],
      editorial: "Iterative bottom-up tree DP tracks the best two positive downward branches per node in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<long long>w(n+1),down(n+1),m1(n+1,0),m2(n+1,0);
for(int i=1;i<=n;i++)cin>>w[i]; vector<vector<int>>g(n+1);
for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>ord,p(n+1,0); queue<int>q; q.push(1); p[1]=-1;
while(!q.empty()){int u=q.front();q.pop();ord.push_back(u);for(int v:g[u])if(!p[v]){p[v]=u;q.push(v);}}
long long ans=-4e18;
for(int i=n-1;i>=0;i--){int u=ord[i]; ans=max(ans,w[u]+m1[u]+m2[u]); long long bestDown=max(0LL,w[u]+m1[u]);
if(i>0){int par=p[u]; if(bestDown>m1[par]){m2[par]=m1[par];m1[par]=bestDown;}else if(bestDown>m2[par])m2[par]=bestDown;}}
cout<<ans;`,
      java: String.raw`int n=integer(); long[] w=new long[n+1],m1=new long[n+1],m2=new long[n+1];
for(int i=1;i<=n;i++)w[i]=num(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] ord=new int[n],p=new int[n+1]; p[1]=-1; int h=0,t=0; ord[t++]=1;
while(h<t){int u=ord[h++];for(int v:g[u])if(p[v]==0){p[v]=u;ord[t++]=v;}}
long ans=Long.MIN_VALUE;
for(int i=n-1;i>=0;i--){int u=ord[i]; ans=Math.max(ans,w[u]+m1[u]+m2[u]); long bd=Math.max(0L,w[u]+m1[u]);
if(i>0){int par=p[u]; if(bd>m1[par]){m2[par]=m1[par];m1[par]=bd;}else if(bd>m2[par])m2[par]=bd;}}
System.out.print(ans);`,
      py: String.raw`from collections import deque
n=I(); w=[0]+[I() for _ in range(n)]; g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
p=[0]*(n+1); p[1]=-1; q=deque([1]); ord_=[]
while q:
    u=q.popleft(); ord_.append(u)
    for v in g[u]:
        if p[v]==0: p[v]=u; q.append(v)
m1=[0]*(n+1); m2=[0]*(n+1); ans=-10**18
for idx in range(n-1,-1,-1):
    u=ord_[idx]; ans=max(ans,w[u]+m1[u]+m2[u]); bd=max(0,w[u]+m1[u])
    if idx>0:
        par=p[u]
        if bd>m1[par]: m2[par]=m1[par]; m1[par]=bd
        elif bd>m2[par]: m2[par]=bd
print(ans)`,
    },
    {
      title: "Validate Binary Search Tree",
      treasure: "Strict Bound Verifier",
      intro: "Verify that a level-order binary tree strictly satisfies BST ordering across every ancestor range (lo < val < hi).",
      statement: "Given level-order token array of length N ('null' for absent child), print YES if it forms a valid strict Binary Search Tree and NO otherwise.",
      input: "First line: N. Second line: N space-separated integers or 'null'.",
      output: "YES or NO.",
      constraints: "1 <= N <= 50000; values fit in 32-bit signed int.",
      samples: [
        ["3\n2 1 3\n", "YES", "1 < 2 < 3."],
        ["7\n5 1 4 null null 3 6\n", "NO", "Right child 4 violates root bound > 5."],
      ],
      hidden: [
        ["1\n2147483647\n", "YES"],
        ["7\n5 4 6 null null 3 7\n", "NO"],
        ["3\n2 2 3\n", "NO"],
      ],
      hints: [
        "Reconstruct node links cleanly via level-order queue.",
        "Inorder traversal of a strict BST MUST yield strictly increasing node values.",
        "Run iterative inorder stack checking prev < current.",
      ],
      editorial: "Iterative inorder verification validates global ancestor bounds cleanly in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<string>tok(n); for(auto&s:tok)cin>>s;
vector<long long>vals(n); vector<int>L(n,-1),R(n,-1); vals[0]=stoll(tok[0]); queue<int>q; q.push(0); int idx=1;
while(!q.empty()&&idx<n){int u=q.front();q.pop();
if(idx<n&&tok[idx]!="null"){vals[idx]=stoll(tok[idx]);L[u]=idx;q.push(idx);} idx++;
if(idx<n&&tok[idx]!="null"){vals[idx]=stoll(tok[idx]);R[u]=idx;q.push(idx);} idx++;}
vector<int>st; int cur=0; long long prev=LLONG_MIN; bool has=false;
while(cur!=-1||!st.empty()){while(cur!=-1){st.push_back(cur);cur=L[cur];} cur=st.back();st.pop_back();
if(has&&vals[cur]<=prev){cout<<"NO";return 0;} prev=vals[cur]; has=true; cur=R[cur];}
cout<<"YES";`,
      java: String.raw`int n=integer(); String[] tok=new String[n]; for(int i=0;i<n;i++)tok[i]=token();
long[] vals=new long[n]; int[] L=new int[n],R=new int[n]; Arrays.fill(L,-1); Arrays.fill(R,-1);
vals[0]=Long.parseLong(tok[0]); Queue<Integer> q=new ArrayDeque<>(); q.add(0); int idx=1;
while(!q.isEmpty()&&idx<n){int u=q.poll();
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Long.parseLong(tok[idx]);L[u]=idx;q.add(idx);} idx++;
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Long.parseLong(tok[idx]);R[u]=idx;q.add(idx);} idx++;}
Deque<Integer> st=new ArrayDeque<>(); int cur=0; long prev=0; boolean has=false;
while(cur!=-1||!st.isEmpty()){while(cur!=-1){st.push(cur);cur=L[cur];} cur=st.pop();
if(has&&vals[cur]<=prev){System.out.print("NO");return;} prev=vals[cur]; has=true; cur=R[cur];}
System.out.print("YES");`,
      py: String.raw`from collections import deque
n=I(); tok=[next(tokens).decode() for _ in range(n)]
vals=[0]*n; L=[-1]*n; R=[-1]*n; vals[0]=int(tok[0]); q=deque([0]); idx=1
while q and idx<n:
    u=q.popleft()
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); L[u]=idx; q.append(idx)
    idx+=1
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); R[u]=idx; q.append(idx)
    idx+=1
st=[]; cur=0; prev=None; ok=True
while cur!=-1 or st:
    while cur!=-1: st.append(cur); cur=L[cur]
    cur=st.pop()
    if prev is not None and vals[cur]<=prev: ok=False; break
    prev=vals[cur]; cur=R[cur]
print("YES" if ok else "NO")`,
    },
    {
      title: "Kth Smallest BST Key",
      treasure: "Inorder Rank Scanner",
      intro: "Recover the 1-based k-th smallest integer stored in a Binary Search Tree.",
      statement: "Given N level-order tokens (building a valid BST) and rank k, print the k-th smallest key.",
      input: "First line: N and k. Second line: N space-separated integers or 'null'.",
      output: "One integer: k-th smallest BST element.",
      constraints: "1 <= k <= nodeCount <= N <= 50000.",
      samples: [
        ["5 1\n3 1 4 null 2\n", "1", "1st smallest key is 1."],
        ["7 3\n5 3 6 2 4 null null\n", "4", "Inorder [2,3,4,5,6] -> 3rd smallest key is 4."],
      ],
      hidden: [
        ["1 1\n42\n", "42"],
        ["6 4\n5 3 6 2 4 null\n", "5"],
        ["3 2\n2 1 3\n", "2"],
      ],
      hints: [
        "Walk the tree with iterative inorder traversal.",
        "Decrement k each time a node pops from the inorder stack.",
        "Stop immediately and print value when k hits 0.",
      ],
      editorial: "Early-stopping iterative inorder finds the k-th smallest BST node in O(H + k) time.",
      time: "O(H + k)",
      space: "O(H)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<string>tok(n); for(auto&s:tok)cin>>s;
vector<long long>vals(n); vector<int>L(n,-1),R(n,-1); vals[0]=stoll(tok[0]); queue<int>q; q.push(0); int idx=1;
while(!q.empty()&&idx<n){int u=q.front();q.pop();
if(idx<n&&tok[idx]!="null"){vals[idx]=stoll(tok[idx]);L[u]=idx;q.push(idx);} idx++;
if(idx<n&&tok[idx]!="null"){vals[idx]=stoll(tok[idx]);R[u]=idx;q.push(idx);} idx++;}
vector<int>st; int cur=0;
while(cur!=-1||!st.empty()){while(cur!=-1){st.push_back(cur);cur=L[cur];} cur=st.back();st.pop_back();
if(--k==0){cout<<vals[cur];return 0;} cur=R[cur];}`,
      java: String.raw`int n=integer(),k=integer(); String[] tok=new String[n]; for(int i=0;i<n;i++)tok[i]=token();
long[] vals=new long[n]; int[] L=new int[n],R=new int[n]; Arrays.fill(L,-1); Arrays.fill(R,-1);
vals[0]=Long.parseLong(tok[0]); Queue<Integer> q=new ArrayDeque<>(); q.add(0); int idx=1;
while(!q.isEmpty()&&idx<n){int u=q.poll();
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Long.parseLong(tok[idx]);L[u]=idx;q.add(idx);} idx++;
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Long.parseLong(tok[idx]);R[u]=idx;q.add(idx);} idx++;}
Deque<Integer> st=new ArrayDeque<>(); int cur=0;
while(cur!=-1||!st.isEmpty()){while(cur!=-1){st.push(cur);cur=L[cur];} cur=st.pop();
if(--k==0){System.out.print(vals[cur]);return;} cur=R[cur];}`,
      py: String.raw`from collections import deque
n=I(); k=I(); tok=[next(tokens).decode() for _ in range(n)]
vals=[0]*n; L=[-1]*n; R=[-1]*n; vals[0]=int(tok[0]); q=deque([0]); idx=1
while q and idx<n:
    u=q.popleft()
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); L[u]=idx; q.append(idx)
    idx+=1
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); R[u]=idx; q.append(idx)
    idx+=1
st=[]; cur=0
while cur!=-1 or st:
    while cur!=-1: st.append(cur); cur=L[cur]
    cur=st.pop(); k-=1
    if k==0: print(vals[cur]); break
    cur=R[cur]`,
    },
    {
      title: "Vertical Column Sums",
      treasure: "Horizontal Offset Aggregator",
      intro: "Root lies at column 0; left child shifts column -1 and right child shifts +1. Compute the sum of node values in each vertical column left to right.",
      statement: "Given N level-order tokens ('null' for absent nodes), print column sums ordered strictly from leftmost column to rightmost column.",
      input: "First line: N. Second line: N space-separated integers or 'null'.",
      output: "Space-separated column sums.",
      constraints: "1 <= N <= 50000.",
      samples: [
        ["7\n3 9 20 null null 15 7\n", "9 18 20 7", "Cols: -1(9), 0(3+15=18), +1(20), +2(7)."],
        ["1\n5\n", "5", "Only column 0."],
      ],
      hidden: [
        ["3\n1 2 3\n", "2 1 3"],
        ["7\n1 2 3 4 5 6 7\n", "4 2 12 3 7"],
        ["4\n10 5 null 1\n", "1 5 10"],
      ],
      hints: [
        "Store pair (nodeIndex, colOffset) during BFS.",
        "Left child takes col - 1, right child takes col + 1.",
        "Accumulate sums in an ordered map / array shifted by minCol.",
      ],
      editorial: "Tracking horizontal column coordinates during level-order reconstruction sums every vertical column in O(N log N).",
      time: "O(N log N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<string>tok(n); for(auto&s:tok)cin>>s;
vector<long long>vals(n); vector<int>L(n,-1),R(n,-1); vals[0]=stoll(tok[0]); queue<int>q; q.push(0); int idx=1;
while(!q.empty()&&idx<n){int u=q.front();q.pop();
if(idx<n&&tok[idx]!="null"){vals[idx]=stoll(tok[idx]);L[u]=idx;q.push(idx);} idx++;
if(idx<n&&tok[idx]!="null"){vals[idx]=stoll(tok[idx]);R[u]=idx;q.push(idx);} idx++;}
map<int,long long>cols; queue<pair<int,int>>b; b.push({0,0});
while(!b.empty()){auto[u,c]=b.front();b.pop();cols[c]+=vals[u];if(L[u]!=-1)b.push({L[u],c-1});if(R[u]!=-1)b.push({R[u],c+1});}
bool f=false; for(auto&[c,s]:cols){if(f)cout<<' ';cout<<s;f=true;}`,
      java: String.raw`int n=integer(); String[] tok=new String[n]; for(int i=0;i<n;i++)tok[i]=token();
long[] vals=new long[n]; int[] L=new int[n],R=new int[n]; Arrays.fill(L,-1); Arrays.fill(R,-1);
vals[0]=Long.parseLong(tok[0]); Queue<Integer> q=new ArrayDeque<>(); q.add(0); int idx=1;
while(!q.isEmpty()&&idx<n){int u=q.poll();
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Long.parseLong(tok[idx]);L[u]=idx;q.add(idx);} idx++;
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Long.parseLong(tok[idx]);R[u]=idx;q.add(idx);} idx++;}
TreeMap<Integer,Long> cols=new TreeMap<>(); Queue<int[]> b=new ArrayDeque<>(); b.add(new int[]{0,0});
while(!b.isEmpty()){int[] cur=b.poll(); cols.put(cur[1],cols.getOrDefault(cur[1],0L)+vals[cur[0]]);
if(L[cur[0]]!=-1)b.add(new int[]{L[cur[0]],cur[1]-1}); if(R[cur[0]]!=-1)b.add(new int[]{R[cur[0]],cur[1]+1});}
StringBuilder sb=new StringBuilder(); for(long s:cols.values()){if(sb.length()>0)sb.append(' ');sb.append(s);} System.out.print(sb);`,
      py: String.raw`from collections import deque, defaultdict
n=I(); tok=[next(tokens).decode() for _ in range(n)]
vals=[0]*n; L=[-1]*n; R=[-1]*n; vals[0]=int(tok[0]); q=deque([0]); idx=1
while q and idx<n:
    u=q.popleft()
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); L[u]=idx; q.append(idx)
    idx+=1
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); R[u]=idx; q.append(idx)
    idx+=1
cols=defaultdict(int); b=deque([(0,0)])
while b:
    u,c=b.popleft(); cols[c]+=vals[u]
    if L[u]!=-1: b.append((L[u],c-1))
    if R[u]!=-1: b.append((R[u],c+1))
print(' '.join(str(cols[k]) for k in sorted(cols)))`,
    },
    {
      title: "Downward Path Sum Count",
      treasure: "Prefix Tree Counter",
      intro: "Count how many downward vertical paths inside a rooted tree sum to target T (paths may start and end at any ancestor/descendant pair).",
      statement: "Given N nodes (1..N) with signed weights w[1..N], target T, and N - 1 tree edges rooted at 1, count nonempty downward paths summing to T.",
      input: "First line: N and T. Second line: N weights. Next N - 1 lines: edges u v.",
      output: "One integer: count of downward paths summing to T.",
      constraints: "1 <= N <= 50000; -10^7 <= w[i], T <= 10^7.",
      samples: [
        ["5 8\n10 5 -3 3 2\n1 2\n1 3\n2 4\n2 5\n", "1", "Only downward path 2->4 sums 5 + 3 = 8."],
        ["3 3\n1 2 2\n1 2\n1 3\n", "2", "1->2 and 1->3 each sum to 3."],
      ],
      hidden: [
        ["1 5\n5\n", "1"],
        ["3 0\n0 0 0\n1 2\n2 3\n", "6"],
        ["4 4\n1 3 1 3\n1 2\n2 3\n3 4\n", "3"],
      ],
      hints: [
        "Use prefix sum hashmap along the active root-to-node DFS stack, just like 1D subarray sum equals K!",
        "Add freq[curSum - T], increment freq[curSum], recurse children, and decrement freq[curSum] when backtracking.",
        "Start freq[0] = 1 cleanly.",
      ],
      editorial: "Prefix sum frequency maps along root-to-leaf paths answer downward path sum queries in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; long long T; cin>>n>>T; vector<long long>w(n+1); for(int i=1;i<=n;i++)cin>>w[i];
vector<vector<int>>g(n+1); for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
unordered_map<long long,long long>cnt; cnt[0]=1; long long ans=0;
function<void(int,int,long long)> dfs=[&](int u,int p,long long s){
s+=w[u]; ans+=cnt[s-T]; cnt[s]++; for(int v:g[u])if(v!=p)dfs(v,u,s); cnt[s]--;};
dfs(1,0,0); cout<<ans;`,
      java: String.raw`int n=integer(); long T=num(); long[] w=new long[n+1]; for(int i=1;i<=n;i++)w[i]=num();
List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
Map<Long,Long> cnt=new HashMap<>(); cnt.put(0L,1L); long[] ans={0};
class D{void f(int u,int p,long s){s+=w[u]; ans[0]+=cnt.getOrDefault(s-T,0L); cnt.put(s,cnt.getOrDefault(s,0L)+1);
for(int v:g[u])if(v!=p)f(v,u,s); cnt.put(s,cnt.get(s)-1);}}
new D().f(1,0,0); System.out.print(ans[0]);`,
      py: String.raw`import sys
from collections import defaultdict
sys.setrecursionlimit(100000)
n=I(); T=I(); w=[0]+[I() for _ in range(n)]; g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
cnt=defaultdict(int); cnt[0]=1; ans=0
def f(u,p,s):
    global ans
    s+=w[u]; ans+=cnt[s-T]; cnt[s]+=1
    for v in g[u]:
        if v!=p: f(v,u,s)
    cnt[s]-=1
f(1,0,0); print(ans)`,
    },
    {
      title: "Rebuild Binary Tree Postorder",
      treasure: "Preorder-Inorder Synthesizer",
      intro: "Reconstruct a unique binary tree from its preorder and inorder sequences (distinct values) and emit its postorder sequence.",
      statement: "Given N distinct values, preorder[0..N-1], and inorder[0..N-1], output the tree's postorder traversal.",
      input: "First line: N. Second line: N preorder integers. Third line: N inorder integers.",
      output: "N postorder integers separated by spaces.",
      constraints: "1 <= N <= 5000.",
      samples: [
        ["5\n3 9 20 15 7\n9 3 15 20 7\n", "9 15 7 20 3", "Root 3 splits left [9] and right [15,20,7]."],
        ["1\n7\n7\n", "7", "Single node."],
      ],
      hidden: [
        ["3\n1 2 3\n2 1 3\n", "2 3 1"],
        ["3\n1 2 3\n3 2 1\n", "3 2 1"],
        ["4\n10 5 2 8\n2 5 8 10\n", "2 8 5 10"],
      ],
      hints: [
        "Preorder[pL] is always the subtree root.",
        "Locate that root inside inorder[iL..iR] via an O(1) index lookup map to determine leftSize = pos - iL.",
        "Recurse left subtree, right subtree, then push root for postorder.",
      ],
      editorial: "Hash-indexed inorder splitting builds postorder directly in O(N) time.",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<int>pre(n),in(n),out; unordered_map<int,int>pos;
for(int&x:pre)cin>>x; for(int i=0;i<n;i++){cin>>in[i];pos[in[i]]=i;}
function<void(int,int,int,int)> dfs=[&](int pl,int pr,int il,int ir){if(pl>pr)return;
int root=pre[pl],m=pos[root],ls=m-il; dfs(pl+1,pl+ls,il,m-1); dfs(pl+ls+1,pr,m+1,ir); out.push_back(root);};
dfs(0,n-1,0,n-1); for(int i=0;i<n;i++){if(i)cout<<' ';cout<<out[i];}`,
      java: String.raw`int n=integer(); int[] pre=new int[n],in=new int[n]; Map<Integer,Integer> pos=new HashMap<>();
for(int i=0;i<n;i++)pre[i]=integer(); for(int i=0;i<n;i++){in[i]=integer();pos.put(in[i],i);}
StringBuilder sb=new StringBuilder();
class D{void f(int pl,int pr,int il,int ir){if(pl>pr)return; int root=pre[pl],m=pos.get(root),ls=m-il;
f(pl+1,pl+ls,il,m-1); f(pl+ls+1,pr,m+1,ir); if(sb.length()>0)sb.append(' '); sb.append(root);}}
new D().f(0,n-1,0,n-1); System.out.print(sb);`,
      py: String.raw`import sys
sys.setrecursionlimit(20000)
n=I(); pre=[I() for _ in range(n)]; ino=[I() for _ in range(n)]; pos={v:i for i,v in enumerate(ino)}; out=[]
def f(pl,pr,il,ir):
    if pl>pr: return
    root=pre[pl]; m=pos[root]; ls=m-il
    f(pl+1,pl+ls,il,m-1); f(pl+ls+1,pr,m+1,ir); out.append(str(root))
f(0,n-1,0,n-1); print(' '.join(out))`,
    },
    {
      title: "Right Horizon Tree View",
      treasure: "Rightmost Profile Scanner",
      intro: "Observe a binary tree strictly from the right side and print the rightmost node visible at every depth level top-to-bottom.",
      statement: "Given N level-order tokens ('null' for missing children), print the rightmost visible integer at each depth top-to-bottom.",
      input: "First line: N. Second line: N level-order tokens.",
      output: "Space-separated rightmost values per depth.",
      constraints: "1 <= N <= 50000.",
      samples: [
        ["7\n1 2 3 null 5 null 4\n", "1 3 4", "Depth 0:1, Depth 1:3, Depth 2:4."],
        ["4\n1 2 null 3\n", "1 2 3", "Left-leaning branch remains visible from the right."],
      ],
      hidden: [
        ["1\n9\n", "9"],
        ["5\n1 2 3 4 null\n", "1 3 4"],
        ["3\n1 2 3\n", "1 3"],
      ],
      hints: [
        "Run standard left-to-right BFS level by level.",
        "At each level of size sz, emit the last element processed at that level.",
        "Works regardless of whether right subtree is shorter than left.",
      ],
      editorial: "Capturing the final element of every BFS level queue captures exact right-side visibility in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<string>tok(n); for(auto&s:tok)cin>>s;
vector<int>vals(n),L(n,-1),R(n,-1); vals[0]=stoi(tok[0]); queue<int>q; q.push(0); int idx=1;
while(!q.empty()&&idx<n){int u=q.front();q.pop();
if(idx<n&&tok[idx]!="null"){vals[idx]=stoi(tok[idx]);L[u]=idx;q.push(idx);} idx++;
if(idx<n&&tok[idx]!="null"){vals[idx]=stoi(tok[idx]);R[u]=idx;q.push(idx);} idx++;}
queue<int>b; b.push(0); bool f=false;
while(!b.empty()){int sz=b.size(),last=0; while(sz--){int u=b.front();b.pop();last=vals[u];if(L[u]!=-1)b.push(L[u]);if(R[u]!=-1)b.push(R[u]);}
if(f)cout<<' ';cout<<last;f=true;}`,
      java: String.raw`int n=integer(); String[] tok=new String[n]; for(int i=0;i<n;i++)tok[i]=token();
int[] vals=new int[n],L=new int[n],R=new int[n]; Arrays.fill(L,-1); Arrays.fill(R,-1);
vals[0]=Integer.parseInt(tok[0]); Queue<Integer> q=new ArrayDeque<>(); q.add(0); int idx=1;
while(!q.isEmpty()&&idx<n){int u=q.poll();
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Integer.parseInt(tok[idx]);L[u]=idx;q.add(idx);} idx++;
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Integer.parseInt(tok[idx]);R[u]=idx;q.add(idx);} idx++;}
Queue<Integer> b=new ArrayDeque<>(); b.add(0); StringBuilder sb=new StringBuilder();
while(!b.isEmpty()){int sz=b.size(),last=0; while(sz-->0){int u=b.poll();last=vals[u];if(L[u]!=-1)b.add(L[u]);if(R[u]!=-1)b.add(R[u]);}
if(sb.length()>0)sb.append(' '); sb.append(last);} System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); tok=[next(tokens).decode() for _ in range(n)]
vals=[0]*n; L=[-1]*n; R=[-1]*n; vals[0]=int(tok[0]); q=deque([0]); idx=1
while q and idx<n:
    u=q.popleft()
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); L[u]=idx; q.append(idx)
    idx+=1
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); R[u]=idx; q.append(idx)
    idx+=1
b=deque([0]); out=[]
while b:
    last=0
    for _ in range(len(b)):
        u=b.popleft(); last=vals[u]
        if L[u]!=-1: b.append(L[u])
        if R[u]!=-1: b.append(R[u])
    out.append(str(last))
print(' '.join(out))`,
    },
    {
      title: "Root-to-Leaf Binary Path Sum",
      treasure: "Bitwise Canopy Accumulator",
      intro: "Every node carries a bit 0 or 1. Each root-to-leaf path encodes a binary integer; sum all root-to-leaf numbers.",
      statement: "Given N level-order tokens ('0', '1', or 'null'), compute the decimal sum of all root-to-leaf binary numbers modulo 1000000007.",
      input: "First line: N. Second line: N tokens ('0', '1', or 'null').",
      output: "One integer modulo 1000000007.",
      constraints: "1 <= N <= 50000; tree height <= 1000.",
      samples: [
        ["7\n1 0 1 0 1 0 1\n", "22", "(100)+(101)+(110)+(111) = 4+5+6+7 = 22."],
        ["1\n1\n", "1", "Single leaf value 1."],
      ],
      hidden: [
        ["3\n1 0 1\n", "5"],
        ["1\n0\n", "0"],
        ["4\n1 1 null 0\n", "6"],
      ],
      hints: [
        "Carry cur = (parentVal * 2 + bit) % M along BFS from root.",
        "Whenever a node has neither left nor right child (leaf), add cur to total sum mod M.",
        "Handles arbitrarily deep trees iteratively.",
      ],
      editorial: "BFS state carrying rolling modular binary value sums all root-to-leaf paths in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<string>tok(n); for(auto&s:tok)cin>>s;
const long long M=1000000007; vector<int>vals(n),L(n,-1),R(n,-1); vals[0]=stoi(tok[0]); queue<int>q; q.push(0); int idx=1;
while(!q.empty()&&idx<n){int u=q.front();q.pop();
if(idx<n&&tok[idx]!="null"){vals[idx]=stoi(tok[idx]);L[u]=idx;q.push(idx);} idx++;
if(idx<n&&tok[idx]!="null"){vals[idx]=stoi(tok[idx]);R[u]=idx;q.push(idx);} idx++;}
queue<pair<int,long long>>b; b.push({0,vals[0]}); long long ans=0;
while(!b.empty()){auto[u,c]=b.front();b.pop(); if(L[u]==-1&&R[u]==-1)ans=(ans+c)%M;
if(L[u]!=-1)b.push({L[u],(c*2+vals[L[u]])%M}); if(R[u]!=-1)b.push({R[u],(c*2+vals[R[u]])%M});}
cout<<ans;`,
      java: String.raw`int n=integer(); String[] tok=new String[n]; for(int i=0;i<n;i++)tok[i]=token();
long M=1000000007L; int[] vals=new int[n],L=new int[n],R=new int[n]; Arrays.fill(L,-1); Arrays.fill(R,-1);
vals[0]=Integer.parseInt(tok[0]); Queue<Integer> q=new ArrayDeque<>(); q.add(0); int idx=1;
while(!q.isEmpty()&&idx<n){int u=q.poll();
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Integer.parseInt(tok[idx]);L[u]=idx;q.add(idx);} idx++;
if(idx<n&&!tok[idx].equals("null")){vals[idx]=Integer.parseInt(tok[idx]);R[u]=idx;q.add(idx);} idx++;}
Queue<long[]> b=new ArrayDeque<>(); b.add(new long[]{0,vals[0]}); long ans=0;
while(!b.isEmpty()){long[] cur=b.poll(); int u=(int)cur[0]; long c=cur[1];
if(L[u]==-1&&R[u]==-1)ans=(ans+c)%M;
if(L[u]!=-1)b.add(new long[]{L[u],(c*2+vals[L[u]])%M}); if(R[u]!=-1)b.add(new long[]{R[u],(c*2+vals[R[u]])%M});}
System.out.print(ans);`,
      py: String.raw`from collections import deque
M=10**9+7; n=I(); tok=[next(tokens).decode() for _ in range(n)]
vals=[0]*n; L=[-1]*n; R=[-1]*n; vals[0]=int(tok[0]); q=deque([0]); idx=1
while q and idx<n:
    u=q.popleft()
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); L[u]=idx; q.append(idx)
    idx+=1
    if idx<n and tok[idx]!="null": vals[idx]=int(tok[idx]); R[u]=idx; q.append(idx)
    idx+=1
b=deque([(0,vals[0])]); ans=0
while b:
    u,c=b.popleft()
    if L[u]==-1 and R[u]==-1: ans=(ans+c)%M
    if L[u]!=-1: b.append((L[u],(c*2+vals[L[u]])%M))
    if R[u]!=-1: b.append((R[u],(c*2+vals[R[u]])%M))
print(ans)`,
    },
    {
      title: "Spore Spread Time in Tree",
      treasure: "Radial BFS Propagator",
      intro: "A bioluminescent pulse starts at node S and spreads across every adjacent tree edge in 1 second. Compute seconds until all N nodes light up.",
      statement: "Given N nodes (1..N), starting node S, and N - 1 undirected tree edges, print the time for the pulse to reach the farthest node.",
      input: "First line: N and S. Next N - 1 lines: edges u v.",
      output: "One integer: seconds until every node is reached (0 if N == 1).",
      constraints: "1 <= S <= N <= 50000.",
      samples: [
        ["6 3\n1 2\n1 3\n2 4\n2 5\n3 6\n", "3", "Path 3->1->2->4 takes 3 seconds."],
        ["1 1\n", "0", "Already at S."],
      ],
      hidden: [
        ["4 2\n1 2\n2 3\n3 4\n", "2"],
        ["2 2\n1 2\n", "1"],
        ["5 1\n1 2\n1 3\n1 4\n1 5\n", "1"],
      ],
      hints: [
        "Notice this is simply maximum BFS distance starting from source S!",
        "No root rebuilding needed — undirected edges directly run BFS from S.",
        "Return max distance observed.",
      ],
      editorial: "Single BFS rooted at start node S computes radial tree propagation time in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n,s; cin>>n>>s; vector<vector<int>>g(n+1);
for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>d(n+1,-1); queue<int>q; d[s]=0; q.push(s); int ans=0;
while(!q.empty()){int u=q.front();q.pop();ans=max(ans,d[u]);for(int v:g[u])if(d[v]==-1){d[v]=d[u]+1;q.push(v);}}
cout<<ans;`,
      java: String.raw`int n=integer(),s=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] d=new int[n+1]; Arrays.fill(d,-1); Queue<Integer> q=new ArrayDeque<>(); d[s]=0; q.add(s); int ans=0;
while(!q.isEmpty()){int u=q.poll(); ans=Math.max(ans,d[u]); for(int v:g[u])if(d[v]==-1){d[v]=d[u]+1;q.add(v);}}
System.out.print(ans);`,
      py: String.raw`from collections import deque
n=I(); s=I(); g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
d=[-1]*(n+1); d[s]=0; q=deque([s]); ans=0
while q:
    u=q.popleft(); ans=max(ans,d[u])
    for v in g[u]:
        if d[v]==-1: d[v]=d[u]+1; q.append(v)
print(ans)`,
    },
    {
      title: "Maximum Independent Node Weight",
      treasure: "Take-Skip Tree DP",
      intro: "Select a subset of nodes with maximum total weight such that no two adjacent connected nodes are both selected.",
      statement: "Given N nodes (1..N) with nonnegative weights w[1..N] and N - 1 tree edges, compute the maximum weight of an independent set.",
      input: "First line: N. Second line: N nonnegative integers w[1..N]. Next N - 1 lines: edges u v.",
      output: "One integer: maximum independent set weight.",
      constraints: "1 <= N <= 50000; 0 <= w[i] <= 10^9.",
      samples: [
        ["5\n3 4 5 1 3\n1 2\n1 3\n2 4\n2 5\n", "9", "Select node 3 (5), node 4 (1), node 5 (3) = 9."],
        ["3\n10 5 5\n1 2\n1 3\n", "10", "Pick root 10 or leaves 5+5 = 10."],
      ],
      hidden: [
        ["1\n7\n", "7"],
        ["2\n4 9\n1 2\n", "9"],
        ["4\n10 100 10 100\n1 2\n2 3\n3 4\n", "200"],
      ],
      hints: [
        "Root at 1 and track dp[u][0] (skip u) and dp[u][1] (take u).",
        "Initialize dp[u][1] = w[u], dp[u][0] = 0.",
        "Reverse-BFS bottom-up: dp[p][1] += dp[u][0], dp[p][0] += max(dp[u][0], dp[u][1]).",
      ],
      editorial: "Iterative bottom-up House-Robber Tree DP resolves take/skip transitions in O(N).",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<long long>tk(n+1),sk(n+1,0); for(int i=1;i<=n;i++)cin>>tk[i];
vector<vector<int>>g(n+1); for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>ord,p(n+1,0); queue<int>q; q.push(1); p[1]=-1;
while(!q.empty()){int u=q.front();q.pop();ord.push_back(u);for(int v:g[u])if(!p[v]){p[v]=u;q.push(v);}}
for(int i=n-1;i>=1;i--){int u=ord[i],par=p[u]; tk[par]+=sk[u]; sk[par]+=max(sk[u],tk[u]);}
cout<<max(tk[1],sk[1]);`,
      java: String.raw`int n=integer(); long[] tk=new long[n+1],sk=new long[n+1]; for(int i=1;i<=n;i++)tk[i]=num();
List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] ord=new int[n],p=new int[n+1]; p[1]=-1; int h=0,t=0; ord[t++]=1;
while(h<t){int u=ord[h++];for(int v:g[u])if(p[v]==0){p[v]=u;ord[t++]=v;}}
for(int i=n-1;i>=1;i--){int u=ord[i],par=p[u]; tk[par]+=sk[u]; sk[par]+=Math.max(sk[u],tk[u]);}
System.out.print(Math.max(tk[1],sk[1]));`,
      py: String.raw`from collections import deque
n=I(); tk=[0]+[I() for _ in range(n)]; sk=[0]*(n+1); g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
p=[0]*(n+1); p[1]=-1; q=deque([1]); ord_=[]
while q:
    u=q.popleft(); ord_.append(u)
    for v in g[u]:
        if p[v]==0: p[v]=u; q.append(v)
for u in reversed(ord_[1:]):
    par=p[u]; tk[par]+=sk[u]; sk[par]+=max(sk[u],tk[u])
print(max(tk[1],sk[1]))`,
    },
    {
      title: "Sum of Distances in Tree",
      treasure: "Boss Core: Rerooting Canopy DP",
      intro: "Boss Trial: For EVERY node u = 1..N in an unweighted tree, compute the sum of edge distances from u to all other N - 1 nodes in O(N) total time!",
      statement: "Given N nodes (1..N) and N - 1 undirected tree edges, print N integers giving the sum of distances from node i to every other node for i = 1..N.",
      input: "First line: N. Next N - 1 lines: edges u and v.",
      output: "N space-separated integers.",
      constraints: "1 <= N <= 50000.",
      samples: [
        ["6\n1 2\n1 3\n3 4\n3 5\n3 6\n", "8 12 6 10 10 10", "Node 3 minimizes total distance (sum 6)."],
        ["1\n", "0", "Single node has distance sum 0."],
      ],
      hidden: [
        ["2\n1 2\n", "1 1"],
        ["4\n1 2\n2 3\n3 4\n", "6 4 4 6"],
        ["3\n1 2\n1 3\n", "2 3 3"],
      ],
      hints: [
        "Run bottom-up pass from root 1 to compute subSize[u] and ans[1] (sum of depths from 1).",
        "Run top-down reroot pass from root 1 to child v: moving root from u to v brings subSize[v] nodes 1 closer and (N - subSize[v]) nodes 1 farther!",
        "So ans[v] = ans[u] + N - 2 * subSize[v].",
      ],
      editorial: "Two iterative BFS passes (bottom-up subtree size + top-down rerooting) compute all N distance sums in O(N) time.",
      time: "O(N)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<vector<int>>g(n+1);
for(int i=0;i<n-1;i++){int u,v;cin>>u>>v;g[u].push_back(v);g[v].push_back(u);}
vector<int>ord,p(n+1,0),sz(n+1,1),d(n+1,0); vector<long long>ans(n+1,0);
queue<int>q; q.push(1); p[1]=-1;
while(!q.empty()){int u=q.front();q.pop();ord.push_back(u);ans[1]+=d[u];for(int v:g[u])if(!p[v]){p[v]=u;d[v]=d[u]+1;q.push(v);}}
for(int i=n-1;i>=1;i--)sz[p[ord[i]]]+=sz[ord[i]];
for(int i=1;i<n;i++){int v=ord[i]; ans[v]=ans[p[v]]+n-2LL*sz[v];}
for(int i=1;i<=n;i++){if(i>1)cout<<' ';cout<<ans[i];}`,
      java: String.raw`int n=integer(); List<Integer>[] g=new ArrayList[n+1]; for(int i=1;i<=n;i++)g[i]=new ArrayList<>();
for(int i=0;i<n-1;i++){int u=integer(),v=integer();g[u].add(v);g[v].add(u);}
int[] ord=new int[n],p=new int[n+1],sz=new int[n+1],d=new int[n+1]; Arrays.fill(sz,1); long[] ans=new long[n+1];
p[1]=-1; int h=0,t=0; ord[t++]=1;
while(h<t){int u=ord[h++]; ans[1]+=d[u]; for(int v:g[u])if(p[v]==0){p[v]=u;d[v]=d[u]+1;ord[t++]=v;}}
for(int i=n-1;i>=1;i--)sz[p[ord[i]]]+=sz[ord[i]];
for(int i=1;i<n;i++){int v=ord[i]; ans[v]=ans[p[v]]+n-2L*sz[v];}
StringBuilder sb=new StringBuilder(); for(int i=1;i<=n;i++){if(i>1)sb.append(' ');sb.append(ans[i]);} System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); g=[[] for _ in range(n+1)]
for _ in range(n-1): u=I(); v=I(); g[u].append(v); g[v].append(u)
p=[0]*(n+1); p[1]=-1; sz=[1]*(n+1); d=[0]*(n+1); ans=[0]*(n+1); q=deque([1]); ord_=[]
while q:
    u=q.popleft(); ord_.append(u); ans[1]+=d[u]
    for v in g[u]:
        if p[v]==0: p[v]=u; d[v]=d[u]+1; q.append(v)
for v in reversed(ord_[1:]): sz[p[v]]+=sz[v]
for v in ord_[1:]: ans[v]=ans[p[v]]+n-2*sz[v]
print(' '.join(map(str,ans[1:])))`,
    },
  ],
  9
);

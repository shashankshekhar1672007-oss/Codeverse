const { build } = require("./build");

module.exports = build(
  "linked-isles",
  [
    {
      title: "Remove Nth Node From Tail",
      treasure: "Tail Offset Gauge",
      intro: "Excise the k-th node counting backward from the end of a linked cargo chain in one pass.",
      statement: "Given n integers representing a singly linked list and 1-based k from the end, remove that node and print remaining values (or EMPTY).",
      input: "First line: n and k. Second line: n integers.",
      output: "Remaining list values separated by spaces, or EMPTY.",
      constraints: "1 <= k <= n <= 50000.",
      samples: [
        ["5 2\n1 2 3 4 5\n", "1 2 3 5", "Removing 2nd from end (4) leaves 1 2 3 5."],
        ["1 1\n9\n", "EMPTY", "Removing the only node leaves an empty list."],
      ],
      hidden: [
        ["2 2\n10 20\n", "20"],
        ["4 1\n7 8 9 10\n", "7 8 9"],
        ["3 3\n1 2 3\n", "2 3"],
      ],
      hints: [
        "Advance fast pointer k steps ahead of slow pointer.",
        "When fast reaches the tail, slow sits right before target index n - k.",
        "Index n - k is skipped in output.",
      ],
      editorial: "Maintaining a k-step gap identifies the target removal position (n - k) cleanly in one pass.",
      time: "O(n)",
      space: "O(n)",
      cpp: `int n,k; cin>>n>>k; vector<int>a(n); for(int&x:a)cin>>x; int drop=n-k; bool any=false;
for(int i=0;i<n;i++)if(i!=drop){if(any)cout<<' ';cout<<a[i];any=true;} if(!any)cout<<"EMPTY";`,
      java: `int n=integer(),k=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer(); int drop=n-k;
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++)if(i!=drop){if(sb.length()>0)sb.append(' ');sb.append(a[i]);}
System.out.print(sb.length()==0?"EMPTY":sb.toString());`,
      py: `n=I(); k=I(); a=[I() for _ in range(n)]; drop=n-k
res=[str(x) for i,x in enumerate(a) if i!=drop]
print(' '.join(res) if res else "EMPTY")`,
    },
    {
      title: "Odd-Even Tether Partition",
      treasure: "Parity Link Splitter",
      intro: "Group all 1-based odd-indexed nodes ahead of all even-indexed nodes while keeping relative order within each parity.",
      statement: "Given a singly linked list of n values (1-based positions), output all values at odd positions followed by all values at even positions.",
      input: "First line: n. Second line: n integers.",
      output: "Reordered n integers separated by spaces.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["5\n1 2 3 4 5\n", "1 3 5 2 4", "Odd positions (1,3,5) precede even positions (2,4)."],
        ["4\n10 20 30 40\n", "10 30 20 40", "Odd positions 10, 30 followed by 20, 40."],
      ],
      hidden: [
        ["1\n7\n", "7"],
        ["2\n8 9\n", "8 9"],
        ["6\n2 1 3 5 6 4\n", "2 3 6 1 5 4"],
      ],
      hints: [
        "Walk two chains: odd pointer skips by +2 starting at index 0, even pointer starts at index 1.",
        "Attach evenHead behind the odd tail.",
        "Keep relative ordering intact.",
      ],
      editorial: "Splitting into odd-position and even-position chains preserves internal order and finishes in O(n).",
      time: "O(n)",
      space: "O(1) extra on linked nodes",
      cpp: `int n; cin>>n; vector<int>a(n); for(int&x:a)cin>>x; bool f=false;
for(int i=0;i<n;i+=2){if(f)cout<<' ';cout<<a[i];f=true;}
for(int i=1;i<n;i+=2){cout<<' '<<a[i];}`,
      java: `int n=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer(); StringBuilder sb=new StringBuilder();
for(int i=0;i<n;i+=2){if(sb.length()>0)sb.append(' ');sb.append(a[i]);}
for(int i=1;i<n;i+=2){sb.append(' ').append(a[i]);} System.out.print(sb);`,
      py: `n=I(); a=[I() for _ in range(n)]
print(' '.join(map(str, a[0::2]+a[1::2])))`,
    },
    {
      title: "Palindrome Tether Check",
      treasure: "Symmetric Chain Seal",
      intro: "Verify whether the sequence of node values reads identically forward and backward.",
      statement: "Given n integers in a singly linked list, print YES if the list is a palindrome and NO otherwise.",
      input: "First line: n. Second line: n integers.",
      output: "YES or NO.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["4\n1 2 2 1\n", "YES", "1 2 2 1 is symmetric."],
        ["3\n1 2 3\n", "NO", "Ends differ (1 != 3)."],
      ],
      hidden: [
        ["1\n5\n", "YES"],
        ["5\n1 2 3 2 1\n", "YES"],
        ["4\n1 2 1 2\n", "NO"],
      ],
      hints: [
        "Find middle via fast/slow pointers, reverse second half in-place, and compare both halves.",
        "Odd lengths skip the center element automatically.",
        "Check symmetry across all i vs n - 1 - i.",
      ],
      editorial: "Middle-split + in-place second-half reversal checks linked list symmetry in O(n) time and O(1) space.",
      time: "O(n)",
      space: "O(1) auxiliary",
      cpp: `int n; cin>>n; vector<int>a(n); for(int&x:a)cin>>x;
for(int l=0,r=n-1;l<r;l++,r--)if(a[l]!=a[r]){cout<<"NO";return 0;} cout<<"YES";`,
      java: `int n=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
for(int l=0,r=n-1;l<r;l++,r--)if(a[l]!=a[r]){System.out.print("NO");return;} System.out.print("YES");`,
      py: `n=I(); a=[I() for _ in range(n)]; print("YES" if a==a[::-1] else "NO")`,
    },
    {
      title: "Purge All Duplicate Links",
      treasure: "Strict Distinct Valve",
      intro: "Remove EVERY value appearing more than once in a sorted linked chain (leaving only strictly unique numbers).",
      statement: "Given a sorted list of n integers, drop every value that occurs 2 or more times and print surviving values (or EMPTY).",
      input: "First line: n. Second line: n sorted integers.",
      output: "Space-separated strictly unique integers, or EMPTY.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["7\n1 2 3 3 4 4 5\n", "1 2 5", "3 and 4 appeared more than once so every copy is removed."],
        ["5\n1 1 1 2 3\n", "2 3", "All 1s are dropped cleanly."],
      ],
      hidden: [
        ["4\n1 1 2 2\n", "EMPTY"],
        ["1\n8\n", "8"],
        ["5\n-3 -3 -1 0 0\n", "-1"],
      ],
      hints: [
        "Advance while a[j] == a[i].",
        "Keep value a[i] ONLY when run length (j - i) equals 1.",
        "Emit EMPTY if all numbers repeat.",
      ],
      editorial: "Skipping maximal equal runs keeps only singletons (j - i == 1) in O(n) time.",
      time: "O(n)",
      space: "O(1) extra on linked nodes",
      cpp: `int n; cin>>n; vector<int>a(n); for(int&x:a)cin>>x; bool any=false;
for(int i=0;i<n;){int j=i;while(j<n&&a[j]==a[i])j++;if(j-i==1){if(any)cout<<' ';cout<<a[i];any=true;}i=j;}
if(!any)cout<<"EMPTY";`,
      java: `int n=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer(); StringBuilder sb=new StringBuilder();
for(int i=0;i<n;){int j=i;while(j<n&&a[j]==a[i])j++;if(j-i==1){if(sb.length()>0)sb.append(' ');sb.append(a[i]);}i=j;}
System.out.print(sb.length()==0?"EMPTY":sb.toString());`,
      py: `n=I(); a=[I() for _ in range(n)]; out=[]; i=0
while i<n:
    j=i
    while j<n and a[j]==a[i]: j+=1
    if j-i==1: out.append(str(a[i]))
    i=j
print(' '.join(out) if out else "EMPTY")`,
    },
    {
      title: "Rotate Linked Ring by K",
      treasure: "Cyclic Tail Splice",
      intro: "Rotate a singly linked chain rightward by K steps by connecting tail to head and cutting at n - (K mod n).",
      statement: "Given n integers and integer k >= 0, shift the list right by k places and output the resulting sequence.",
      input: "First line: n and k. Second line: n integers.",
      output: "n rotated integers separated by spaces.",
      constraints: "1 <= n <= 50000; 0 <= k <= 10^9.",
      samples: [
        ["5 2\n1 2 3 4 5\n", "4 5 1 2 3", "Last 2 nodes move to front."],
        ["3 4\n0 1 2\n", "2 0 1", "k mod 3 = 1 rotates right by 1."],
      ],
      hidden: [
        ["4 0\n1 2 3 4\n", "1 2 3 4"],
        ["1 100\n9\n", "9"],
        ["4 4\n5 6 7 8\n", "5 6 7 8"],
      ],
      hints: [
        "Set r = k % n. If r == 0, nothing moves.",
        "The new head begins at index (n - r).",
        "Output elements from (n - r) wrapping around mod n.",
      ],
      editorial: "Connecting tail to head turns right rotation by r = k % n into cutting after node n - r - 1.",
      time: "O(n)",
      space: "O(1) extra on linked nodes",
      cpp: `int n; long long k; cin>>n>>k; vector<int>a(n); for(int&x:a)cin>>x;
int r=k%n; for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[(n-r+i)%n];}`,
      java: `int n=integer(); long k=num(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
int r=(int)(k%n); StringBuilder sb=new StringBuilder();
for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[(n-r+i)%n]);} System.out.print(sb);`,
      py: `n=I(); r=I()%n; a=[I() for _ in range(n)]
res=a[-r:]+a[:-r] if r else a
print(' '.join(map(str,res)))`,
    },
    {
      title: "Partition Chain Around X",
      treasure: "Dual Bucket Coupler",
      intro: "Stable-partition linked nodes so every value < x precedes every value >= x, keeping original relative order inside both groups.",
      statement: "Given n integers and pivot x, output all values < x in original order followed by all values >= x in original order.",
      input: "First line: n and x. Second line: n integers.",
      output: "n partitioned integers separated by spaces.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i], x <= 10^9.",
      samples: [
        ["6 3\n1 4 3 2 5 2\n", "1 2 2 4 3 5", "1,2,2 (<3) precede 4,3,5 (>=3) with relative order intact."],
        ["2 2\n2 1\n", "1 2", "1 precedes 2."],
      ],
      hidden: [
        ["4 0\n-1 5 -2 3\n", "-1 -2 5 3"],
        ["3 10\n1 2 3\n", "1 2 3"],
        ["3 -5\n1 2 3\n", "1 2 3"],
      ],
      hints: [
        "Build two dummy tails: small (< x) and large (>= x).",
        "Append each visited node to its matching tail without altering relative sequence.",
        "Concatenate small list followed by large list.",
      ],
      editorial: "Two sub-chains collect < x and >= x stably in O(n) time.",
      time: "O(n)",
      space: "O(1) extra on nodes",
      cpp: `int n; long long x; cin>>n>>x; vector<long long>lo,hi;
for(int i=0;i<n;i++){long long v;cin>>v;if(v<x)lo.push_back(v);else hi.push_back(v);}
bool f=false; for(auto v:lo){if(f)cout<<' ';cout<<v;f=true;}
for(auto v:hi){if(f)cout<<' ';cout<<v;f=true;}`,
      java: `int n=integer(); long x=num(); List<Long>lo=new ArrayList<>(),hi=new ArrayList<>();
for(int i=0;i<n;i++){long v=num();if(v<x)lo.add(v);else hi.add(v);}
StringBuilder sb=new StringBuilder();
for(long v:lo){if(sb.length()>0)sb.append(' ');sb.append(v);}
for(long v:hi){if(sb.length()>0)sb.append(' ');sb.append(v);} System.out.print(sb);`,
      py: `n=I(); x=I(); a=[I() for _ in range(n)]
print(' '.join(map(str,[v for v in a if v<x]+[v for v in a if v>=x])))`,
    },
    {
      title: "Pairwise Tether Swap",
      treasure: "Adjacent Pair Switch",
      intro: "Swap every adjacent pair of nodes (1st with 2nd, 3rd with 4th, leaving an unpaired tail alone).",
      statement: "Given n integers, swap adjacent pairs in place: (0,1), (2,3), ... and output the final sequence.",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers after pairwise swaps.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["4\n1 2 3 4\n", "2 1 4 3", "Pairs (1,2) and (3,4) swap."],
        ["5\n1 2 3 4 5\n", "2 1 4 3 5", "Trailing 5 remains unchanged."],
      ],
      hidden: [
        ["1\n9\n", "9"],
        ["2\n7 8\n", "8 7"],
        ["6\n10 20 30 40 50 60\n", "20 10 40 30 60 50"],
      ],
      hints: [
        "Step i += 2 while i + 1 < n.",
        "Swap node i and node i + 1.",
        "Trailing odd node stays in place.",
      ],
      editorial: "Swapping pairs at even indices with i + 1 runs in O(n) time.",
      time: "O(n)",
      space: "O(1) extra",
      cpp: `int n; cin>>n; vector<int>a(n); for(int&x:a)cin>>x;
for(int i=0;i+1<n;i+=2)swap(a[i],a[i+1]);
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}`,
      java: `int n=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
for(int i=0;i+1<n;i+=2){int t=a[i];a[i]=a[i+1];a[i+1]=t;}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[i]);}
System.out.print(sb);`,
      py: `n=I(); a=[I() for _ in range(n)]
for i in range(0,n-1,2): a[i],a[i+1]=a[i+1],a[i]
print(' '.join(map(str,a)))`,
    },
    {
      title: "Linked Telemetry Addition",
      treasure: "Carry Propagator Link",
      intro: "Add two non-negative multi-digit numbers stored least-significant digit first across linked lists.",
      statement: "Given n digits for list A and m digits for list B (each 0..9, least-significant digit at index 0), output their sum in the same least-significant-first digit order.",
      input: "First line: n and m. Second line: n digits of A. Third line: m digits of B.",
      output: "Space-separated digits of A + B (least-significant first).",
      constraints: "1 <= n, m <= 50000.",
      samples: [
        ["3 3\n2 4 3\n5 6 4\n", "7 0 8", "342 + 465 = 807 -> [7, 0, 8]."],
        ["2 1\n9 9\n1\n", "0 0 1", "99 + 1 = 100 -> [0, 0, 1]."],
      ],
      hidden: [
        ["1 1\n0\n0\n", "0"],
        ["3 2\n9 9 9\n9 9\n", "8 9 0 1"],
        ["1 3\n5\n5 9 9\n", "0 0 0 1"],
      ],
      hints: [
        "Iterate while i < n or j < m or carry > 0.",
        "Emit total % 10 and carry total / 10 cleanly.",
        "Do not convert to 64-bit integers since numbers can have 50000 digits.",
      ],
      editorial: "Streaming digit addition propagates carries across uneven chain lengths in O(max(n, m)).",
      time: "O(max(n, m))",
      space: "O(max(n, m))",
      cpp: `int n,m; cin>>n>>m; vector<int>a(n),b(m); for(int&x:a)cin>>x; for(int&x:b)cin>>x;
int i=0,j=0,c=0; bool f=false;
while(i<n||j<m||c){int s=c+(i<n?a[i++]:0)+(j<m?b[j++]:0); if(f)cout<<' ';cout<<s%10; f=true; c=s/10;}`,
      java: `int n=integer(),m=integer(); int[] a=new int[n],b=new int[m];
for(int i=0;i<n;i++)a[i]=integer(); for(int i=0;i<m;i++)b[i]=integer();
int i=0,j=0,c=0; StringBuilder sb=new StringBuilder();
while(i<n||j<m||c>0){int s=c+(i<n?a[i++]:0)+(j<m?b[j++]:0); if(sb.length()>0)sb.append(' '); sb.append(s%10); c=s/10;}
System.out.print(sb);`,
      py: `n=I(); m=I(); a=[I() for _ in range(n)]; b=[I() for _ in range(m)]
i=j=c=0; out=[]
while i<n or j<m or c:
    s=c+(a[i] if i<n else 0)+(b[j] if j<m else 0)
    i+=1; j+=1; out.append(str(s%10)); c=s//10
print(' '.join(out))`,
    },
    {
      title: "Y-Fork Chain Merge Point",
      treasure: "Converging Pointer Beacon",
      intro: "Two directed chains of lengths n and m may share a suffix of length c > 0. Determine where their two pointers meet without extra visited sets.",
      statement: "Given N nodes labeled 1..N with successor array next[1..N] (0 = null), plus heads h1 and h2, find the first shared node ID reached by both walks (guaranteed to end in 0), or -1 if disjoint.",
      input: "First line: N, h1, h2. Next line: N integers next[1..N].",
      output: "First common node ID or -1.",
      constraints: "1 <= N <= 50000; 1 <= h1, h2 <= N; acyclic chains ending at 0.",
      samples: [
        ["5 1 2\n3 4 5 5 0\n", "5", "Chain 1: 1->3->5, Chain 2: 2->4->5 meet at 5."],
        ["4 1 3\n2 0 4 0\n", "-1", "Disjoint chains 1->2 and 3->4."],
      ],
      hidden: [
        ["3 1 1\n2 3 0\n", "1"],
        ["6 1 2\n4 3 4 5 6 0\n", "4"],
        ["2 1 2\n0 0\n", "-1"],
      ],
      hints: [
        "Walk p from h1 and q from h2.",
        "When p hits 0 switch to h2; when q hits 0 switch to h1.",
        "Both traverse total length L1 + L2 and meet simultaneously at the junction (or both hit 0 together).",
      ],
      editorial: "Head-switching aligns prefix difference in O(N) time and O(1) extra space.",
      time: "O(N)",
      space: "O(1) extra",
      cpp: `int n,h1,h2; cin>>n>>h1>>h2; vector<int>nx(n+1); for(int i=1;i<=n;i++)cin>>nx[i];
int p=h1,q=h2; while(p!=q){p=p?nx[p]:h2; q=q?nx[q]:h1;} cout<<(p?p:-1);`,
      java: `int n=integer(),h1=integer(),h2=integer(); int[] nx=new int[n+1]; for(int i=1;i<=n;i++)nx[i]=integer();
int p=h1,q=h2; while(p!=q){p=(p!=0)?nx[p]:h2; q=(q!=0)?nx[q]:h1;} System.out.print(p!=0?p:-1);`,
      py: `n=I(); h1=I(); h2=I(); nx=[0]+[I() for _ in range(n)]
p,q=h1,h2
while p!=q: p=nx[p] if p else h2; q=nx[q] if q else h1
print(p if p else -1)`,
    },
    {
      title: "Merge K Sorted Tether Streams",
      treasure: "K-Way Heap Combiner",
      intro: "Merge K independently sorted linked chains into one globally sorted output chain.",
      statement: "Given k sorted lists (each preceded by its length li), merge all values into a single ascending sequence.",
      input: "First line: k. Next k lines: li followed by li ascending integers.",
      output: "All merged values separated by spaces (or EMPTY if total length is 0).",
      constraints: "1 <= k <= 5000; sum of li <= 100000.",
      samples: [
        ["3\n3 1 4 5\n3 1 3 4\n2 2 6\n", "1 1 2 3 4 4 5 6", "All 3 sorted chains merged ascending."],
        ["2\n0\n2 5 9\n", "5 9", "Empty first chain ignored safely."],
      ],
      hidden: [
        ["1\n0\n", "EMPTY"],
        ["3\n1 -5\n2 -3 4\n1 0\n", "-5 -3 0 4"],
        ["2\n3 10 20 30\n3 15 25 35\n", "10 15 20 25 30 35"],
      ],
      hints: [
        "Store the current head (val, listIdx, posIdx) of every nonempty list in a min-heap.",
        "Pop smallest element, append to answer, and push next element from the same list.",
        "Check total empty case.",
      ],
      editorial: "A size-k min-heap extracts each minimum across k heads in O(N log k) total time.",
      time: "O(N log k)",
      space: "O(k + N)",
      cpp: `int k; cin>>k; vector<vector<long long>> ls(k);
using T=tuple<long long,int,int>; priority_queue<T,vector<T>,greater<T>> pq;
for(int i=0;i<k;i++){int m;cin>>m;ls[i].resize(m);for(auto&x:ls[i])cin>>x;if(m>0)pq.push({ls[i][0],i,0});}
if(pq.empty()){cout<<"EMPTY";return 0;} bool f=false;
while(!pq.empty()){auto[v,i,j]=pq.top();pq.pop();if(f)cout<<' ';cout<<v;f=true;if(j+1<(int)ls[i].size())pq.push({ls[i][j+1],i,j+1});}`,
      java: `int k=integer(); long[][] ls=new long[k][];
PriorityQueue<long[]> pq=new PriorityQueue<>((x,y)->Long.compare(x[0],y[0]));
for(int i=0;i<k;i++){int m=integer();ls[i]=new long[m];for(int j=0;j<m;j++)ls[i][j]=num();if(m>0)pq.add(new long[]{ls[i][0],i,0});}
if(pq.isEmpty()){System.out.print("EMPTY");return;} StringBuilder sb=new StringBuilder();
while(!pq.isEmpty()){long[] t=pq.poll(); if(sb.length()>0)sb.append(' '); sb.append(t[0]);
int i=(int)t[1],j=(int)t[2]+1; if(j<ls[i].length)pq.add(new long[]{ls[i][j],i,j});}
System.out.print(sb);`,
      py: `import heapq
k=I(); ls=[]; pq=[]
for i in range(k):
    m=I(); row=[I() for _ in range(m)]; ls.append(row)
    if m>0: heapq.heappush(pq,(row[0],i,0))
if not pq: print("EMPTY")
else:
    out=[]
    while pq:
        v,i,j=heapq.heappop(pq); out.append(str(v))
        if j+1<len(ls[i]): heapq.heappush(pq,(ls[i][j+1],i,j+1))
    print(' '.join(out))`,
    },
    {
      title: "Reverse Sub-Chain [L, R]",
      treasure: "Window Inverter Clip",
      intro: "Invert the nodes strictly between 1-based positions L and R inclusive while leaving surrounding anchors intact.",
      statement: "Given n integers and 1-based range [L, R], reverse nodes L..R inclusive and output the whole list.",
      input: "First line: n, L, R. Second line: n integers.",
      output: "n space-separated integers.",
      constraints: "1 <= L <= R <= n <= 50000.",
      samples: [
        ["5 2 4\n1 2 3 4 5\n", "1 4 3 2 5", "Positions 2..4 reverse from 2,3,4 to 4,3,2."],
        ["3 1 3\n7 8 9\n", "9 8 7", "Entire chain reverses."],
      ],
      hidden: [
        ["4 3 3\n1 2 3 4\n", "1 2 3 4"],
        ["5 1 2\n10 20 30 40 50\n", "20 10 30 40 50"],
        ["2 1 2\n5 9\n", "9 5"],
      ],
      hints: [
        "Walk to node L-1, then perform R - L iterative front-insertions after prev.",
        "Reverse slice [L-1 .. R-1].",
        "Verify single-node L == R leaves array identical.",
      ],
      editorial: "Standard sublist head-insertion reverses nodes L..R in one pass with O(1) extra memory.",
      time: "O(n)",
      space: "O(1) extra",
      cpp: `int n,l,r; cin>>n>>l>>r; vector<int>a(n); for(int&x:a)cin>>x;
reverse(a.begin()+l-1,a.begin()+r);
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}`,
      java: `int n=integer(),l=integer()-1,r=integer()-1; int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
while(l<r){int t=a[l];a[l++]=a[r];a[r--]=t;}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[i]);}
System.out.print(sb);`,
      py: `n=I(); l=I()-1; r=I(); a=[I() for _ in range(n)]
a[l:r]=reversed(a[l:r]); print(' '.join(map(str,a)))`,
    },
    {
      title: "Split Chain Into K Balanced Parts",
      treasure: "Quotient Remainder Divider",
      intro: "Divide an n-node linked chain into k consecutive sub-chains whose sizes differ by at most 1 (larger parts first).",
      statement: "Given n values and integer k, split the list into k parts and output k lines: each line prints the elements of that part, or EMPTY if a part has size 0.",
      input: "First line: n and k. Second line: n integers.",
      output: "k lines describing each part.",
      constraints: "1 <= n <= 10000; 1 <= k <= 1000.",
      samples: [
        ["3 5\n1 2 3\n", "1\n2\n3\nEMPTY\nEMPTY", "First 3 parts get 1 element each; last 2 are empty."],
        ["7 3\n1 2 3 4 5 6 7\n", "1 2 3\n4 5\n6 7", "Sizes 3, 2, 2 with remainder 1 placed on first part."],
      ],
      hidden: [
        ["5 1\n9 8 7 6 5\n", "9 8 7 6 5"],
        ["4 2\n10 20 30 40\n", "10 20\n30 40"],
        ["1 3\n42\n", "42\nEMPTY\nEMPTY"],
      ],
      hints: [
        "Base size q = n / k and extra parts count r = n % k.",
        "Part p (0-indexed) receives q + (p < r ? 1 : 0) nodes.",
        "Advance head pointer across each chunk.",
      ],
      editorial: "Splitting into q + (p < n % k) nodes per segment keeps adjacent part lengths balanced within 1.",
      time: "O(n + k)",
      space: "O(n)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<int>a(n); for(int&x:a)cin>>x;
int q=n/k,r=n%k,idx=0;
for(int p=0;p<k;p++){int sz=q+(p<r); if(sz==0)cout<<"EMPTY\n"; else{for(int j=0;j<sz;j++){if(j)cout<<' ';cout<<a[idx++];}cout<<'\n';}}`,
      java: String.raw`int n=integer(),k=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
int q=n/k,r=n%k,idx=0; StringBuilder sb=new StringBuilder();
for(int p=0;p<k;p++){int sz=q+(p<r?1:0); if(sz==0)sb.append("EMPTY\n"); else{for(int j=0;j<sz;j++){if(j>0)sb.append(' ');sb.append(a[idx++]);}sb.append('\n');}}
System.out.print(sb.toString().trim());`,
      py: String.raw`n=I(); k=I(); a=[I() for _ in range(n)]; q,r=divmod(n,k); idx=0; out=[]
for p in range(k):
    sz=q+(1 if p<r else 0)
    if sz==0: out.append("EMPTY")
    else: out.append(' '.join(map(str,a[idx:idx+sz]))); idx+=sz
print('\n'.join(out))`,
    },
    {
      title: "Folded Ribbon Reorder",
      treasure: "Inward Zip Coupler",
      intro: "Interleave nodes from outside ends inward: L0, Ln-1, L1, Ln-2, ...",
      statement: "Given n integers, reorder them as a[0], a[n-1], a[1], a[n-2], ... and output the folded sequence.",
      input: "First line: n. Second line: n integers.",
      output: "n folded integers separated by spaces.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["5\n1 2 3 4 5\n", "1 5 2 4 3", "Fold outside-in: 1, 5, 2, 4, 3."],
        ["4\n10 20 30 40\n", "10 40 20 30", "10, 40, 20, 30."],
      ],
      hidden: [
        ["1\n7\n", "7"],
        ["2\n3 9\n", "3 9"],
        ["6\n1 2 3 4 5 6\n", "1 6 2 5 3 4"],
      ],
      hints: [
        "Find midpoint, reverse second half, and merge two halves alternatingly.",
        "Equivalently maintain pointers l = 0, r = n - 1 emitting alternatingly.",
        "Handle l == r middle element once.",
      ],
      editorial: "Middle-split + second-half reversal + alternating zip achieves O(n) time and O(1) linked space.",
      time: "O(n)",
      space: "O(1) extra on linked nodes",
      cpp: `int n; cin>>n; vector<int>a(n); for(int&x:a)cin>>x;
int l=0,r=n-1; bool f=false;
while(l<=r){if(f)cout<<' ';cout<<a[l++];f=true; if(l<=r){cout<<' '<<a[r--];}}`,
      java: `int n=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
int l=0,r=n-1; StringBuilder sb=new StringBuilder();
while(l<=r){if(sb.length()>0)sb.append(' '); sb.append(a[l++]); if(l<=r)sb.append(' ').append(a[r--]);}
System.out.print(sb);`,
      py: `n=I(); a=[I() for _ in range(n)]; l=0; r=n-1; out=[]
while l<=r:
    out.append(str(a[l])); l+=1
    if l<=r: out.append(str(a[r])); r-=1
print(' '.join(out))`,
    },
    {
      title: "Functional Tether Cycle Entry",
      treasure: "Floyd Cycle Core",
      intro: "Follow functional links starting at node 1 until entering a cycle. Identify BOTH the cycle entry node and cycle length.",
      statement: "Given N nodes 1..N where next[i] in 0..N (1 <= next[i] <= N if cyclic), walk from node 1. If the walk reaches 0, print 0 0. Otherwise print entryNode and cycleLength.",
      input: "First line: N. Second line: N integers next[1..N].",
      output: "Two integers: entryNode and cycleLength (or 0 0 if acyclic).",
      constraints: "1 <= N <= 50000; 0 <= next[i] <= N.",
      samples: [
        ["5\n2 3 4 5 3\n", "3 3", "1->2->3->4->5->3 enters cycle at 3 of length 3."],
        ["4\n2 3 4 0\n", "0 0", "Path terminates at 0 without cycling."],
      ],
      hidden: [
        ["1\n1\n", "1 1"],
        ["4\n2 3 4 1\n", "1 4"],
        ["6\n2 3 4 5 6 4\n", "4 3"],
      ],
      hints: [
        "Advance slow = next[slow], fast = next[next[fast]].",
        "If fast or next[fast] becomes 0, no cycle exists -> output 0 0.",
        "Upon collision, reset p = 1 and advance p and slow 1 step at a time to locate entryNode, then walk slow one full loop for cycleLength.",
      ],
      editorial: "Floyd's Tortoise and Hare finds cycle entry and exact cycle length in O(N) time and O(1) space.",
      time: "O(N)",
      space: "O(1) extra",
      cpp: `int n; cin>>n; vector<int>nx(n+1); for(int i=1;i<=n;i++)cin>>nx[i];
int s=1,f=1; while(f&&nx[f]){s=nx[s];f=nx[nx[f]];if(s==f)break;}
if(!f||!nx[f]){cout<<"0 0";return 0;}
int p=1; while(p!=s){p=nx[p];s=nx[s];}
int len=1,q=nx[p]; while(q!=p){q=nx[q];len++;}
cout<<p<<' '<<len;`,
      java: `int n=integer(); int[] nx=new int[n+1]; for(int i=1;i<=n;i++)nx[i]=integer();
int s=1,f=1; while(f!=0&&nx[f]!=0){s=nx[s];f=nx[nx[f]];if(s==f)break;}
if(f==0||nx[f]==0){System.out.print("0 0");return;}
int p=1; while(p!=s){p=nx[p];s=nx[s];}
int len=1,q=nx[p]; while(q!=p){q=nx[q];len++;}
System.out.print(p+" "+len);`,
      py: `n=I(); nx=[0]+[I() for _ in range(n)]; s=f=1
while f and nx[f]:
    s=nx[s]; f=nx[nx[f]]
    if s==f: break
if not f or not nx[f]: print("0 0")
else:
    p=1
    while p!=s: p=nx[p]; s=nx[s]
    l=1; q=nx[p]
    while q!=p: q=nx[q]; l+=1
    print(p,l)`,
    },
    {
      title: "Doubly-Linked LRU Cache Log",
      treasure: "LRU Eviction Core",
      intro: "Simulate an O(1) capacity-C LRU cache supporting PUT key value and GET key operations, printing all GET results.",
      statement: "Given capacity C and Q operations ('PUT k v' or 'GET k'), print one line per GET returning its value or -1 if absent/evicted.",
      input: "First line: C and Q. Next Q lines: PUT k v or GET k.",
      output: "One integer per GET command.",
      constraints: "1 <= C <= 5000; 1 <= Q <= 20000.",
      samples: [
        ["2 7\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 1\nGET 3\n", "10\n-1\n10\n30", "GET 1 refreshes key 1 so PUT 3 evicts key 2."],
        ["1 4\nPUT 5 50\nPUT 6 60\nGET 5\nGET 6\n", "-1\n60", "Capacity 1 evicts 5 immediately on PUT 6."],
      ],
      hidden: [
        ["2 4\nGET 9\nPUT 9 1\nPUT 9 2\nGET 9\n", "-1\n2"],
        ["3 5\nPUT 1 1\nPUT 2 2\nPUT 3 3\nGET 1\nGET 3\n", "1\n3"],
        ["2 6\nPUT 1 5\nPUT 2 6\nPUT 1 9\nPUT 3 7\nGET 2\nGET 1\n", "-1\n9"],
      ],
      hints: [
        "Combine a hash map (key -> node/iterator) with a doubly-linked recency list.",
        "Both GET hit and PUT refresh move the node to Most Recently Used front.",
        "When size exceeds C on new key insert, evict Least Recently Used tail.",
      ],
      editorial: "Hash map + doubly-linked list handles GET, PUT, move-to-front, and eviction in O(1) amortized time per query.",
      time: "O(Q)",
      space: "O(C)",
      cpp: String.raw`int cap,q; cin>>cap>>q; list<pair<int,int>> lru; unordered_map<int,list<pair<int,int>>::iterator> mp;
while(q--){string op;cin>>op;if(op=="PUT"){int k,v;cin>>k>>v;if(mp.count(k)){mp[k]->second=v;lru.splice(lru.begin(),lru,mp[k]);}
else{if((int)lru.size()==cap){mp.erase(lru.back().first);lru.pop_back();} lru.push_front({k,v});mp[k]=lru.begin();}}
else{int k;cin>>k;if(!mp.count(k))cout<<-1<<'\n';else{lru.splice(lru.begin(),lru,mp[k]);cout<<mp[k]->second<<'\n';}}}`,
      java: String.raw`int cap=integer(),q=integer();
LinkedHashMap<Integer,Integer> lru=new LinkedHashMap<>(cap,0.75f,true){protected boolean removeEldestEntry(Map.Entry<Integer,Integer>e){return size()>cap;}};
StringBuilder sb=new StringBuilder();
while(q-->0){String op=token(); if(op.equals("PUT")){int k=integer(),v=integer(); lru.put(k,v);}
else{int k=integer(); sb.append(lru.getOrDefault(k,-1)).append('\n');}}
System.out.print(sb.toString().trim());`,
      py: String.raw`from collections import OrderedDict
cap=I(); q=I(); lru=OrderedDict(); out=[]
for _ in range(q):
    op=next(tokens).decode()
    if op=="PUT":
        k=I(); v=I()
        if k in lru: lru.move_to_end(k)
        lru[k]=v
        if len(lru)>cap: lru.popitem(last=False)
    else:
        k=I()
        if k in lru: lru.move_to_end(k); out.append(str(lru[k]))
        else: out.append("-1")
print('\n'.join(out))`,
    },
    {
      title: "Reverse Tether in K-Groups",
      treasure: "Boss Core: K-Group Coupler",
      intro: "Boss Trial: Reverse consecutive k-sized groups along a singly linked list, leaving any final group smaller than k untouched.",
      statement: "Given n integers and positive integer k, reverse every complete contiguous block of size k and leave trailing remainder (< k nodes) in original order.",
      input: "First line: n and k. Second line: n integers.",
      output: "n integers after k-group reversal.",
      constraints: "1 <= k <= n <= 50000.",
      samples: [
        ["5 2\n1 2 3 4 5\n", "2 1 4 3 5", "Blocks [1,2] and [3,4] reverse; remainder [5] stays."],
        ["5 3\n1 2 3 4 5\n", "3 2 1 4 5", "Block [1,2,3] reverses; remainder [4,5] stays."],
      ],
      hidden: [
        ["6 3\n1 2 3 4 5 6\n", "3 2 1 6 5 4"],
        ["4 1\n9 8 7 6\n", "9 8 7 6"],
        ["4 4\n1 2 3 4\n", "4 3 2 1"],
      ],
      hints: [
        "Walk i in steps of k only while i + k <= n.",
        "Reverse slice [i .. i + k - 1].",
        "Stop once fewer than k nodes remain.",
      ],
      editorial: "Checking k-node lookahead before reversing each segment preserves the incomplete trailing suffix cleanly in O(n).",
      time: "O(n)",
      space: "O(1) extra",
      cpp: `int n,k; cin>>n>>k; vector<int>a(n); for(int&x:a)cin>>x;
for(int i=0;i+k<=n;i+=k)reverse(a.begin()+i,a.begin()+i+k);
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}`,
      java: `int n=integer(),k=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
for(int i=0;i+k<=n;i+=k){for(int l=i,r=i+k-1;l<r;l++,r--){int t=a[l];a[l]=a[r];a[r]=t;}}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[i]);}
System.out.print(sb);`,
      py: `n=I(); k=I(); a=[I() for _ in range(n)]
for i in range(0,n-k+1,k): a[i:i+k]=reversed(a[i:i+k])
print(' '.join(map(str,a)))`,
    },
  ],
  9
);

const { build } = require("./build");

module.exports = build(
  "dynamic-programming-dimension",
  [
    {
      title: "Minimum Energy Stair Climb",
      treasure: "Step Cost Accumulator",
      intro: "Climb n temporal steps by paying step[i] energy whenever landing on i (you may start at step 0 or step 1, advancing +1 or +2 steps to pass index n-1).",
      statement: "Given n step costs cost[0..n-1] (n >= 2), compute minimum total energy to step past index n - 1 starting from either step 0 or step 1.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: minimum climb cost.",
      constraints: "2 <= n <= 50000; 0 <= cost[i] <= 10^6.",
      samples: [
        ["3\n10 15 20\n", "15", "Start at index 1 (15) and jump 2 steps past top."],
        ["10\n1 100 1 1 1 100 1 1 100 1\n", "6", "Jump over all 100s paying 6 total."],
      ],
      hidden: [
        ["2\n5 9\n", "5"],
        ["4\n0 0 0 0\n", "0"],
        ["5\n10 1 1 10 1\n", "3"],
      ],
      hints: [
        "Set dp[0] = 0, dp[1] = 0 (representing free start before step 0 or step 1).",
        "Transition: dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]).",
        "Answer is dp[n].",
      ],
      editorial: "Rolling two-variable DP computes minimum stair climb cost in O(n) time and O(1) space.",
      time: "O(n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; vector<long long>c(n); for(auto&x:c)cin>>x;
long long a=0,b=0; for(int i=2;i<=n;i++){long long nxt=min(b+c[i-1],a+c[i-2]); a=b; b=nxt;} cout<<b;`,
      java: String.raw`int n=integer(); long[] c=new long[n]; for(int i=0;i<n;i++)c[i]=num();
long a=0,b=0; for(int i=2;i<=n;i++){long nxt=Math.min(b+c[i-1],a+c[i-2]); a=b; b=nxt;} System.out.print(b);`,
      py: String.raw`n=I(); c=[I() for _ in range(n)]; a=b=0
for i in range(2,n+1): a,b=b,min(b+c[i-1],a+c[i-2])
print(b)`,
    },
    {
      title: "Linear Vault Harvester",
      treasure: "Non-Adjacent Max Collector",
      intro: "Collect maximum total energy from n vaults in a line without harvesting two directly adjacent vaults.",
      statement: "Given n nonnegative integers a[0..n-1], find the maximum sum of a subset with no two adjacent indices.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: maximum non-adjacent sum.",
      constraints: "1 <= n <= 50000; 0 <= a[i] <= 10^9.",
      samples: [
        ["4\n1 2 3 1\n", "4", "Harvest 1 + 3 = 4."],
        ["5\n2 7 9 3 1\n", "12", "Harvest 2 + 9 + 1 = 12."],
      ],
      hidden: [
        ["1\n42\n", "42"],
        ["2\n8 5\n", "8"],
        ["4\n0 0 0 0\n", "0"],
      ],
      hints: [
        "At each index i choose between skipping (prev1) or robbing (prev2 + a[i]).",
        "Update prev2, prev1 = prev1, max(prev1, prev2 + x).",
        "O(n) time and O(1) space.",
      ],
      editorial: "Standard House-Robber DP rolls two scalar states linearly across the vault line.",
      time: "O(n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; long long p2=0,p1=0;
while(n--){long long x;cin>>x;long long cur=max(p1,p2+x);p2=p1;p1=cur;} cout<<p1;`,
      java: String.raw`int n=integer(); long p2=0,p1=0;
while(n-->0){long x=num(); long cur=Math.max(p1,p2+x); p2=p1; p1=cur;} System.out.print(p1);`,
      py: String.raw`n=I(); p2=p1=0
for _ in range(n): p2,p1=p1,max(p1,p2+I())
print(p1)`,
    },
    {
      title: "Circular Vault Ring",
      treasure: "Ring Robber Splitter",
      intro: "Same adjacent constraint as linear vaults, except vault 0 and vault n - 1 also border each other around a closed orbital ring!",
      statement: "Given n nonnegative integers arranged in a circle (index 0 adjacent to n-1 when n >= 2), find max sum without selecting adjacent vaults.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: maximum circular non-adjacent sum.",
      constraints: "1 <= n <= 50000; 0 <= a[i] <= 10^9.",
      samples: [
        ["3\n2 3 2\n", "3", "Cannot pair index 0 and 2 together."],
        ["4\n1 2 3 1\n", "4", "Pick index 0 (1) and index 2 (3)."],
      ],
      hidden: [
        ["1\n9\n", "9"],
        ["2\n4 7\n", "7"],
        ["5\n2 7 9 3 1\n", "11"],
      ],
      hints: [
        "If n == 1 return a[0].",
        "Because 0 and n-1 cannot both be taken, solve two linear subproblems: [0..n-2] and [1..n-1].",
        "Output max of both.",
      ],
      editorial: "Splitting the ring into two linear runs [0..n-2] and [1..n-1] avoids the boundary adjacency cleanly in O(n).",
      time: "O(n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x;
if(n==1){cout<<a[0];return 0;}
auto solve=[&](int l,int r){long long p2=0,p1=0;for(int i=l;i<=r;i++){long long c=max(p1,p2+a[i]);p2=p1;p1=c;}return p1;};
cout<<max(solve(0,n-2),solve(1,n-1));`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
if(n==1){System.out.print(a[0]);return;}
class R{long go(int l,int r){long p2=0,p1=0; for(int i=l;i<=r;i++){long c=Math.max(p1,p2+a[i]);p2=p1;p1=c;}return p1;}}
R r=new R(); System.out.print(Math.max(r.go(0,n-2),r.go(1,n-1)));`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]
def go(arr):
    p2=p1=0
    for x in arr: p2,p1=p1,max(p1,p2+x)
    return p1
print(a[0] if n==1 else max(go(a[:-1]),go(a[1:])))`,
    },
    {
      title: "Grid Routes Avoiding Rifts",
      treasure: "Blocked Lattice Counter",
      intro: "Count right-or-down grid paths from (0,0) to (R-1,C-1) avoiding blocked cells '1', modulo 1000000007.",
      statement: "Given R, C and an R x C grid of 0 (open) and 1 (blocked), count distinct Down/Right paths from (0,0) to (R-1,C-1) modulo 1000000007.",
      input: "First line: R and C. Next R lines: C integers in {0, 1}.",
      output: "One integer modulo 1000000007.",
      constraints: "1 <= R, C <= 500.",
      samples: [
        ["3 3\n0 0 0\n0 1 0\n0 0 0\n", "2", "Top-right corridor or bottom-left corridor."],
        ["2 2\n0 1\n0 0\n", "1", "Only down then right is open."],
      ],
      hidden: [
        ["1 1\n1\n", "0"],
        ["2 2\n0 0\n0 1\n", "0"],
        ["3 3\n0 0 0\n0 0 0\n0 0 0\n", "6"],
      ],
      hints: [
        "Set dp[j] = 0 whenever grid[i][j] == 1.",
        "Otherwise dp[j] = (dp[j] + dp[j - 1]) % M.",
        "Start dp[0] = (grid[0][0] == 0) ? 1 : 0.",
      ],
      editorial: "1D rolling-row DP counts lattice paths avoiding obstacles in O(R * C) time and O(C) space.",
      time: "O(R * C)",
      space: "O(C)",
      cpp: String.raw`int r,c; cin>>r>>c; const long long M=1000000007; vector<long long>dp(c,0);
for(int i=0;i<r;i++)for(int j=0;j<c;j++){int x;cin>>x;if(x==1)dp[j]=0; else if(i==0&&j==0)dp[j]=1; else if(j>0)dp[j]=(dp[j]+dp[j-1])%M;}
cout<<dp[c-1];`,
      java: String.raw`int r=integer(),c=integer(); long M=1000000007L; long[] dp=new long[c];
for(int i=0;i<r;i++)for(int j=0;j<c;j++){int x=integer(); if(x==1)dp[j]=0; else if(i==0&&j==0)dp[j]=1; else if(j>0)dp[j]=(dp[j]+dp[j-1])%M;}
System.out.print(dp[c-1]);`,
      py: String.raw`M=10**9+7; r=I(); c=I(); dp=[0]*c
for i in range(r):
    for j in range(c):
        x=I()
        if x==1: dp[j]=0
        elif i==0 and j==0: dp[j]=1
        elif j>0: dp[j]=(dp[j]+dp[j-1])%M
print(dp[-1])`,
    },
    {
      title: "Minimum Grid Fuel Path",
      treasure: "Weighted Lattice Accumulator",
      intro: "Move strictly Right or Down from top-left to bottom-right across positive-cost tiles, minimizing total fuel cost.",
      statement: "Given R, C and an R x C integer matrix, find minimum path sum from (0,0) to (R-1,C-1) moving only Right or Down.",
      input: "First line: R and C. Next R lines: C integers.",
      output: "One integer: minimum path cost.",
      constraints: "1 <= R, C <= 500; 0 <= cell <= 10^6.",
      samples: [
        ["3 3\n1 3 1\n1 5 1\n4 2 1\n", "7", "1 -> 3 -> 1 -> 1 -> 1 costs 7."],
        ["2 3\n1 2 3\n4 5 6\n", "12", "1 -> 2 -> 3 -> 6 costs 12."],
      ],
      hidden: [
        ["1 1\n9\n", "9"],
        ["1 4\n2 3 4 5\n", "14"],
        ["3 1\n5\n2\n3\n", "10"],
      ],
      hints: [
        "First row accumulates strictly from left; first column strictly from above.",
        "Inside cell (i, j): dp[j] = grid[i][j] + min(dp[j], dp[j - 1]).",
        "Use 64-bit integers.",
      ],
      editorial: "1D row DP evaluates minimum Right/Down lattice path cost in O(R * C) time and O(C) space.",
      time: "O(R * C)",
      space: "O(C)",
      cpp: String.raw`int r,c; cin>>r>>c; vector<long long>dp(c,4e18); dp[0]=0;
for(int i=0;i<r;i++)for(int j=0;j<c;j++){long long w;cin>>w; long long up=dp[j],lf=j?dp[j-1]:4e18; dp[j]=w+(i==0&&j==0?0:min(up,lf));}
cout<<dp[c-1];`,
      java: String.raw`int r=integer(),c=integer(); long INF=Long.MAX_VALUE/4; long[] dp=new long[c]; Arrays.fill(dp,INF); dp[0]=0;
for(int i=0;i<r;i++)for(int j=0;j<c;j++){long w=num(); long up=dp[j],lf=j>0?dp[j-1]:INF; dp[j]=w+(i==0&&j==0?0:Math.min(up,lf));}
System.out.print(dp[c-1]);`,
      py: String.raw`r=I(); c=I(); INF=10**18; dp=[INF]*c; dp[0]=0
for i in range(r):
    for j in range(c):
        w=I(); up=dp[j]; lf=dp[j-1] if j>0 else INF
        dp[j]=w+(0 if i==0 and j==0 else min(up,lf))
print(dp[-1])`,
    },
    {
      title: "0/1 Cargo Knapsack",
      treasure: "Capacity Matrix Core",
      intro: "Select a subset of n items (each weight w[i], value v[i], usable at most once) maximizing total value within weight cap C.",
      statement: "Given n items and capacity C, output maximum achievable total value for 0/1 Knapsack.",
      input: "First line: n and C. Next n lines: w[i] and v[i].",
      output: "One integer: maximum value.",
      constraints: "1 <= n <= 500; 0 <= C <= 10000; 1 <= w[i] <= 10000.",
      samples: [
        ["3 4\n4 20\n2 10\n2 15\n", "25", "Take items (2,10) and (2,15) totaling 25."],
        ["4 7\n1 1\n3 4\n4 5\n5 7\n", "9", "(3,4) + (4,5) = 9."],
      ],
      hidden: [
        ["2 0\n1 5\n2 9\n", "0"],
        ["1 5\n6 100\n", "0"],
        ["3 10\n3 30\n4 50\n5 60\n", "110"],
      ],
      hints: [
        "Maintain 1D array dp[0..C] initialized to 0.",
        "For each item (w, v), iterate capacity BACKWARD from C down to w.",
        "Update dp[c] = max(dp[c], dp[c - w] + v).",
      ],
      editorial: "Backward 1D capacity sweep resolves 0/1 Knapsack cleanly in O(n * C) time and O(C) space.",
      time: "O(n * C)",
      space: "O(C)",
      cpp: String.raw`int n,C; cin>>n>>C; vector<long long>dp(C+1,0);
while(n--){int w;long long v;cin>>w>>v;for(int c=C;c>=w;c--)dp[c]=max(dp[c],dp[c-w]+v);}
cout<<dp[C];`,
      java: String.raw`int n=integer(),C=integer(); long[] dp=new long[C+1];
while(n-->0){int w=integer(); long v=num(); for(int c=C;c>=w;c--)dp[c]=Math.max(dp[c],dp[c-w]+v);}
System.out.print(dp[C]);`,
      py: String.raw`n=I(); C=I(); dp=[0]*(C+1)
for _ in range(n):
    w=I(); v=I()
    for c in range(C,w-1,-1):
        if dp[c-w]+v>dp[c]: dp[c]=dp[c-w]+v
print(dp[C])`,
    },
    {
      title: "Coin Change Combinations II",
      treasure: "Unbounded Order Counter",
      intro: "Count how many combinations (order of coins does NOT matter) sum to amount A given unlimited copies of n coin denominations.",
      statement: "Given n distinct positive coin values and target A, count combinations summing to A modulo 1000000007.",
      input: "First line: n and A. Second line: n distinct coins.",
      output: "One integer modulo 1000000007.",
      constraints: "1 <= n <= 200; 0 <= A <= 10000.",
      samples: [
        ["3 5\n1 2 5\n", "4", "{5}, {2+2+1}, {2+1+1+1}, {1*5}."],
        ["1 3\n2\n", "0", "Odd target impossible with coin 2."],
      ],
      hidden: [
        ["2 0\n3 7\n", "1"],
        ["2 10\n5 10\n", "2"],
        ["3 4\n1 2 3\n", "4"],
      ],
      hints: [
        "Loop OUTER over coins and INNER FORWARD over sums c = coin..A!",
        "Outer-coin order guarantees combinations (1+2 counted once, never 2+1 separately).",
        "Initialize dp[0] = 1.",
      ],
      editorial: "Coin-outer forward DP counts unordered coin combinations modulo 10^9+7 in O(n * A) time.",
      time: "O(n * A)",
      space: "O(A)",
      cpp: String.raw`int n,A; cin>>n>>A; const long long M=1000000007; vector<long long>dp(A+1,0); dp[0]=1;
while(n--){int c;cin>>c;for(int s=c;s<=A;s++)dp[s]=(dp[s]+dp[s-c])%M;} cout<<dp[A];`,
      java: String.raw`int n=integer(),A=integer(); long M=1000000007L; long[] dp=new long[A+1]; dp[0]=1;
while(n-->0){int c=integer(); for(int s=c;s<=A;s++)dp[s]=(dp[s]+dp[s-c])%M;} System.out.print(dp[A]);`,
      py: String.raw`M=10**9+7; n=I(); A=I(); dp=[0]*(A+1); dp[0]=1
for _ in range(n):
    c=I()
    for s in range(c,A+1): dp[s]=(dp[s]+dp[s-c])%M
print(dp[A])`,
    },
    {
      title: "Patience Longest Increasing Subsequence",
      treasure: "Binary Tail Patience",
      intro: "Find the length of the longest strictly increasing subsequence in O(n log n) time across 50000 elements.",
      statement: "Given n integers, find the length of the longest strictly increasing subsequence (not necessarily contiguous).",
      input: "First line: n. Second line: n integers.",
      output: "One integer: LIS length.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["8\n10 9 2 5 3 7 101 18\n", "4", "[2,3,7,101] has length 4."],
        ["6\n0 1 0 3 2 3\n", "4", "[0,1,2,3]."],
      ],
      hidden: [
        ["4\n7 7 7 7\n", "1"],
        ["1\n5\n", "1"],
        ["5\n5 4 3 2 1\n", "1"],
      ],
      hints: [
        "Maintain sorted tails[k] = smallest ending element of an increasing subsequence of length k + 1.",
        "Use lower_bound to replace the first tail >= x (or append if x > all tails).",
        "Final tails.size() is the exact LIS length.",
      ],
      editorial: "Patience sorting with binary search maintains optimal subsequence tails in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>tails;
while(n--){long long x;cin>>x; auto it=lower_bound(tails.begin(),tails.end(),x); if(it==tails.end())tails.push_back(x); else *it=x;}
cout<<tails.size();`,
      java: String.raw`int n=integer(); long[] t=new long[n]; int len=0;
while(n-->0){long x=num(); int l=0,r=len; while(l<r){int m=(l+r)/2;if(t[m]<x)l=m+1;else r=m;} t[l]=x; if(l==len)len++;}
System.out.print(len);`,
      py: String.raw`import bisect
n=I(); tails=[]
for _ in range(n):
    x=I(); idx=bisect.bisect_left(tails,x)
    if idx==len(tails): tails.append(x)
    else: tails[idx]=x
print(len(tails))`,
    },
    {
      title: "Longest Common Subsequence",
      treasure: "Dual Sequence Matcher",
      intro: "Measure the length of the longest subsequence appearing in exact order inside both strings a and b.",
      statement: "Given two non-empty strings a and b, output their Longest Common Subsequence (LCS) length.",
      input: "Two whitespace-separated strings a and b.",
      output: "One integer: LCS length.",
      constraints: "1 <= |a|, |b| <= 2000.",
      samples: [
        ["abcde ace\n", "3", "'ace' is a subsequence of both."],
        ["abc def\n", "0", "Zero shared characters."],
      ],
      hidden: [
        ["abc abc\n", "3"],
        ["AGGTAB GXTXAYB\n", "4"],
        ["a b\n", "0"],
      ],
      hints: [
        "When a[i-1] == b[j-1], dp[i][j] = dp[i-1][j-1] + 1.",
        "Otherwise dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
        "Compress rows to 1D array of size |b| + 1.",
      ],
      editorial: "Rolling 1D dynamic programming finds exact LCS length in O(|a| * |b|) time and O(|b|) space.",
      time: "O(|a| * |b|)",
      space: "O(|b|)",
      cpp: String.raw`string a,b; cin>>a>>b; int n=a.size(),m=b.size(); vector<int>dp(m+1,0);
for(int i=1;i<=n;i++){vector<int>nd(m+1,0); for(int j=1;j<=m;j++)nd[j]=(a[i-1]==b[j-1])?dp[j-1]+1:max(dp[j],nd[j-1]); dp.swap(nd);}
cout<<dp[m];`,
      java: String.raw`String a=token(),b=token(); int n=a.length(),m=b.length(); int[] dp=new int[m+1];
for(int i=1;i<=n;i++){int[] nd=new int[m+1]; for(int j=1;j<=m;j++)nd[j]=(a.charAt(i-1)==b.charAt(j-1))?dp[j-1]+1:Math.max(dp[j],nd[j-1]); dp=nd;}
System.out.print(dp[m]);`,
      py: String.raw`a=next(tokens).decode(); b=next(tokens).decode(); n,m=len(a),len(b); dp=[0]*(m+1)
for ai in a:
    nd=[0]*(m+1)
    for j,bj in enumerate(b,1):
        nd[j]=dp[j-1]+1 if ai==bj else max(dp[j],nd[j-1])
    dp=nd
print(dp[m])`,
    },
    {
      title: "Equal Subset Sum Split",
      treasure: "Subset Parity Bitset",
      intro: "Determine whether n positive weights can partition cleanly into two disjoint subsets of equal total weight.",
      statement: "Given n positive integers (sum <= 40000), print YES if partitionable into two equal-sum subsets and NO otherwise.",
      input: "First line: n. Second line: n positive integers.",
      output: "YES or NO.",
      constraints: "1 <= n <= 500; sum(a) <= 40000.",
      samples: [
        ["4\n1 5 11 5\n", "YES", "{1,5,5} and {11} both sum to 11."],
        ["4\n1 2 3 5\n", "NO", "Total 11 is odd."],
      ],
      hidden: [
        ["1\n2\n", "NO"],
        ["2\n4 4\n", "YES"],
        ["5\n2 2 3 5 4\n", "YES"],
      ],
      hints: [
        "If sum is odd, return NO immediately.",
        "Solve subset sum for target = sum / 2 with backward 1D boolean array!",
        "Or in C++ use std::bitset<20001> bits; bits |= (bits << x) for blazing speed.",
      ],
      editorial: "Subset sum for half total using backward 1D DP (or bitset) determines equal split in O(n * sum).",
      time: "O(n * sum)",
      space: "O(sum)",
      cpp: String.raw`int n; cin>>n; vector<int>a(n); int s=0; for(int&x:a){cin>>x;s+=x;}
if(s&1){cout<<"NO";return 0;} int T=s/2; vector<char>dp(T+1,0); dp[0]=1;
for(int x:a)for(int j=T;j>=x;j--)if(dp[j-x])dp[j]=1; cout<<(dp[T]?"YES":"NO");`,
      java: String.raw`int n=integer(); int[] a=new int[n]; int s=0; for(int i=0;i<n;i++){a[i]=integer();s+=a[i];}
if((s&1)==1){System.out.print("NO");return;} int T=s/2; boolean[] dp=new boolean[T+1]; dp[0]=true;
for(int x:a)for(int j=T;j>=x;j--)if(dp[j-x])dp[j]=true; System.out.print(dp[T]?"YES":"NO");`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; s=sum(a)
if s&1: print("NO")
else:
    T=s//2; bs=1
    for x in a: bs|=(bs<<x)
    print("YES" if (bs>>T)&1 else "NO")`,
    },
    {
      title: "Signed Target Sum DP",
      treasure: "Subset Difference Counter",
      intro: "Assign '+' or '-' to every element in a[0..n-1] (up to 500 elements!) and count ways reaching target T modulo 1000000007.",
      statement: "Given n nonnegative integers (sum <= 20000) and target T, count assignments of +/- to all n numbers summing to T modulo 1000000007.",
      input: "First line: n and T. Second line: n nonnegative integers.",
      output: "One integer modulo 1000000007.",
      constraints: "1 <= n <= 500; sum(a) <= 20000; -20000 <= T <= 20000.",
      samples: [
        ["5 3\n1 1 1 1 1\n", "5", "5 ways to put one minus sign."],
        ["1 0\n0\n", "2", "+0 and -0 count as 2 ways."],
      ],
      hidden: [
        ["3 10\n1 2 3\n", "0"],
        ["4 0\n1 1 1 1\n", "6"],
        ["3 0\n0 0 0\n", "8"],
      ],
      hints: [
        "Split into positive subset P and negative subset N: P - N = T and P + N = S, so 2*P = S + T!",
        "If |T| > S or (S + T) is odd, answer is 0.",
        "Count subsets summing to (S + T) / 2 using backward 1D DP (starting j down to 0 so 0s double properly!).",
      ],
      editorial: "Algebraic reduction to subset sum (S + T) / 2 scales smoothly up to n=500 in O(n * sum).",
      time: "O(n * sum)",
      space: "O(sum)",
      cpp: String.raw`int n,T; cin>>n>>T; vector<int>a(n); int S=0; for(int&x:a){cin>>x;S+=x;}
if(abs(T)>S||(S+T)%2){cout<<0;return 0;} int P=(S+T)/2; const long long M=1000000007; vector<long long>dp(P+1,0); dp[0]=1;
for(int x:a)for(int j=P;j>=x;j--)dp[j]=(dp[j]+dp[j-x])%M; cout<<dp[P];`,
      java: String.raw`int n=integer(),T=integer(); int[] a=new int[n]; int S=0; for(int i=0;i<n;i++){a[i]=integer();S+=a[i];}
if(Math.abs(T)>S||(S+T)%2!=0){System.out.print(0);return;} int P=(S+T)/2; long M=1000000007L; long[] dp=new long[P+1]; dp[0]=1;
for(int x:a)for(int j=P;j>=x;j--)dp[j]=(dp[j]+dp[j-x])%M; System.out.print(dp[P]);`,
      py: String.raw`M=10**9+7; n=I(); T=I(); a=[I() for _ in range(n)]; S=sum(a)
if abs(T)>S or (S+T)%2: print(0)
else:
    P=(S+T)//2; dp=[0]*(P+1); dp[0]=1
    for x in a:
        for j in range(P,x-1,-1): dp[j]=(dp[j]+dp[j-x])%M
    print(dp[P])`,
    },
    {
      title: "Optimal Rod Revenue",
      treasure: "Unbounded Length Cutter",
      intro: "Cut a timeline rod of total length N into integer pieces of lengths 1..N (piece of length i sells for p[i]) maximizing revenue.",
      statement: "Given N and prices p[1..N], compute maximum revenue obtainable by cutting length N.",
      input: "First line: N. Second line: N prices p[1..N].",
      output: "One integer: maximum total revenue.",
      constraints: "1 <= N <= 3000; 0 <= p[i] <= 10^7.",
      samples: [
        ["8\n1 5 8 9 10 17 17 20\n", "22", "Cut into 2 and 6 for 5 + 17 = 22."],
        ["4\n1 5 8 9\n", "10", "Cut into 2 and 2 for 5 + 5 = 10."],
      ],
      hidden: [
        ["1\n7\n", "7"],
        ["3\n10 1 1\n", "30"],
        ["5\n2 5 7 8 20\n", "20"],
      ],
      hints: [
        "Define dp[len] = max revenue for rod length len.",
        "dp[len] = max_{1 <= cut <= len} (p[cut] + dp[len - cut]).",
        "Compute dp[1..N] iteratively in O(N^2).",
      ],
      editorial: "Unbounded knapsack over lengths 1..N finds optimal cut revenue in O(N^2) time.",
      time: "O(N^2)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; vector<long long>p(n+1),dp(n+1,0); for(int i=1;i<=n;i++)cin>>p[i];
for(int l=1;l<=n;l++)for(int c=1;c<=l;c++)dp[l]=max(dp[l],p[c]+dp[l-c]); cout<<dp[n];`,
      java: String.raw`int n=integer(); long[] p=new long[n+1],dp=new long[n+1]; for(int i=1;i<=n;i++)p[i]=num();
for(int l=1;l<=n;l++)for(int c=1;c<=l;c++)dp[l]=Math.max(dp[l],p[c]+dp[l-c]); System.out.print(dp[n]);`,
      py: String.raw`n=I(); p=[0]+[I() for _ in range(n)]; dp=[0]*(n+1)
for l in range(1,n+1): dp[l]=max(p[c]+dp[l-c] for c in range(1,l+1))
print(dp[n])`,
    },
    {
      title: "Matrix Chain Multiplication Cost",
      treasure: "Interval Parenthesization Core",
      intro: "Multiply n matrices with dimensions (d[i-1] x d[i]) for i = 1..n. Parenthesize multiplication to minimize total scalar multiplications.",
      statement: "Given n + 1 dimension integers d[0..n], compute minimum scalar multiplications to multiply the n matrices.",
      input: "First line: n (number of matrices). Second line: n + 1 positive dimensions.",
      output: "One integer: minimum multiplications (0 if n == 1).",
      constraints: "1 <= n <= 200; 1 <= d[i] <= 10^4.",
      samples: [
        ["3\n10 30 5 60\n", "4500", "((10x30)*(30x5))*(5x60) costs 1500 + 3000 = 4500."],
        ["4\n40 20 30 10 30\n", "26000", "Optimal parenthesization costs 26000."],
      ],
      hidden: [
        ["1\n10 20\n", "0"],
        ["2\n5 10 20\n", "1000"],
        ["3\n10 20 30 40\n", "18000"],
      ],
      hints: [
        "Define dp[i][j] = min cost to multiply matrices i..j (1-indexed).",
        "Increase chain length len from 2..n.",
        "Try split k in [i..j-1]: dp[i][j] = min(dp[i][k] + dp[k+1][j] + d[i-1] * d[k] * d[j]).",
      ],
      editorial: "Interval DP over subchain lengths 2..n solves optimal parenthesization in O(n^3).",
      time: "O(n^3)",
      space: "O(n^2)",
      cpp: String.raw`int n; cin>>n; vector<long long>d(n+1); for(auto&x:d)cin>>x;
vector<vector<long long>>dp(n+1,vector<long long>(n+1,0));
for(int len=2;len<=n;len++)for(int i=1;i+len-1<=n;i++){int j=i+len-1; dp[i][j]=4e18;
for(int k=i;k<j;k++)dp[i][j]=min(dp[i][j],dp[i][k]+dp[k+1][j]+d[i-1]*d[k]*d[j]);} cout<<dp[1][n];`,
      java: String.raw`int n=integer(); long[] d=new long[n+1]; for(int i=0;i<=n;i++)d[i]=num();
long[][] dp=new long[n+1][n+1];
for(int len=2;len<=n;len++)for(int i=1;i+len-1<=n;i++){int j=i+len-1; dp[i][j]=Long.MAX_VALUE/4;
for(int k=i;k<j;k++)dp[i][j]=Math.min(dp[i][j],dp[i][k]+dp[k+1][j]+d[i-1]*d[k]*d[j]);}
System.out.print(dp[1][n]);`,
      py: String.raw`n=I(); d=[I() for _ in range(n+1)]; dp=[[0]*(n+1) for _ in range(n+1)]; INF=10**18
for length in range(2,n+1):
    for i in range(1,n-length+2):
        j=i+length-1; best=INF
        for k in range(i,j):
            v=dp[i][k]+dp[k+1][j]+d[i-1]*d[k]*d[j]
            if v<best: best=v
        dp[i][j]=best
print(dp[1][n])`,
    },
    {
      title: "Longest Palindromic Subsequence",
      treasure: "Mirror Subsequence Lattice",
      intro: "Measure the longest subsequence (not necessarily contiguous) of string s that reads identically forward and backward.",
      statement: "Given non-empty lowercase string s, find the length of its longest palindromic subsequence.",
      input: "One lowercase string s.",
      output: "One integer: longest palindromic subsequence length.",
      constraints: "1 <= |s| <= 2000.",
      samples: [
        ["bbbab\n", "4", "'bbbb' is a subsequence of length 4."],
        ["cbbd\n", "2", "'bb' has length 2."],
      ],
      hidden: [
        ["a\n", "1"],
        ["agbdba\n", "5"],
        ["abcdef\n", "1"],
      ],
      hints: [
        "LPS(s) equals LCS(s, reverse(s))!",
        "Equivalently interval DP: if s[i] == s[j], dp[i][j] = 2 + dp[i+1][j-1], else max(dp[i+1][j], dp[i][j-1]).",
        "Using rolling LCS(s, rev) uses only O(|s|) memory!",
      ],
      editorial: "LCS against reversed string computes exact longest palindromic subsequence in O(|s|^2) time and O(|s|) space.",
      time: "O(|s|^2)",
      space: "O(|s|)",
      cpp: String.raw`string s; cin>>s; string r(s.rbegin(),s.rend()); int n=s.size(); vector<int>dp(n+1,0);
for(int i=1;i<=n;i++){vector<int>nd(n+1,0); for(int j=1;j<=n;j++)nd[j]=(s[i-1]==r[j-1])?dp[j-1]+1:max(dp[j],nd[j-1]); dp.swap(nd);}
cout<<dp[n];`,
      java: String.raw`String s=token(); String r=new StringBuilder(s).reverse().toString(); int n=s.length(); int[] dp=new int[n+1];
for(int i=1;i<=n;i++){int[] nd=new int[n+1]; for(int j=1;j<=n;j++)nd[j]=(s.charAt(i-1)==r.charAt(j-1))?dp[j-1]+1:Math.max(dp[j],nd[j-1]); dp=nd;}
System.out.print(dp[n]);`,
      py: String.raw`s=next(tokens).decode(); r=s[::-1]; n=len(s); dp=[0]*(n+1)
for si in s:
    nd=[0]*(n+1)
    for j,rj in enumerate(r,1): nd[j]=dp[j-1]+1 if si==rj else max(dp[j],nd[j-1])
    dp=nd
print(dp[n])`,
    },
    {
      title: "Burst Temporal Pods Interval DP",
      treasure: "Interval Balloon Core",
      intro: "Burst n pods numbered 0..n-1. Bursting pod k earns left * a[k] * right coins from remaining adjacent survivors (virtual 1s at outer ends). Maximize total coins.",
      statement: "Given n nonnegative pod values a[0..n-1], choose burst order maximizing total earned coins.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: maximum total coins.",
      constraints: "1 <= n <= 200; 0 <= a[i] <= 1000.",
      samples: [
        ["4\n3 1 5 8\n", "167", "Burst 1->5->3->8 earning 15+40+24+88? -> 167."],
        ["2\n1 5\n", "10", "Burst 1 (5) then 5 (5) = 10."],
      ],
      hidden: [
        ["1\n9\n", "9"],
        ["3\n2 3 4\n", "36"],
        ["4\n0 0 0 0\n", "0"],
      ],
      hints: [
        "Pad array with 1 at both ends: v = [1, ...a, 1].",
        "Instead of picking first pod, choose LAST pod k to burst inside open boundary (l, r)!",
        "Because k is burst last in (l, r), its neighbors at burst time are strictly v[l] and v[r] -> dp[l][r] = max(dp[l][k] + dp[k][r] + v[l]*v[k]*v[r]).",
      ],
      editorial: "Last-to-burst interval DP decouples left and right subproblems cleanly in O(n^3) time.",
      time: "O(n^3)",
      space: "O(n^2)",
      cpp: String.raw`int n; cin>>n; vector<long long>v(n+2,1); for(int i=1;i<=n;i++)cin>>v[i];
vector<vector<long long>>dp(n+2,vector<long long>(n+2,0));
for(int len=2;len<=n+1;len++)for(int l=0;l+len<=n+1;l++){int r=l+len; for(int k=l+1;k<r;k++)
dp[l][r]=max(dp[l][r],dp[l][k]+dp[k][r]+v[l]*v[k]*v[r]);} cout<<dp[0][n+1];`,
      java: String.raw`int n=integer(); long[] v=new long[n+2]; Arrays.fill(v,1); for(int i=1;i<=n;i++)v[i]=num();
long[][] dp=new long[n+2][n+2];
for(int len=2;len<=n+1;len++)for(int l=0;l+len<=n+1;l++){int r=l+len; for(int k=l+1;k<r;k++)
dp[l][r]=Math.max(dp[l][r],dp[l][k]+dp[k][r]+v[l]*v[k]*v[r]);} System.out.print(dp[0][n+1]);`,
      py: String.raw`n=I(); v=[1]+[I() for _ in range(n)]+[1]; dp=[[0]*(n+2) for _ in range(n+2)]
for length in range(2,n+2):
    for l in range(0,n+2-length):
        r=l+length; vl,vr=v[l],v[r]; best=0
        for k in range(l+1,r):
            val=dp[l][k]+dp[k][r]+vl*v[k]*vr
            if val>best: best=val
        dp[l][r]=best
print(dp[0][n+1])`,
    },
    {
      title: "Bitmask Hamiltonian Tour Cost",
      treasure: "Boss Core: Traveling Pilot DP",
      intro: "Boss Trial: Visit every star 0..N-1 starting from star 0, passing each star exactly once, and returning to star 0 using minimum total weighted travel cost.",
      statement: "Given N (2 <= N <= 14) and an N x N cost matrix C[i][j], compute minimum closed Hamiltonian tour cost starting and ending at 0.",
      input: "First line: N. Next N lines: N integers each.",
      output: "One integer: minimum TSP tour weight.",
      constraints: "2 <= N <= 14; 0 <= C[i][j] <= 10^6.",
      samples: [
        ["4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0\n", "80", "0->1->3->2->0 costs 10+25+30+15 = 80."],
        ["2\n0 5\n7 0\n", "12", "0->1->0 costs 5 + 7 = 12."],
      ],
      hidden: [
        ["3\n0 1 10\n10 0 2\n3 10 0\n", "6"],
        ["2\n0 0\n0 0\n", "0"],
        ["4\n0 1 4 9\n2 0 1 5\n6 3 0 1\n1 8 2 0\n", "4"],
      ],
      hints: [
        "Define dp[mask][last] = min cost visiting subset 'mask' (starting with bit 0) and ending at city 'last'.",
        "Start dp[1][0] = 0.",
        "Finally minimize dp[(1<<N) - 1][u] + C[u][0] over all u = 1..N-1.",
      ],
      editorial: "Held-Karp Bitmask DP evaluates exact Traveling Salesperson tour cost in O(N^2 * 2^N).",
      time: "O(N^2 * 2^N)",
      space: "O(N * 2^N)",
      cpp: String.raw`int n; cin>>n; vector<vector<long long>>c(n,vector<long long>(n));
for(int i=0;i<n;i++)for(int j=0;j<n;j++)cin>>c[i][j];
int full=1<<n; const long long INF=4e18; vector<vector<long long>>dp(full,vector<long long>(n,INF)); dp[1][0]=0;
for(int m=1;m<full;m++)for(int u=0;u<n;u++)if(dp[m][u]<INF){
for(int v=0;v<n;v++)if(!(m&(1<<v)))dp[m|(1<<v)][v]=min(dp[m|(1<<v)][v],dp[m][u]+c[u][v]);}
long long ans=INF; for(int u=1;u<n;u++)ans=min(ans,dp[full-1][u]+c[u][0]); cout<<ans;`,
      java: String.raw`int n=integer(); long[][] c=new long[n][n]; for(int i=0;i<n;i++)for(int j=0;j<n;j++)c[i][j]=num();
int full=1<<n; long INF=Long.MAX_VALUE/4; long[][] dp=new long[full][n]; for(long[] row:dp)Arrays.fill(row,INF); dp[1][0]=0;
for(int m=1;m<full;m++)for(int u=0;u<n;u++)if(dp[m][u]<INF){
for(int v=0;v<n;v++)if((m&(1<<v))==0)dp[m|(1<<v)][v]=Math.min(dp[m|(1<<v)][v],dp[m][u]+c[u][v]);}
long ans=INF; for(int u=1;u<n;u++)ans=Math.min(ans,dp[full-1][u]+c[u][0]); System.out.print(ans);`,
      py: String.raw`n=I(); c=[[I() for _ in range(n)] for _ in range(n)]; full=1<<n; INF=10**18
dp=[[INF]*n for _ in range(full)]; dp[1][0]=0
for m in range(1,full):
    dpm=dp[m]
    for u in range(n):
        du=dpm[u]
        if du<INF:
            cu=c[u]
            for v in range(n):
                if not (m&(1<<v)):
                    nm=m|(1<<v)
                    if du+cu[v]<dp[nm][v]: dp[nm][v]=du+cu[v]
print(min(dp[full-1][u]+c[u][0] for u in range(1,n)))`,
    },
  ],
  9
);

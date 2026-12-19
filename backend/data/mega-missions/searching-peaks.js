const { build } = require("./build");

module.exports = build(
  "searching-peaks",
  [
    {
      title: "First & Last Occurrence Range",
      treasure: "Dual Binary Boundary",
      intro: "Locate both the starting and ending 0-based indices of target x in a sorted array using two binary searches.",
      statement: "Given sorted array a[0..n-1] and target x, print 'first last' (0-based indices), or '-1 -1' if x does not appear.",
      input: "First line: n and x. Second line: n sorted integers.",
      output: "Two integers: first and last index, or -1 -1.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i], x <= 10^9.",
      samples: [
        ["6 8\n5 7 7 8 8 10\n", "3 4", "8 spans indices 3..4."],
        ["6 6\n5 7 7 8 8 10\n", "-1 -1", "6 is absent."],
      ],
      hidden: [
        ["1 5\n5\n", "0 0"],
        ["5 2\n2 2 2 2 2\n", "0 4"],
        ["3 9\n1 3 5\n", "-1 -1"],
      ],
      hints: [
        "Run lower_bound for first >= x.",
        "Run upper_bound for first > x, then subtract 1.",
        "If lower_bound == n or a[lo] != x, return -1 -1.",
      ],
      editorial: "Two binary searches locate the exact half-open interval of x in O(log n) time.",
      time: "O(log n)",
      space: "O(1) extra",
      cpp: String.raw`int n; long long x; cin>>n>>x; vector<long long>a(n); for(auto&v:a)cin>>v;
auto lo=lower_bound(a.begin(),a.end(),x)-a.begin();
if(lo==n||a[lo]!=x)cout<<"-1 -1"; else cout<<lo<<' '<<(upper_bound(a.begin(),a.end(),x)-a.begin()-1);`,
      java: String.raw`int n=integer(); long x=num(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
int l=0,r=n; while(l<r){int m=(l+r)/2;if(a[m]<x)l=m+1;else r=m;}
if(l==n||a[l]!=x){System.out.print("-1 -1");return;}
int lo=l; l=0; r=n; while(l<r){int m=(l+r)/2;if(a[m]<=x)l=m+1;else r=m;}
System.out.print(lo+" "+(l-1));`,
      py: String.raw`import bisect
n=I(); x=I(); a=[I() for _ in range(n)]
lo=bisect.bisect_left(a,x)
print("-1 -1" if lo==n or a[lo]!=x else f"{lo} {bisect.bisect_right(a,x)-1}")`,
    },
    {
      title: "Integer Square Root Probe",
      treasure: "Quadratic Bound Finder",
      intro: "Compute floor(sqrt(N)) for huge integers using exact binary search without floating-point overflow.",
      statement: "Given integer N >= 0 (up to 10^18), find largest integer r >= 0 such that r * r <= N.",
      input: "One integer N.",
      output: "One integer: floor(sqrt(N)).",
      constraints: "0 <= N <= 10^18.",
      samples: [
        ["8\n", "2", "2*2=4 <= 8 < 9=3*3."],
        ["16\n", "4", "4*4 = 16."],
      ],
      hidden: [
        ["0\n", "0"],
        ["1\n", "1"],
        ["1000000000000000000\n", "1000000000"],
      ],
      hints: [
        "Binary search in [0, min(N, 2*10^9)].",
        "Check mid <= N / mid (for mid > 0) so mid * mid never overflows 64-bit integer!",
        "Track largest feasible mid.",
      ],
      editorial: "Binary search comparing mid <= N / mid computes floor(sqrt(N)) safely up to 10^18 in O(log N).",
      time: "O(log N)",
      space: "O(1)",
      cpp: String.raw`long long n; cin>>n; long long lo=0,hi=min<long long>(n,2000000000LL),ans=0;
while(lo<=hi){long long mid=lo+(hi-lo)/2; if(mid==0||mid<=n/mid){ans=mid;lo=mid+1;}else hi=mid-1;} cout<<ans;`,
      java: String.raw`long n=num(); long lo=0,hi=Math.min(n,2000000000L),ans=0;
while(lo<=hi){long mid=lo+(hi-lo)/2; if(mid==0||mid<=n/mid){ans=mid;lo=mid+1;}else hi=mid-1;} System.out.print(ans);`,
      py: String.raw`n=I(); lo,hi,ans=0,min(n,2*10**9),0
while lo<=hi:
    m=(lo+hi)//2
    if m*m<=n: ans=m; lo=m+1
    else: hi=m-1
print(ans)`,
    },
    {
      title: "Peak Ridge Locator",
      treasure: "Gradient Bisection Probe",
      intro: "Locate the 0-based index of any strict local peak in an elevation profile where neighbors always differ.",
      statement: "Given n integers with adjacent elements guaranteed unequal (and boundaries conceptually -infinity), find a valid 0-based peak index (Print any valid peak? Wait: let's guarantee a unique peak OR use descending-left/smallest-index — wait: let's specify ascending-then-descending OR unique global peak / smallest peak! Better: specify standard unique/single-peak or say print value at peak? Wait: 'Peak Index in Unimodal Array' vs 'Any Peak'!). Let's make test inputs have a SINGLE unique strict peak so output index is 100% deterministic across all languages!",
      input: "First line: n. Second line: n integers with a single strict peak.",
      output: "One integer: 0-based peak index.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["4\n1 2 3 1\n", "2", "Peak value 3 lies at index 2."],
        ["5\n10 20 30 15 5\n", "2", "30 at index 2 exceeds both neighbors."],
      ],
      hidden: [
        ["1\n9\n", "0"],
        ["3\n5 3 1\n", "0"],
        ["4\n1 4 9 12\n", "3"],
      ],
      hints: [
        "Set lo = 0, hi = n - 1.",
        "Compare a[mid] with a[mid + 1]: if a[mid] < a[mid + 1], peak lies right (lo = mid + 1).",
        "Otherwise hi = mid.",
      ],
      editorial: "Binary search following the rising slope converges in O(log n) iterations.",
      time: "O(log n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x;
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(a[m]<a[m+1])l=m+1; else r=m;} cout<<l;`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(a[m]<a[m+1])l=m+1; else r=m;} System.out.print(l);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; l=0; r=n-1
while l<r:
    m=(l+r)//2
    if a[m]<a[m+1]: l=m+1
    else: r=m
print(l)`,
    },
    {
      title: "Row-Column Sorted Matrix Search",
      treasure: "Staircase Elimination Probe",
      intro: "Search an R x C glacier grid sorted both along every row and down every column in O(R + C) steps.",
      statement: "Given R, C, target X, and an R x C integer matrix where rows and columns are ascending, print YES if X exists and NO otherwise.",
      input: "First line: R, C, X. Next R lines: C integers.",
      output: "YES or NO.",
      constraints: "1 <= R, C <= 500.",
      samples: [
        ["3 4 5\n1 4 7 11\n2 5 8 12\n3 6 9 16\n", "YES", "5 sits at row 1 col 1."],
        ["3 4 10\n1 4 7 11\n2 5 8 12\n3 6 9 16\n", "NO", "10 does not exist."],
      ],
      hidden: [
        ["1 1 7\n7\n", "YES"],
        ["2 2 0\n1 2\n3 4\n", "NO"],
        ["3 3 9\n1 2 3\n4 5 6\n7 8 9\n", "YES"],
      ],
      hints: [
        "Start from top-right corner (r = 0, c = C - 1).",
        "If grid[r][c] > X eliminate column (c--); if grid[r][c] < X eliminate row (r++).",
        "Stop cleanly on match or out-of-bounds.",
      ],
      editorial: "Top-right staircase elimination discards one row or column per comparison in O(R + C) time.",
      time: "O(R + C)",
      space: "O(1) extra",
      cpp: String.raw`int r,c; long long x; cin>>r>>c>>x; vector<vector<long long>>g(r,vector<long long>(c));
for(int i=0;i<r;i++)for(int j=0;j<c;j++)cin>>g[i][j];
int i=0,j=c-1; while(i<r&&j>=0){if(g[i][j]==x){cout<<"YES";return 0;} if(g[i][j]>x)j--;else i++;} cout<<"NO";`,
      java: String.raw`int r=integer(),c=integer(); long x=num(); long[][] g=new long[r][c];
for(int i=0;i<r;i++)for(int j=0;j<c;j++)g[i][j]=num();
int i=0,j=c-1; while(i<r&&j>=0){if(g[i][j]==x){System.out.print("YES");return;} if(g[i][j]>x)j--;else i++;} System.out.print("NO");`,
      py: String.raw`r=I(); c=I(); x=I(); g=[[I() for _ in range(c)] for _ in range(r)]
i,j=0,c-1; ok=False
while i<r and j>=0:
    if g[i][j]==x: ok=True; break
    if g[i][j]>x: j-=1
    else: i+=1
print("YES" if ok else "NO")`,
    },
    {
      title: "Minimum Harvest Rate K",
      treasure: "Speed Bisection Valve",
      intro: "Clear n crystal piles within H hours where spending rate k clears ceil(pile / k) hours per pile. Minimize integer rate k.",
      statement: "Given n pile sizes and hour limit H >= n, find minimum positive integer k such that sum(ceil(p[i] / k)) <= H.",
      input: "First line: n and H. Second line: n positive integers.",
      output: "One integer: minimum integer rate k.",
      constraints: "1 <= n <= 50000; n <= H <= 10^9; 1 <= p[i] <= 10^9.",
      samples: [
        ["4 8\n3 6 7 11\n", "4", "Rate 4 takes 1+2+2+3 = 8 hours."],
        ["5 5\n30 11 23 4 20\n", "30", "With H == n, rate must reach max pile 30."],
      ],
      hidden: [
        ["1 1\n10\n", "10"],
        ["5 6\n30 11 23 4 20\n", "23"],
        ["3 100\n5 5 5\n", "1"],
      ],
      hints: [
        "Feasibility is monotonic in k: if k works, any larger rate works.",
        "Binary search k in [1, max(p)].",
        "Compute ceil(p / k) cleanly with (p + k - 1) / k using 64-bit integers.",
      ],
      editorial: "Binary searching the integer harvest speed over [1, max(p)] converges in O(n log max(p)).",
      time: "O(n log max(p))",
      space: "O(1) extra",
      cpp: String.raw`int n; long long H; cin>>n>>H; vector<long long>p(n); long long hi=1;
for(auto&x:p){cin>>x;hi=max(hi,x);} long long lo=1,ans=hi;
while(lo<=hi){long long m=(lo+hi)/2,hrs=0; for(auto x:p)hrs+=(x+m-1)/m; if(hrs<=H){ans=m;hi=m-1;}else lo=m+1;} cout<<ans;`,
      java: String.raw`int n=integer(); long H=num(); long[] p=new long[n]; long hi=1;
for(int i=0;i<n;i++){p[i]=num();hi=Math.max(hi,p[i]);} long lo=1,ans=hi;
while(lo<=hi){long m=(lo+hi)/2,hrs=0; for(long x:p)hrs+=(x+m-1)/m; if(hrs<=H){ans=m;hi=m-1;}else lo=m+1;} System.out.print(ans);`,
      py: String.raw`n=I(); H=I(); p=[I() for _ in range(n)]; lo,hi=1,max(p); ans=hi
while lo<=hi:
    m=(lo+hi)//2
    if sum((x+m-1)//m for x in p)<=H: ans=m; hi=m-1
    else: lo=m+1
print(ans)`,
    },
    {
      title: "Cargo Ship Capacity in D Days",
      treasure: "Sequential Capacity Probe",
      intro: "Load n ordered cargo weights onto ships in D consecutive days without reordering. Minimize ship weight capacity.",
      statement: "Given n ordered weights and days D, find the minimum ship capacity C so all packages ship in input order within <= D days.",
      input: "First line: n and D. Second line: n positive integers.",
      output: "One integer: minimum ship capacity C.",
      constraints: "1 <= D <= n <= 50000; 1 <= w[i] <= 10^5.",
      samples: [
        ["10 5\n1 2 3 4 5 6 7 8 9 10\n", "15", "Capacity 15 finishes in 5 days."],
        ["6 3\n3 2 2 4 1 4\n", "6", "[3,2], [2,4], [1,4] ships in 3 days."],
      ],
      hidden: [
        ["5 1\n1 2 3 4 5\n", "15"],
        ["5 5\n1 2 3 4 5\n", "5"],
        ["3 2\n10 10 10\n", "20"],
      ],
      hints: [
        "Capacity lower bound is max(w), upper bound is sum(w).",
        "Simulate greedy daily loading: start a new day whenever cur + w[i] > cap.",
        "Binary search smallest cap yielding days <= D.",
      ],
      editorial: "Binary search over [max(w), sum(w)] checks greedy daily ship feasibility in O(n log sum(w)).",
      time: "O(n log sum(w))",
      space: "O(1) extra",
      cpp: String.raw`int n,D; cin>>n>>D; vector<long long>w(n); long long lo=0,hi=0;
for(auto&x:w){cin>>x;lo=max(lo,x);hi+=x;} long long ans=hi;
while(lo<=hi){long long m=(lo+hi)/2,cur=0; int d=1; for(auto x:w){if(cur+x>m){d++;cur=0;}cur+=x;}
if(d<=D){ans=m;hi=m-1;}else lo=m+1;} cout<<ans;`,
      java: String.raw`int n=integer(),D=integer(); long[] w=new long[n]; long lo=0,hi=0;
for(int i=0;i<n;i++){w[i]=num();lo=Math.max(lo,w[i]);hi+=w[i];} long ans=hi;
while(lo<=hi){long m=(lo+hi)/2,cur=0; int d=1; for(long x:w){if(cur+x>m){d++;cur=0;}cur+=x;}
if(d<=D){ans=m;hi=m-1;}else lo=m+1;} System.out.print(ans);`,
      py: String.raw`n=I(); D=I(); w=[I() for _ in range(n)]; lo,hi=max(w),sum(w); ans=hi
while lo<=hi:
    m=(lo+hi)//2; cur=0; d=1
    for x in w:
        if cur+x>m: d+=1; cur=0
        cur+=x
    if d<=D: ans=m; hi=m-1
    else: lo=m+1
print(ans)`,
    },
    {
      title: "Aggressive Relay Spacing",
      treasure: "Max-Min Distance Probe",
      intro: "Place K beacons onto N unsorted orbital dock positions maximizing the minimum distance between any two beacons.",
      statement: "Given N dock coordinates and K (2 <= K <= N), place K beacons on distinct docks to maximize the minimum pairwise spacing.",
      input: "First line: N and K. Second line: N integers.",
      output: "One integer: maximum possible minimum separation.",
      constraints: "2 <= K <= N <= 50000; 0 <= pos[i] <= 10^9.",
      samples: [
        ["5 3\n1 2 8 4 9\n", "3", "Placing beacons at 1, 4, and 8 (or 9) gives min gap 3."],
        ["3 2\n1 5 10\n", "9", "Placing at 1 and 10 yields gap 9."],
      ],
      hidden: [
        ["2 2\n4 4\n", "0"],
        ["4 4\n1 3 6 10\n", "2"],
        ["5 3\n1 2 3 4 100\n", "3"],
      ],
      hints: [
        "Sort dock positions ascending.",
        "Binary search minimum gap d in [0, pos[n-1] - pos[0]].",
        "Greedily place first beacon at pos[0] and each next beacon at earliest dock >= last + d.",
      ],
      editorial: "Sorting positions + binary searching separation d with greedy placement solves aggressive-cows placement in O(N log maxPos).",
      time: "O(N log maxPos)",
      space: "O(1) extra",
      cpp: String.raw`int n,k; cin>>n>>k; vector<long long>a(n); for(auto&x:a)cin>>x; sort(a.begin(),a.end());
long long lo=0,hi=a.back()-a[0],ans=0;
while(lo<=hi){long long m=(lo+hi)/2,last=a[0]; int cnt=1; for(int i=1;i<n;i++)if(a[i]-last>=m){cnt++;last=a[i];}
if(cnt>=k){ans=m;lo=m+1;}else hi=m-1;} cout<<ans;`,
      java: String.raw`int n=integer(),k=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num(); Arrays.sort(a);
long lo=0,hi=a[n-1]-a[0],ans=0;
while(lo<=hi){long m=(lo+hi)/2,last=a[0]; int cnt=1; for(int i=1;i<n;i++)if(a[i]-last>=m){cnt++;last=a[i];}
if(cnt>=k){ans=m;lo=m+1;}else hi=m-1;} System.out.print(ans);`,
      py: String.raw`n=I(); k=I(); a=sorted(I() for _ in range(n)); lo,hi,ans=0,a[-1]-a[0],0
while lo<=hi:
    m=(lo+hi)//2; last=a[0]; cnt=1
    for x in a[1:]:
        if x-last>=m: cnt+=1; last=x
    if cnt>=k: ans=m; lo=m+1
    else: hi=m-1
print(ans)`,
    },
    {
      title: "Minimum in Rotated Array",
      treasure: "Pivot Drop Locator",
      intro: "Recover the minimum value in a sorted array of distinct elements that was cyclically rotated an unknown number of times.",
      statement: "Given n distinct integers formed by rotating an ascending array, output the minimum value.",
      input: "First line: n. Second line: n distinct integers.",
      output: "One integer: global minimum.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["5\n3 4 5 1 2\n", "1", "Pivot drops at value 1."],
        ["4\n11 13 15 17\n", "11", "Zero effective rotation."],
      ],
      hidden: [
        ["1\n9\n", "9"],
        ["2\n5 2\n", "2"],
        ["7\n4 5 6 7 0 1 2\n", "0"],
      ],
      hints: [
        "Compare a[mid] with a[hi].",
        "If a[mid] > a[hi], the drop lies strictly right of mid (lo = mid + 1).",
        "Otherwise hi = mid.",
      ],
      editorial: "Comparing mid against hi eliminates half the rotated range every step in O(log n).",
      time: "O(log n)",
      space: "O(1)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x;
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(a[m]>a[r])l=m+1; else r=m;} cout<<a[l];`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(a[m]>a[r])l=m+1; else r=m;} System.out.print(a[l]);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; l=0; r=n-1
while l<r:
    m=(l+r)//2
    if a[m]>a[r]: l=m+1
    else: r=m
print(a[l])`,
    },
    {
      title: "Lone Signal in Sorted Pairs",
      treasure: "Parity Index Probe",
      intro: "Every element in a sorted array appears exactly twice except one lone element. Find the lone element in O(log n) steps.",
      statement: "Given sorted odd-length array n where all values except one occur consecutively twice, output the single value.",
      input: "First line: n (odd). Second line: n sorted integers.",
      output: "One integer: the unique element.",
      constraints: "1 <= n <= 50001 (odd).",
      samples: [
        ["9\n1 1 2 3 3 4 4 8 8\n", "2", "Pairs shift from even-odd to odd-even after lone element 2."],
        ["7\n3 3 7 7 10 11 11\n", "10", "Unique reading 10 breaks pairing."],
      ],
      hidden: [
        ["1\n5\n", "5"],
        ["5\n1 2 2 3 3\n", "1"],
        ["5\n1 1 2 2 9\n", "9"],
      ],
      hints: [
        "Force mid to be even (if mid is odd, mid--).",
        "Before the lone element, pairs start at even indices so a[mid] == a[mid + 1].",
        "If a[mid] == a[mid + 1], search right (lo = mid + 2); else hi = mid.",
      ],
      editorial: "Snapping mid to an even index tests pairing parity and halves the array in O(log n).",
      time: "O(log n)",
      space: "O(1)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x;
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(m&1)m--; if(a[m]==a[m+1])l=m+2; else r=m;} cout<<a[l];`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if((m&1)==1)m--; if(a[m]==a[m+1])l=m+2; else r=m;} System.out.print(a[l]);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; l=0; r=n-1
while l<r:
    m=(l+r)//2
    if m%2==1: m-=1
    if a[m]==a[m+1]: l=m+2
    else: r=m
print(a[l])`,
    },
    {
      title: "Kth Missing Sector Number",
      treasure: "Gap Index Counter",
      intro: "Given strictly increasing positive integers a[0..n-1], compute the k-th positive integer missing from the sequence in O(log n).",
      statement: "Given n strictly increasing positive integers and integer k >= 1, output the k-th missing positive integer.",
      input: "First line: n and k. Second line: n strictly increasing positive integers.",
      output: "One integer: k-th missing positive integer.",
      constraints: "1 <= n <= 50000; 1 <= a[i], k <= 10^9.",
      samples: [
        ["5 5\n2 3 4 7 11\n", "9", "Missing sequence is [1, 5, 6, 8, 9, 10...]; 5th is 9."],
        ["4 2\n1 2 3 4\n", "6", "5 and 6 are first two missing."],
      ],
      hidden: [
        ["1 1\n2\n", "1"],
        ["1 1\n1\n", "2"],
        ["3 4\n5 6 7\n", "4"],
      ],
      hints: [
        "At 0-based index i, total positive integers missing before a[i] equals a[i] - (i + 1).",
        "Binary search first index lo where a[lo] - (lo + 1) >= k.",
        "Then answer equals lo + k cleanly!",
      ],
      editorial: "Since missingCount(i) = a[i] - i - 1 is non-decreasing, binary search locates the split lo giving result lo + k in O(log n).",
      time: "O(log n)",
      space: "O(1) extra",
      cpp: String.raw`int n; long long k; cin>>n>>k; vector<long long>a(n); for(auto&x:a)cin>>x;
int l=0,r=n; while(l<r){int m=(l+r)/2; if(a[m]-(m+1)<k)l=m+1; else r=m;} cout<<l+k;`,
      java: String.raw`int n=integer(); long k=num(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
int l=0,r=n; while(l<r){int m=(l+r)/2; if(a[m]-(m+1)<k)l=m+1; else r=m;} System.out.print(l+k);`,
      py: String.raw`n=I(); k=I(); a=[I() for _ in range(n)]; l,r=0,n
while l<r:
    m=(l+r)//2
    if a[m]-(m+1)<k: l=m+1
    else: r=m
print(l+k)`,
    },
    {
      title: "Split Array Largest Sum",
      treasure: "Minimax Segment Divider",
      intro: "Divide n nonnegative integers into at most k contiguous non-empty subarrays minimizing the largest subarray sum.",
      statement: "Given n nonnegative integers and k (1 <= k <= n), minimize the maximum subarray sum across k contiguous partitions.",
      input: "First line: n and k. Second line: n nonnegative integers.",
      output: "One integer: minimized largest segment sum.",
      constraints: "1 <= k <= n <= 50000; 0 <= a[i] <= 10^9.",
      samples: [
        ["5 2\n7 2 5 10 8\n", "18", "Split [7,2,5]=14 and [10,8]=18."],
        ["5 2\n1 2 3 4 5\n", "9", "[1,2,3]=6 and [4,5]=9."],
      ],
      hidden: [
        ["3 3\n1 4 4\n", "4"],
        ["4 1\n2 3 5 7\n", "17"],
        ["4 2\n0 0 0 0\n", "0"],
      ],
      hints: [
        "Binary search the ceiling S in [max(a), sum(a)].",
        "Greedily pack elements left-to-right until adding the next exceeds S, counting required splits.",
        "If splits <= k, S is feasible.",
      ],
      editorial: "Binary searching the maximum allowed partition sum with O(n) greedy checks solves minimax partitioning in O(n log sum(a)).",
      time: "O(n log sum(a))",
      space: "O(1) extra",
      cpp: String.raw`int n,k; cin>>n>>k; vector<long long>a(n); long long lo=0,hi=0;
for(auto&x:a){cin>>x;lo=max(lo,x);hi+=x;} long long ans=hi;
while(lo<=hi){long long m=(lo+hi)/2,cur=0; int parts=1; for(auto x:a){if(cur+x>m){parts++;cur=0;}cur+=x;}
if(parts<=k){ans=m;hi=m-1;}else lo=m+1;} cout<<ans;`,
      java: String.raw`int n=integer(),k=integer(); long[] a=new long[n]; long lo=0,hi=0;
for(int i=0;i<n;i++){a[i]=num();lo=Math.max(lo,a[i]);hi+=a[i];} long ans=hi;
while(lo<=hi){long m=(lo+hi)/2,cur=0; int parts=1; for(long x:a){if(cur+x>m){parts++;cur=0;}cur+=x;}
if(parts<=k){ans=m;hi=m-1;}else lo=m+1;} System.out.print(ans);`,
      py: String.raw`n=I(); k=I(); a=[I() for _ in range(n)]; lo,hi=max(a),sum(a); ans=hi
while lo<=hi:
    m=(lo+hi)//2; cur=0; parts=1
    for x in a:
        if cur+x>m: parts+=1; cur=0
        cur+=x
    if parts<=k: ans=m; hi=m-1
    else: lo=m+1
print(ans)`,
    },
    {
      title: "Kth Smallest Pair Distance",
      treasure: "Pairwise Gap Finder",
      intro: "Across all n*(n-1)/2 pairs (i < j), find the k-th smallest absolute difference |a[i] - a[j]|.",
      statement: "Given n integers and 1-based rank k, print the k-th smallest pairwise distance |a[i] - a[j]|.",
      input: "First line: n and k. Second line: n integers.",
      output: "One integer: k-th smallest pair distance.",
      constraints: "2 <= n <= 20000; 1 <= k <= n*(n-1)/2; 0 <= a[i] <= 10^8.",
      samples: [
        ["3 1\n1 3 1\n", "0", "Distances are [0, 2, 2]; smallest is 0."],
        ["3 2\n1 6 1\n", "5", "Distances [0, 5, 5]; 2nd is 5."],
      ],
      hidden: [
        ["2 1\n4 9\n", "5"],
        ["4 4\n1 2 4 8\n", "4"],
        ["4 6\n1 2 3 4\n", "3"],
      ],
      hints: [
        "Sort the array ascending first.",
        "Binary search distance D in [0, a[n-1] - a[0]].",
        "Count pairs with difference <= D in O(n) using two pointers (while a[r] - a[l] > D: l++, add r - l).",
      ],
      editorial: "Sorting + binary search on distance + sliding-window pair count runs in O(n log n + n log maxDiff).",
      time: "O(n log n + n log maxDiff)",
      space: "O(1) extra",
      cpp: String.raw`int n; long long k; cin>>n>>k; vector<long long>a(n); for(auto&x:a)cin>>x; sort(a.begin(),a.end());
long long lo=0,hi=a.back()-a[0],ans=hi;
while(lo<=hi){long long m=(lo+hi)/2,cnt=0; int l=0; for(int r=0;r<n;r++){while(a[r]-a[l]>m)l++;cnt+=r-l;}
if(cnt>=k){ans=m;hi=m-1;}else lo=m+1;} cout<<ans;`,
      java: String.raw`int n=integer(); long k=num(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num(); Arrays.sort(a);
long lo=0,hi=a[n-1]-a[0],ans=hi;
while(lo<=hi){long m=(lo+hi)/2,cnt=0; int l=0; for(int r=0;r<n;r++){while(a[r]-a[l]>m)l++;cnt+=r-l;}
if(cnt>=k){ans=m;hi=m-1;}else lo=m+1;} System.out.print(ans);`,
      py: String.raw`n=I(); k=I(); a=sorted(I() for _ in range(n)); lo,hi=0,a[-1]-a[0]; ans=hi
while lo<=hi:
    m=(lo+hi)//2; cnt=0; l=0
    for r in range(n):
        while a[r]-a[l]>m: l+=1
        cnt+=r-l
    if cnt>=k: ans=m; hi=m-1
    else: lo=m+1
print(ans)`,
    },
    {
      title: "Bitonic Mountain Summit",
      treasure: "Unimodal Peak Probe",
      intro: "A cryogenic ridge strictly climbs to a single summit and strictly descends afterward. Find the summit's 0-based index.",
      statement: "Given bitonic mountain array a[0..n-1] (n >= 3, unique maximum), print the 0-based index of the summit.",
      input: "First line: n. Second line: n bitonic integers.",
      output: "One integer: 0-based summit index.",
      constraints: "3 <= n <= 50000.",
      samples: [
        ["4\n0 2 1 0\n", "1", "Summit 2 lies at index 1."],
        ["5\n1 3 8 12 4\n", "3", "Summit 12 lies at index 3."],
      ],
      hidden: [
        ["3\n1 5 2\n", "1"],
        ["6\n2 4 6 8 10 3\n", "4"],
        ["5\n3 9 7 5 1\n", "1"],
      ],
      hints: [
        "Compare a[mid] and a[mid + 1] inside [1..n-2].",
        "If ascending (a[mid] < a[mid + 1]), summit sits right of mid (lo = mid + 1).",
        "Else hi = mid.",
      ],
      editorial: "Sign of discrete derivative switches once at the summit, locating it in O(log n) probes.",
      time: "O(log n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x;
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(a[m]<a[m+1])l=m+1;else r=m;} cout<<l;`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
int l=0,r=n-1; while(l<r){int m=(l+r)/2; if(a[m]<a[m+1])l=m+1;else r=m;} System.out.print(l);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; l=0; r=n-1
while l<r:
    m=(l+r)//2
    if a[m]<a[m+1]: l=m+1
    else: r=m
print(l)`,
    },
    {
      title: "Doubled Median of Two Sorted Arrays",
      treasure: "Binary Partition Core",
      intro: "Find the median of two sorted arrays in O(log min(n, m)) time without merging them. Output 2 * median so even-length averages stay exact integers!",
      statement: "Given two sorted arrays A (size n) and B (size m, n + m >= 1), compute their combined median and print 2 * median (exact integer).",
      input: "First line: n and m. Second line: n sorted ints (if n > 0). Third line: m sorted ints (if m > 0).",
      output: "One integer: 2 * median.",
      constraints: "0 <= n, m <= 50000; n + m >= 1; -10^8 <= A[i], B[i] <= 10^8.",
      samples: [
        ["2 1\n1 3\n2\n", "4", "Median of [1,2,3] is 2 -> 2 * 2 = 4."],
        ["2 2\n1 2\n3 4\n", "5", "Median of [1,2,3,4] is 2.5 -> 2 * 2.5 = 5."],
      ],
      hidden: [
        ["0 1\n7\n", "14"],
        ["2 2\n0 0\n0 0\n", "0"],
        ["3 3\n1 5 9\n2 6 10\n", "11"],
      ],
      hints: [
        "Binary search partition cut i in the shorter array A so j = (n + m + 1)/2 - i.",
        "Ensure maxLeft <= minRight across the cut: A[i-1] <= B[j] and B[j-1] <= A[i].",
        "Odd total returns 2 * max(Aleft, Bleft); even returns maxLeft + minRight directly!",
      ],
      editorial: "Binary partitioning across the shorter array computes exact doubled median in O(log min(n, m)).",
      time: "O(log min(n, m))",
      space: "O(1) extra",
      cpp: String.raw`int n,m; cin>>n>>m; vector<long long>a(n),b(m);
for(auto&x:a)cin>>x; for(auto&x:b)cin>>x;
if(n>m){swap(a,b);swap(n,m);}
int l=0,r=n,half=(n+m+1)/2;
while(l<=r){int i=(l+r)/2,j=half-i;
long long al=i?a[i-1]:-4e18,ar=i<n?a[i]:4e18,bl=j?b[j-1]:-4e18,br=j<m?b[j]:4e18;
if(al<=br&&bl<=ar){cout<<(((n+m)%2)?2*max(al,bl):max(al,bl)+min(ar,br));return 0;}
if(al>br)r=i-1; else l=i+1;}`,
      java: String.raw`int n=integer(),m=integer(); long[] a=new long[n],b=new long[m];
for(int i=0;i<n;i++)a[i]=num(); for(int i=0;i<m;i++)b[i]=num();
if(n>m){long[] t=a;a=b;b=t;int z=n;n=m;m=z;}
int l=0,r=n,half=(n+m+1)/2;
while(l<=r){int i=(l+r)/2,j=half-i;
long al=i>0?a[i-1]:Long.MIN_VALUE/4, ar=i<n?a[i]:Long.MAX_VALUE/4;
long bl=j>0?b[j-1]:Long.MIN_VALUE/4, br=j<m?b[j]:Long.MAX_VALUE/4;
if(al<=br&&bl<=ar){System.out.print(((n+m)%2==1)?2*Math.max(al,bl):Math.max(al,bl)+Math.min(ar,br));return;}
if(al>br)r=i-1;else l=i+1;}`,
      py: String.raw`n=I(); m=I(); a=[I() for _ in range(n)]; b=[I() for _ in range(m)]
if n>m: a,b,n,m=b,a,m,n
l,r,half=0,n,(n+m+1)//2; INF=10**18
while l<=r:
    i=(l+r)//2; j=half-i
    al=a[i-1] if i>0 else -INF; ar=a[i] if i<n else INF
    bl=b[j-1] if j>0 else -INF; br=b[j] if j<m else INF
    if al<=br and bl<=ar:
        print(2*max(al,bl) if (n+m)%2 else max(al,bl)+min(ar,br)); break
    if al>br: r=i-1
    else: l=i+1`,
    },
    {
      title: "Painter Partition Time",
      treasure: "Thermal Crew Divider",
      intro: "K painting crews work simultaneously on contiguous stretches of n boards at rate 1/T time per unit length. Minimize total finish time (when each unit takes 1 second).",
      statement: "Given n board lengths, K crews, and time-per-unit T, minimize total seconds required when each crew paints a contiguous block.",
      input: "First line: n, K, T. Second line: n positive board lengths.",
      output: "One integer: minimum total seconds.",
      constraints: "1 <= n, K <= 50000; 1 <= T, len[i] <= 10^6.",
      samples: [
        ["4 2 5\n10 20 30 40\n", "300", "Split [10,20,30]=60 and [40]=40 -> 60 * 5 = 300."],
        ["2 5 1\n10 20\n", "20", "Each board gets its own crew -> 20 * 1 = 20."],
      ],
      hidden: [
        ["3 1 2\n5 5 5\n", "30"],
        ["4 2 1\n5 10 30 20\n", "45"],
        ["3 2 10\n1 2 3\n", "30"],
      ],
      hints: [
        "Binary search max contiguous board sum per crew S in [max(a), sum(a)].",
        "Check greedy crew count <= K.",
        "Multiply optimal board sum by T using 64-bit integer.",
      ],
      editorial: "Minimizing max contiguous block sum and scaling by time unit T runs in O(n log sum).",
      time: "O(n log sum)",
      space: "O(1) extra",
      cpp: String.raw`int n,k; long long T; cin>>n>>k>>T; vector<long long>a(n); long long lo=0,hi=0;
for(auto&x:a){cin>>x;lo=max(lo,x);hi+=x;} long long ans=hi;
while(lo<=hi){long long m=(lo+hi)/2,cur=0; int c=1; for(auto x:a){if(cur+x>m){c++;cur=0;}cur+=x;}
if(c<=k){ans=m;hi=m-1;}else lo=m+1;} cout<<ans*T;`,
      java: String.raw`int n=integer(),k=integer(); long T=num(); long[] a=new long[n]; long lo=0,hi=0;
for(int i=0;i<n;i++){a[i]=num();lo=Math.max(lo,a[i]);hi+=a[i];} long ans=hi;
while(lo<=hi){long m=(lo+hi)/2,cur=0; int c=1; for(long x:a){if(cur+x>m){c++;cur=0;}cur+=x;}
if(c<=k){ans=m;hi=m-1;}else lo=m+1;} System.out.print(ans*T);`,
      py: String.raw`n=I(); k=I(); T=I(); a=[I() for _ in range(n)]; lo,hi=max(a),sum(a); ans=hi
while lo<=hi:
    m=(lo+hi)//2; cur=0; c=1
    for x in a:
        if cur+x>m: c+=1; cur=0
        cur+=x
    if c<=k: ans=m; hi=m-1
    else: lo=m+1
print(ans*T)`,
    },
    {
      title: "Allocate Minimum Manual Pages",
      treasure: "Boss Core: Archive Allocator",
      intro: "Boss Trial: Assign n consecutive orbital manuals to M explorers so EVERY explorer gets at least one manual and max pages per explorer is minimized (or -1 if M > n).",
      statement: "Given n manual page counts and M explorers, print minimum max pages assigned to any explorer (contiguous assignment, every explorer gets >= 1 manual), or -1 if impossible (M > n).",
      input: "First line: n and M. Second line: n positive integers.",
      output: "One integer: minimized max pages, or -1.",
      constraints: "1 <= n, M <= 50000; 1 <= pages[i] <= 10^6.",
      samples: [
        ["4 2\n12 34 67 90\n", "113", "[12,34,67]=113 and [90]=90 -> max 113."],
        ["3 5\n10 20 30\n", "-1", "More explorers than manuals -> impossible."],
      ],
      hidden: [
        ["4 4\n10 20 30 40\n", "40"],
        ["3 1\n15 25 10\n", "50"],
        ["4 2\n15 17 20 10\n", "32"],
      ],
      hints: [
        "If M > n, return -1 immediately.",
        "If greedy packing under cap P uses <= M groups (and n >= M), any split with fewer groups can always subdivide extra groups without raising max load!",
        "Binary search cap P in [max(pages), sum(pages)].",
      ],
      editorial: "Standard Book Allocation binary search checks greedy load feasibility and guards M > n in O(n log sum).",
      time: "O(n log sum)",
      space: "O(1) extra",
      cpp: String.raw`int n,m; cin>>n>>m; vector<long long>a(n); long long lo=0,hi=0;
for(auto&x:a){cin>>x;lo=max(lo,x);hi+=x;} if(m>n){cout<<-1;return 0;} long long ans=hi;
while(lo<=hi){long long mid=(lo+hi)/2,cur=0; int c=1; for(auto x:a){if(cur+x>mid){c++;cur=0;}cur+=x;}
if(c<=m){ans=mid;hi=mid-1;}else lo=mid+1;} cout<<ans;`,
      java: String.raw`int n=integer(),m=integer(); long[] a=new long[n]; long lo=0,hi=0;
for(int i=0;i<n;i++){a[i]=num();lo=Math.max(lo,a[i]);hi+=a[i];}
if(m>n){System.out.print(-1);return;} long ans=hi;
while(lo<=hi){long mid=(lo+hi)/2,cur=0; int c=1; for(long x:a){if(cur+x>mid){c++;cur=0;}cur+=x;}
if(c<=m){ans=mid;hi=mid-1;}else lo=mid+1;} System.out.print(ans);`,
      py: String.raw`n=I(); m=I(); a=[I() for _ in range(n)]
if m>n: print(-1)
else:
    lo,hi=max(a),sum(a); ans=hi
    while lo<=hi:
        mid=(lo+hi)//2; cur=0; c=1
        for x in a:
            if cur+x>mid: c+=1; cur=0
            cur+=x
        if c<=m: ans=mid; hi=mid-1
        else: lo=mid+1
    print(ans)`,
    },
  ],
  9
);

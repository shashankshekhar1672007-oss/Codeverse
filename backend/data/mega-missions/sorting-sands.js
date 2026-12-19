const { build } = require("./build");

module.exports = build(
  "sorting-sands",
  [
    {
      title: "Merge Overlapping Telemetry Windows",
      treasure: "Interval Fusion Core",
      intro: "Consolidate overlapping time intervals [l, r] into disjoint sorted intervals.",
      statement: "Given n closed intervals [l, r], merge all overlapping or touching intervals and output each merged interval ascending (one pair per line).",
      input: "First line: n. Next n lines: l and r.",
      output: "Merged disjoint intervals sorted by start, one 'l r' per line.",
      constraints: "1 <= n <= 50000; -10^9 <= l <= r <= 10^9.",
      samples: [
        ["4\n1 3\n2 6\n8 10\n15 18\n", "1 6\n8 10\n15 18", "[1,3] and [2,6] merge into [1,6]."],
        ["2\n1 4\n4 5\n", "1 5", "Touching endpoint 4 merges."],
      ],
      hidden: [
        ["1\n5 5\n", "5 5"],
        ["3\n6 8\n1 9\n2 4\n", "1 9"],
        ["3\n1 2\n4 5\n7 8\n", "1 2\n4 5\n7 8"],
      ],
      hints: [
        "Sort intervals ascending by start coordinate l.",
        "If next.l <= current.r, extend current.r = max(current.r, next.r).",
        "Otherwise flush current and begin a new interval.",
      ],
      editorial: "Sorting intervals by left endpoint enables single-sweep interval merging in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<pair<long long,long long>>a(n),out; for(auto&p:a)cin>>p.first>>p.second;
sort(a.begin(),a.end()); for(auto&p:a){if(out.empty()||p.first>out.back().second)out.push_back(p); else out.back().second=max(out.back().second,p.second);}
for(auto&p:out)cout<<p.first<<' '<<p.second<<'\n';`,
      java: String.raw`int n=integer(); long[][] a=new long[n][2]; for(int i=0;i<n;i++){a[i][0]=num();a[i][1]=num();}
Arrays.sort(a,(x,y)->x[0]!=y[0]?Long.compare(x[0],y[0]):Long.compare(x[1],y[1]));
List<long[]> out=new ArrayList<>(); for(long[] p:a){if(out.isEmpty()||p[0]>out.get(out.size()-1)[1])out.add(p); else out.get(out.size()-1)[1]=Math.max(out.get(out.size()-1)[1],p[1]);}
StringBuilder sb=new StringBuilder(); for(long[] p:out)sb.append(p[0]).append(' ').append(p[1]).append('\n'); System.out.print(sb.toString().trim());`,
      py: String.raw`n=I(); a=sorted((I(),I()) for _ in range(n)); out=[]
for l,r in a:
    if not out or l>out[-1][1]: out.append([l,r])
    else: out[-1][1]=max(out[-1][1],r)
print('\n'.join(f"{l} {r}" for l,r in out))`,
    },
    {
      title: "Peak Concurrent Relay Bays",
      treasure: "Sweep-Line Bay Counter",
      intro: "Given arrival and departure intervals [start, end), calculate the minimum docking bays needed so zero missions collide.",
      statement: "Given n half-open intervals [s, e) (touching at s == e needs only 1 bay), find the maximum simultaneous overlap.",
      input: "First line: n. Next n lines: s and e.",
      output: "One integer: minimum docking bays required.",
      constraints: "1 <= n <= 50000; 0 <= s < e <= 10^9.",
      samples: [
        ["3\n0 30\n5 10\n15 20\n", "2", "[5,10) and [15,20) each overlap [0,30) alone."],
        ["2\n1 5\n5 10\n", "1", "Departure at 5 frees bay before arrival at 5."],
      ],
      hidden: [
        ["1\n2 9\n", "1"],
        ["3\n1 10\n2 10\n3 10\n", "3"],
        ["4\n1 4\n2 5\n7 9\n4 8\n", "2"],
      ],
      hints: [
        "Sort start times and end times separately ascending.",
        "Walk start pointer i; if starts[i] < ends[j], allocate a new bay; else advance j freeing an old bay.",
        "Equivalently sweep sorted (time, type) events with departures before arrivals at ties.",
      ],
      editorial: "Two-pointer chronological sweep over sorted start and end arrays counts peak concurrent bays in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>s(n),e(n); for(int i=0;i<n;i++)cin>>s[i]>>e[i];
sort(s.begin(),s.end()); sort(e.begin(),e.end()); int ans=0,j=0;
for(int i=0;i<n;i++){if(s[i]<e[j])ans++;else j++;} cout<<ans;`,
      java: String.raw`int n=integer(); long[] s=new long[n],e=new long[n]; for(int i=0;i<n;i++){s[i]=num();e[i]=num();}
Arrays.sort(s); Arrays.sort(e); int ans=0,j=0;
for(int i=0;i<n;i++){if(s[i]<e[j])ans++;else j++;} System.out.print(ans);`,
      py: String.raw`n=I(); s=[]; e=[]
for _ in range(n): s.append(I()); e.append(I())
s.sort(); e.sort(); ans=j=0
for v in s:
    if v<e[j]: ans+=1
    else: j+=1
print(ans)`,
    },
    {
      title: "Sort by Frequency Descending",
      treasure: "Frequency Rank Comparator",
      intro: "Rank elements with highest occurrence count first; break frequency ties by smaller numerical value ascending.",
      statement: "Given n integers, print every element reordered by descending frequency, breaking ties by ascending numerical value.",
      input: "First line: n. Second line: n integers.",
      output: "n sorted integers separated by spaces.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["6\n4 4 1 2 2 1\n", "1 1 2 2 4 4", "All three have frequency 2 so smaller values come first."],
        ["5\n3 1 3 2 3\n", "3 3 3 1 2", "3 occurs thrice; 1 and 2 once ascending."],
      ],
      hidden: [
        ["1\n9\n", "9"],
        ["4\n-1 -2 -2 -1\n", "-2 -2 -1 -1"],
        ["5\n5 4 5 4 5\n", "5 5 5 4 4"],
      ],
      hints: [
        "Tally frequencies in a hash map.",
        "Sort entries by (-freq[x], x) ascending.",
        "Emit each sorted value.",
      ],
      editorial: "A custom comparator sorting pairs by (-frequency, value) ranks elements in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); unordered_map<long long,int>f;
for(auto&x:a){cin>>x;f[x]++;}
sort(a.begin(),a.end(),[&](long long x,long long y){return f[x]!=f[y]?f[x]>f[y]:x<y;});
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}`,
      java: String.raw`int n=integer(); Long[] a=new Long[n]; Map<Long,Integer> f=new HashMap<>();
for(int i=0;i<n;i++){a[i]=num();f.put(a[i],f.getOrDefault(a[i],0)+1);}
Arrays.sort(a,(x,y)->{int fx=f.get(x),fy=f.get(y); return fx!=fy?Integer.compare(fy,fx):Long.compare(x,y);});
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[i]);} System.out.print(sb);`,
      py: String.raw`from collections import Counter
n=I(); a=[I() for _ in range(n)]; f=Counter(a)
a.sort(key=lambda x:(-f[x],x)); print(' '.join(map(str,a)))`,
    },
    {
      title: "K Closest Orbital Beacons",
      treasure: "Squared Distance Sorter",
      intro: "Select the k beacons nearest origin (0, 0), breaking equal squared distance ties by smaller x then smaller y.",
      statement: "Given n points (x, y) and k, print the k closest points to (0, 0) in sorted ascending distance order (tie-break: smaller x, then smaller y), one 'x y' per line.",
      input: "First line: n and k. Next n lines: x y.",
      output: "k lines 'x y'.",
      constraints: "1 <= k <= n <= 50000; -10^4 <= x, y <= 10^4.",
      samples: [
        ["3 2\n3 3\n5 -1\n-2 4\n", "3 3\n-2 4", "Distances squared: 18, 26, 20; smallest 2 are (3,3) and (-2,4)."],
        ["2 1\n1 3\n-2 2\n", "-2 2", "(-2,2) has distance squared 8 < 10."],
      ],
      hidden: [
        ["2 2\n1 2\n-1 2\n", "-1 2\n1 2"],
        ["1 1\n0 0\n", "0 0"],
        ["3 2\n0 3\n0 -3\n1 1\n", "1 1\n0 -3"],
      ],
      hints: [
        "Compare Euclidean distance using squared value d2 = x*x + y*y cleanly without sqrt.",
        "Sort tuple (d2, x, y) ascending.",
        "Print the first k pairs.",
      ],
      editorial: "Sorting by exact integer key (x^2 + y^2, x, y) avoids floating-point error in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<array<long long,3>>a(n);
for(int i=0;i<n;i++){long long x,y;cin>>x>>y;a[i]={x*x+y*y,x,y};}
sort(a.begin(),a.end()); for(int i=0;i<k;i++)cout<<a[i][1]<<' '<<a[i][2]<<'\n';`,
      java: String.raw`int n=integer(),k=integer(); long[][] a=new long[n][3];
for(int i=0;i<n;i++){long x=num(),y=num(); a[i]=new long[]{x*x+y*y,x,y};}
Arrays.sort(a,(p,q)->p[0]!=q[0]?Long.compare(p[0],q[0]):p[1]!=q[1]?Long.compare(p[1],q[1]):Long.compare(p[2],q[2]));
StringBuilder sb=new StringBuilder(); for(int i=0;i<k;i++)sb.append(a[i][1]).append(' ').append(a[i][2]).append('\n'); System.out.print(sb.toString().trim());`,
      py: String.raw`n=I(); k=I(); a=[]
for _ in range(n): x=I(); y=I(); a.append((x*x+y*y,x,y))
a.sort(); print('\n'.join(f"{x} {y}" for _,x,y in a[:k]))`,
    },
    {
      title: "Largest Triangle Strut Perimeter",
      treasure: "Sorted Triangle Triplet",
      intro: "From n structural beams, form a non-degenerate triangle with largest possible perimeter (or 0 if impossible).",
      statement: "Given n positive beam lengths, find maximum perimeter a + b + c of three sides forming non-zero area (a + b > c), or 0.",
      input: "First line: n. Second line: n integers.",
      output: "One integer: max valid perimeter or 0.",
      constraints: "3 <= n <= 50000; 1 <= a[i] <= 10^9.",
      samples: [
        ["3\n2 1 2\n", "5", "1 + 2 > 2 forms a valid triangle of perimeter 5."],
        ["3\n1 2 1\n", "0", "1 + 1 is not strictly greater than 2."],
      ],
      hidden: [
        ["4\n3 2 3 4\n", "10"],
        ["4\n3 6 2 3\n", "8"],
        ["4\n1 2 4 8\n", "0"],
      ],
      hints: [
        "Sort lengths ascending.",
        "For any fixed longest side a[i], optimal valid smaller sides are immediately a[i-2] and a[i-1].",
        "Scan i from n-1 down to 2 and return the first triple with a[i-2] + a[i-1] > a[i].",
      ],
      editorial: "Sorting places the largest candidate companions directly adjacent below each top length, solving in O(n log n).",
      time: "O(n log n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x; sort(a.begin(),a.end());
for(int i=n-1;i>=2;i--)if(a[i-2]+a[i-1]>a[i]){cout<<a[i-2]+a[i-1]+a[i];return 0;} cout<<0;`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num(); Arrays.sort(a);
for(int i=n-1;i>=2;i--)if(a[i-2]+a[i-1]>a[i]){System.out.print(a[i-2]+a[i-1]+a[i]);return;} System.out.print(0);`,
      py: String.raw`n=I(); a=sorted(I() for _ in range(n)); ans=0
for i in range(n-1,1,-1):
    if a[i-2]+a[i-1]>a[i]: ans=a[i-2]+a[i-1]+a[i]; break
print(ans)`,
    },
    {
      title: "Maximize Paired Floor Sum",
      treasure: "Pairwise Alignment Lock",
      intro: "Group 2*n numbers into n disjoint pairs (ai, bi) to maximize the sum of min(ai, bi).",
      statement: "Given 2*n integers, compute the maximum possible sum of pair minima across all valid n-pairings.",
      input: "First line: 2*n. Second line: 2*n integers.",
      output: "One integer: maximum sum of min(ai, bi).",
      constraints: "2 <= 2*n <= 50000 (even); -10^9 <= a[i] <= 10^9.",
      samples: [
        ["4\n1 4 3 2\n", "4", "Pairs (1,2) and (3,4) give min sum 1 + 3 = 4."],
        ["6\n6 2 6 5 1 2\n", "9", "Sorted [1,2,2,5,6,6] yields 1 + 2 + 6 = 9."],
      ],
      hidden: [
        ["2\n-5 10\n", "-5"],
        ["4\n10 10 10 10\n", "20"],
        ["4\n-4 -1 0 3\n", "-4"],
      ],
      hints: [
        "Pairing two close values avoids wasting a large number paired with a tiny number.",
        "Sort the array ascending.",
        "Sum every even index 0, 2, 4, ...",
      ],
      editorial: "Sorting and taking elements at indices 0, 2, 4, ... strictly maximizes the sum of pair minima in O(n log n).",
      time: "O(n log n)",
      space: "O(1) extra",
      cpp: String.raw`int m; cin>>m; vector<long long>a(m); for(auto&x:a)cin>>x; sort(a.begin(),a.end());
long long ans=0; for(int i=0;i<m;i+=2)ans+=a[i]; cout<<ans;`,
      java: String.raw`int m=integer(); long[] a=new long[m]; for(int i=0;i<m;i++)a[i]=num(); Arrays.sort(a);
long ans=0; for(int i=0;i<m;i+=2)ans+=a[i]; System.out.print(ans);`,
      py: String.raw`m=I(); a=sorted(I() for _ in range(m)); print(sum(a[0::2]))`,
    },
    {
      title: "Dune Wave Reordering",
      treasure: "Wave Alternator Crest",
      intro: "Arrange elements into canonical wave form a[0] <= a[1] >= a[2] <= a[3] >= ... by sorting ascending and swapping adjacent odd/even pairs (1,2), (3,4)...",
      statement: "Sort the array ascending, then swap each disjoint pair (1,2), (3,4), ... to output a canonical wave sequence.",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers in canonical wave order.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["6\n3 5 2 1 6 4\n", "1 3 2 5 4 6", "Sorted [1,2,3,4,5,6] -> swap (2,3) and (4,5) -> 1 3 2 5 4 6."],
        ["3\n1 2 3\n", "1 3 2", "1 <= 3 >= 2."],
      ],
      hidden: [
        ["1\n8\n", "8"],
        ["2\n5 1\n", "1 5"],
        ["4\n10 20 30 40\n", "10 30 20 40"],
      ],
      hints: [
        "First sort ascending.",
        "Then swap indices (1, 2), (3, 4), (5, 6) while i + 1 < n.",
        "Because input is sorted, every odd slot sits above both neighbors.",
      ],
      editorial: "Sorting then swapping adjacent pairs at indices (2k+1, 2k+2) deterministically builds valid waves in O(n log n).",
      time: "O(n log n)",
      space: "O(1) extra",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x; sort(a.begin(),a.end());
for(int i=1;i+1<n;i+=2)swap(a[i],a[i+1]); for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num(); Arrays.sort(a);
for(int i=1;i+1<n;i+=2){long t=a[i];a[i]=a[i+1];a[i+1]=t;}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[i]);} System.out.print(sb);`,
      py: String.raw`n=I(); a=sorted(I() for _ in range(n))
for i in range(1,n-1,2): a[i],a[i+1]=a[i+1],a[i]
print(' '.join(map(str,a)))`,
    },
    {
      title: "Commander H-Index Score",
      treasure: "Citation Rank Crest",
      intro: "Compute a researcher's maximum H-index h such that at least h missions earned >= h citations.",
      statement: "Given n nonnegative integers c[0..n-1], find largest integer h >= 0 where at least h elements are >= h.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: H-index.",
      constraints: "1 <= n <= 50000; 0 <= c[i] <= 10^9.",
      samples: [
        ["5\n3 0 6 1 5\n", "3", "Three papers (3, 6, 5) have >= 3 citations."],
        ["3\n1 3 1\n", "1", "Only 1 citation threshold is met by >= 1 item."],
      ],
      hidden: [
        ["4\n0 0 0 0\n", "0"],
        ["3\n10 10 10\n", "3"],
        ["5\n1 2 3 4 5\n", "3"],
      ],
      hints: [
        "Sort descending (or bucket-count capped at n).",
        "At 0-based descending index i, count of papers >= c[i] is i + 1.",
        "Count how many indices satisfy c[i] >= i + 1.",
      ],
      editorial: "Sorting descending yields H-index in O(n log n); bucket counting capped at n does O(n).",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<int>cnt(n+1,0); for(int i=0;i<n;i++){long long x;cin>>x;cnt[min<long long>(n,x)]++;}
int tot=0; for(int h=n;h>=0;h--){tot+=cnt[h]; if(tot>=h){cout<<h;return 0;}}`,
      java: String.raw`int n=integer(); int[] cnt=new int[n+1]; for(int i=0;i<n;i++){long x=num(); cnt[(int)Math.min(n,x)]++;}
int tot=0; for(int h=n;h>=0;h--){tot+=cnt[h]; if(tot>=h){System.out.print(h);return;}}`,
      py: String.raw`n=I(); cnt=[0]*(n+1)
for _ in range(n): cnt[min(n,I())]+=1
tot=0
for h in range(n,-1,-1):
    tot+=cnt[h]
    if tot>=h: print(h); break`,
    },
    {
      title: "Minimum Lasers to Clear Drones",
      treasure: "Interval End Piercer",
      intro: "Vertical laser beams at integer x pierce every drone segment [L, R] covering x. Find the minimum beams to pierce all drones.",
      statement: "Given n closed segments [L, R], find the minimum number of vertical points needed so every segment contains at least one chosen point.",
      input: "First line: n. Next n lines: L and R.",
      output: "One integer: minimum laser beams.",
      constraints: "1 <= n <= 50000; -10^9 <= L <= R <= 10^9.",
      samples: [
        ["4\n10 16\n2 8\n1 6\n7 12\n", "2", "Beams at x=6 and x=12 pierce all 4 segments."],
        ["4\n1 2\n3 4\n5 6\n7 8\n", "4", "Disjoint segments each require 1 beam."],
      ],
      hidden: [
        ["1\n3 9\n", "1"],
        ["3\n1 5\n2 5\n3 5\n", "1"],
        ["3\n1 3\n3 5\n5 7\n", "2"],
      ],
      hints: [
        "Sort segments ascending by right endpoint R.",
        "Always place the beam at the earliest uncovered R (greedy optimal choice).",
        "Skip all subsequent segments whose L <= beamX.",
      ],
      editorial: "Sorting by right endpoint and placing shots at segment ends solves interval piercing optimally in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<pair<long long,long long>>a(n); for(auto&p:a)cin>>p.second>>p.first;
sort(a.begin(),a.end()); int shots=0; long long x=LLONG_MIN; bool has=false;
for(auto[r,l]:a){if(!has||l>x){shots++;x=r;has=true;}} cout<<shots;`,
      java: String.raw`int n=integer(); long[][] a=new long[n][2]; for(int i=0;i<n;i++){a[i][0]=num();a[i][1]=num();}
Arrays.sort(a,(p,q)->Long.compare(p[1],q[1])); int shots=0; long x=0; boolean has=false;
for(long[] p:a){if(!has||p[0]>x){shots++;x=p[1];has=true;}} System.out.print(shots);`,
      py: String.raw`n=I(); a=sorted(((I(),I()) for _ in range(n)), key=lambda p:p[1])
shots=0; x=None
for l,r in a:
    if x is None or l>x: shots+=1; x=r
print(shots)`,
    },
    {
      title: "Minimum Schedule Trims",
      treasure: "Activity Conflict Pruner",
      intro: "Erase the fewest half-open intervals [L, R) so no two surviving intervals overlap strictly.",
      statement: "Given n intervals [L, R) (endpoints L == R of two intervals do not conflict), print the minimum number of intervals to remove.",
      input: "First line: n. Next n lines: L and R.",
      output: "One integer: minimum removals.",
      constraints: "1 <= n <= 50000; -10^9 <= L < R <= 10^9.",
      samples: [
        ["4\n1 2\n2 3\n3 4\n1 3\n", "1", "Removing [1,3) leaves 3 non-overlapping intervals."],
        ["3\n1 2\n1 2\n1 2\n", "2", "Keep 1 and remove 2."],
      ],
      hidden: [
        ["2\n1 2\n2 3\n", "0"],
        ["1\n0 5\n", "0"],
        ["4\n1 10\n2 3\n3 4\n4 5\n", "1"],
      ],
      hints: [
        "Minimizing removals equals n minus maximum number of non-overlapping intervals.",
        "Sort by end time R ascending and greedily keep every interval whose L >= prevR.",
        "Output n - kept.",
      ],
      editorial: "Standard greedy interval scheduling keeps max disjoint segments in O(n log n); removals = n - kept.",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<pair<long long,long long>>a(n); for(auto&p:a)cin>>p.second>>p.first;
sort(a.begin(),a.end()); int kept=0; long long end=-1e18; bool has=false;
for(auto[r,l]:a){if(!has||l>=end){kept++;end=r;has=true;}} cout<<n-kept;`,
      java: String.raw`int n=integer(); long[][] a=new long[n][2]; for(int i=0;i<n;i++){a[i][0]=num();a[i][1]=num();}
Arrays.sort(a,(p,q)->Long.compare(p[1],q[1])); int kept=0; long end=0; boolean has=false;
for(long[] p:a){if(!has||p[0]>=end){kept++;end=p[1];has=true;}} System.out.print(n-kept);`,
      py: String.raw`n=I(); a=sorted(((I(),I()) for _ in range(n)), key=lambda p:p[1])
kept=0; end=None
for l,r in a:
    if end is None or l>=end: kept+=1; end=r
print(n-kept)`,
    },
    {
      title: "Largest Concatenated Number",
      treasure: "Lexicographic Pair Sorter",
      intro: "Concatenate n nonnegative integer strings into the largest decimal integer possible.",
      statement: "Given n nonnegative integers, reorder and join them without spaces to maximize the resulting decimal integer string (normalize multiple leading zeros to '0').",
      input: "First line: n. Second line: n nonnegative integer tokens.",
      output: "Largest concatenated decimal string.",
      constraints: "1 <= n <= 50000; 0 <= a[i] <= 10^9.",
      samples: [
        ["2\n10 2\n", "210", "'210' > '102'."],
        ["5\n3 30 34 5 9\n", "9534330", "Custom concatenation order yields 9534330."],
      ],
      hidden: [
        ["3\n0 0 0\n", "0"],
        ["2\n121 12\n", "12121"],
        ["1\n42\n", "42"],
      ],
      hints: [
        "Compare two numbers as strings: A precedes B iff (A + B) > (B + A).",
        "Handle the all-zeros edge case ('000' -> '0').",
        "Verify why '12' precedes '121' ('12121' > '12112').",
      ],
      editorial: "Sorting strings by comparator (a + b) > (b + a) is transitive and produces the globally largest concatenation in O(N log N).",
      time: "O(N log N * digits)",
      space: "O(sum digits)",
      cpp: String.raw`int n; cin>>n; vector<string>a(n); for(auto&s:a)cin>>s;
sort(a.begin(),a.end(),[](const string&x,const string&y){return x+y>y+x;});
if(a[0]=="0"){cout<<0;return 0;} for(auto&s:a)cout<<s;`,
      java: String.raw`int n=integer(); String[] a=new String[n]; for(int i=0;i<n;i++)a[i]=token();
Arrays.sort(a,(x,y)->(y+x).compareTo(x+y));
if(a[0].equals("0")){System.out.print("0");return;} StringBuilder sb=new StringBuilder(); for(String s:a)sb.append(s); System.out.print(sb);`,
      py: String.raw`from functools import cmp_to_key
n=I(); a=[next(tokens).decode() for _ in range(n)]
a.sort(key=cmp_to_key(lambda x,y:-1 if x+y>y+x else (1 if x+y<y+x else 0)))
print("0" if a[0]=="0" else ''.join(a))`,
    },
    {
      title: "Merge-Sort Inversion Count",
      treasure: "Inversion Pair Counter",
      intro: "Measure how far out of sorted order an array sits by counting every pair i < j with a[i] > a[j].",
      statement: "Given n integers, count the exact number of inversions (pairs i < j where a[i] > a[j]).",
      input: "First line: n. Second line: n integers.",
      output: "One integer: inversion count.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["5\n2 4 1 3 5\n", "3", "Inversions: (2,1), (4,1), (4,3)."],
        ["4\n4 3 2 1\n", "6", "Reverse-sorted 4 elements hold 4*3/2 = 6 inversions."],
      ],
      hidden: [
        ["4\n1 2 3 4\n", "0"],
        ["1\n7\n", "0"],
        ["4\n2 2 2 1\n", "3"],
      ],
      hints: [
        "During merge sort, whenever right element R[j] < left element L[i], L[i..mid] are all strictly greater than R[j].",
        "Add (mid - i + 1) to inversion count and store total in a 64-bit integer.",
        "Total time stays O(n log n).",
      ],
      editorial: "Piggybacking on merge sort counts split inversions in O(n log n) time cleanly.",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n),tmp(n); for(auto&x:a)cin>>x;
function<long long(int,int)> ms=[&](int l,int r)->long long{
if(l>=r)return 0; int m=(l+r)/2; long long c=ms(l,m)+ms(m+1,r);
int i=l,j=m+1,k=l; while(i<=m&&j<=r){if(a[i]<=a[j])tmp[k++]=a[i++];else{c+=m-i+1;tmp[k++]=a[j++];}}
while(i<=m)tmp[k++]=a[i++]; while(j<=r)tmp[k++]=a[j++]; for(int p=l;p<=r;p++)a[p]=tmp[p]; return c;};
cout<<ms(0,n-1);`,
      java: String.raw`int n=integer(); long[] a=new long[n],t=new long[n]; for(int i=0;i<n;i++)a[i]=num();
class S{long ms(int l,int r){if(l>=r)return 0; int m=(l+r)/2; long c=ms(l,m)+ms(m+1,r);
int i=l,j=m+1,k=l; while(i<=m&&j<=r){if(a[i]<=a[j])t[k++]=a[i++]; else{c+=m-i+1;t[k++]=a[j++];}}
while(i<=m)t[k++]=a[i++]; while(j<=r)t[k++]=a[j++]; System.arraycopy(t,l,a,l,r-l+1); return c;}}
System.out.print(new S().ms(0,n-1));`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]
def ms(l,r):
    if r-l<=1: return 0
    m=(l+r)//2; c=ms(l,m)+ms(m,r)
    L,R=a[l:m],a[m:r]; i=j=0; k=l
    while i<len(L) and j<len(R):
        if L[i]<=R[j]: a[k]=L[i]; i+=1
        else: a[k]=R[j]; j+=1; c+=len(L)-i
        k+=1
    while i<len(L): a[k]=L[i]; i+=1; k+=1
    while j<len(R): a[k]=R[j]; j+=1; k+=1
    return c
print(ms(0,n))`,
    },
    {
      title: "Sort Matrix Diagonals",
      treasure: "Diagonal Bucket Sorter",
      intro: "Sort every top-left to bottom-right diagonal of an R x C grid independently in ascending order.",
      statement: "Given R, C and an R x C matrix, sort each diagonal (cells sharing constant r - c) ascending and output the updated R x C grid.",
      input: "First line: R and C. Next R lines: C integers each.",
      output: "R lines of C space-separated integers.",
      constraints: "1 <= R, C <= 300.",
      samples: [
        ["3 4\n3 3 1 1\n2 2 1 2\n1 1 1 2\n", "1 1 1 1\n1 2 2 2\n1 2 3 3", "Each diagonal sorted ascending top-left to bottom-right."],
        ["2 2\n5 2\n1 3\n", "3 2\n1 5", "Main diagonal [5,3] sorts to [3,5]."],
      ],
      hidden: [
        ["1 3\n9 4 7\n", "9 4 7"],
        ["3 1\n8\n2\n5\n", "8\n2\n5"],
        ["2 3\n6 5 4\n3 2 1\n", "2 1 4\n3 6 5"],
      ],
      hints: [
        "Cells along the same diagonal share identical key (r - c).",
        "Collect elements per key (r - c), sort each diagonal, and place values back in top-to-bottom scan order.",
        "Works cleanly for rectangular R != C grids.",
      ],
      editorial: "Grouping matrix cells by (r - c) sorts all diagonals independently in O(R*C*log(min(R,C))).",
      time: "O(R*C log(min(R,C)))",
      space: "O(R*C)",
      cpp: String.raw`int r,c; cin>>r>>c; vector<vector<int>>g(r,vector<int>(c));
unordered_map<int,vector<int>> mp;
for(int i=0;i<r;i++)for(int j=0;j<c;j++){cin>>g[i][j];mp[i-j].push_back(g[i][j]);}
for(auto&[k,v]:mp)sort(v.rbegin(),v.rend());
for(int i=0;i<r;i++){for(int j=0;j<c;j++){if(j)cout<<' ';int v=mp[i-j].back();mp[i-j].pop_back();cout<<v;}cout<<'\n';}`,
      java: String.raw`int r=integer(),c=integer(); int[][] g=new int[r][c];
Map<Integer,PriorityQueue<Integer>> mp=new HashMap<>();
for(int i=0;i<r;i++)for(int j=0;j<c;j++){g[i][j]=integer();mp.computeIfAbsent(i-j,k->new PriorityQueue<>()).add(g[i][j]);}
StringBuilder sb=new StringBuilder();
for(int i=0;i<r;i++){for(int j=0;j<c;j++){if(j>0)sb.append(' ');sb.append(mp.get(i-j).poll());}sb.append('\n');}
System.out.print(sb.toString().trim());`,
      py: String.raw`from collections import defaultdict
r=I(); c=I(); mp=defaultdict(list)
for i in range(r):
    for j in range(c): mp[i-j].append(I())
for v in mp.values(): v.sort(reverse=True)
out=[]
for i in range(r): out.append(' '.join(str(mp[i-j].pop()) for j in range(c)))
print('\n'.join(out))`,
    },
    {
      title: "Cooldown Task Scheduler",
      treasure: "Frequency Slot Calculator",
      intro: "Execute n single-unit uppercase tasks where identical task types require at least cooldown k slots between runs. Find minimum total CPU cycles.",
      statement: "Given integer n, cooldown k >= 0, and n uppercase task letters, output minimum CPU intervals (including idle slots) to finish all tasks.",
      input: "First line: n and k. Second line: string of n uppercase letters.",
      output: "One integer: minimum CPU cycles.",
      constraints: "1 <= n <= 100000; 0 <= k <= 100.",
      samples: [
        ["6 2\nAAABBB\n", "8", "A B idle A B idle A B takes 8 intervals."],
        ["6 0\nAAABBB\n", "6", "Zero cooldown runs all 6 back to back."],
      ],
      hidden: [
        ["4 2\nABCD\n", "4"],
        ["1 10\nZ\n", "1"],
        ["8 2\nAAAAAABC\n", "16"],
      ],
      hints: [
        "Only the highest task frequency maxF and how many tasks tie maxF (countMax) limit spacing.",
        "Frame formula: (maxF - 1) * (k + 1) + countMax.",
        "Answer is max(n, frameFormula) because spare non-max tasks fill idles or expand past them seamlessly.",
      ],
      editorial: "Closed-form frequency frame calculation solves task cooldown scheduling in O(n) time and O(1) space.",
      time: "O(n)",
      space: "O(1)",
      cpp: String.raw`int n,k; string s; cin>>n>>k>>s; array<int,26>f{}; int mx=0,cnt=0;
for(char c:s)mx=max(mx,++f[c-'A']); for(int x:f)if(x==mx)cnt++;
cout<<max((long long)n,(long long)(mx-1)*(k+1)+cnt);`,
      java: String.raw`int n=integer(),k=integer(); String s=token(); int[] f=new int[26]; int mx=0,cnt=0;
for(int i=0;i<s.length();i++)mx=Math.max(mx,++f[s.charAt(i)-'A']);
for(int x:f)if(x==mx)cnt++; System.out.print(Math.max((long)n,(long)(mx-1)*(k+1)+cnt));`,
      py: String.raw`n=I(); k=I(); s=next(tokens).decode(); f=[0]*26
for c in s: f[ord(c)-65]+=1
mx=max(f); cnt=sum(1 for x in f if x==mx)
print(max(n,(mx-1)*(k+1)+cnt))`,
    },
    {
      title: "Maximum Successive Gap",
      treasure: "Pigeonhole Bucket Gauge",
      intro: "Find the largest gap between two adjacent elements if the array were sorted in ascending order.",
      statement: "Given n integers, sort (or bucket) them and report the maximum difference b - a between consecutive elements in sorted order (0 if n < 2).",
      input: "First line: n. Second line: n integers.",
      output: "One integer: maximum consecutive difference in sorted array.",
      constraints: "1 <= n <= 50000; 0 <= a[i] <= 10^9.",
      samples: [
        ["4\n3 6 9 1\n", "3", "Sorted [1,3,6,9] has max step 3."],
        ["1\n10\n", "0", "Fewer than 2 elements give 0."],
      ],
      hidden: [
        ["4\n5 5 5 5\n", "0"],
        ["3\n1 1000000 2\n", "999998"],
        ["5\n10 20 5 15 35\n", "15"],
      ],
      hints: [
        "Sort ascending (or use pigeonhole bucket min/max gaps of width ceil((mx-mn)/(n-1))).",
        "Scan sorted array tracking max(a[i] - a[i - 1]).",
        "Return 0 when n < 2.",
      ],
      editorial: "Sorting / pigeonhole bucketing computes exact max sorted neighbor gap in O(n) to O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x;
if(n<2){cout<<0;return 0;} sort(a.begin(),a.end()); long long ans=0;
for(int i=1;i<n;i++)ans=max(ans,a[i]-a[i-1]); cout<<ans;`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
if(n<2){System.out.print(0);return;} Arrays.sort(a); long ans=0;
for(int i=1;i<n;i++)ans=Math.max(ans,a[i]-a[i-1]); System.out.print(ans);`,
      py: String.raw`n=I(); a=sorted(I() for _ in range(n))
print(0 if n<2 else max(a[i]-a[i-1] for i in range(1,n)))`,
    },
    {
      title: "Count Smaller Numbers After Self",
      treasure: "Boss Core: Merge Index Tracker",
      intro: "Boss Trial: For each index i, compute strictly smaller elements appearing to its right (j > i and a[j] < a[i]).",
      statement: "Given n integers a[0..n-1], output n integers cnt[0..n-1] where cnt[i] is the number of j > i with a[j] < a[i].",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["4\n5 2 6 1\n", "2 1 1 0", "Right of 5: {2,1}=2; right of 2: {1}=1; right of 6: {1}=1; right of 1: 0."],
        ["2\n-1 -1\n", "0 0", "Equal numbers are not strictly smaller."],
      ],
      hidden: [
        ["1\n10\n", "0"],
        ["4\n4 3 2 1\n", "3 2 1 0"],
        ["5\n1 2 3 4 5\n", "0 0 0 0 0"],
      ],
      hints: [
        "Merge-sort pairs (value, originalIndex).",
        "Whenever placing left element L[i] during merge, exactly rightMoved elements from right subarray were strictly smaller than L[i]!",
        "Add rightMoved to cnt[L[i].origIdx] before emitting L[i].",
      ],
      editorial: "Counting moved right-half elements during index-preserving merge sort answers all n positions in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); vector<int>idx(n),tmp(n),ans(n,0);
for(int i=0;i<n;i++){cin>>a[i];idx[i]=i;}
function<void(int,int)> ms=[&](int l,int r){if(l>=r)return; int m=(l+r)/2; ms(l,m); ms(m+1,r);
int i=l,j=m+1,k=l,rc=0;
while(i<=m&&j<=r){if(a[idx[j]]<a[idx[i]]){rc++;tmp[k++]=idx[j++];}else{ans[idx[i]]+=rc;tmp[k++]=idx[i++];}}
while(i<=m){ans[idx[i]]+=rc;tmp[k++]=idx[i++];} while(j<=r)tmp[k++]=idx[j++];
for(int p=l;p<=r;p++)idx[p]=tmp[p];};
ms(0,n-1); for(int i=0;i<n;i++){if(i)cout<<' ';cout<<ans[i];}`,
      java: String.raw`int n=integer(); long[] a=new long[n]; int[] idx=new int[n],tmp=new int[n],ans=new int[n];
for(int i=0;i<n;i++){a[i]=num();idx[i]=i;}
class S{void ms(int l,int r){if(l>=r)return; int m=(l+r)/2; ms(l,m); ms(m+1,r);
int i=l,j=m+1,k=l,rc=0;
while(i<=m&&j<=r){if(a[idx[j]]<a[idx[i]]){rc++;tmp[k++]=idx[j++];}else{ans[idx[i]]+=rc;tmp[k++]=idx[i++];}}
while(i<=m){ans[idx[i]]+=rc;tmp[k++]=idx[i++];} while(j<=r)tmp[k++]=idx[j++];
System.arraycopy(tmp,l,idx,l,r-l+1);}}
new S().ms(0,n-1); StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(ans[i]);} System.out.print(sb);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; idx=list(range(n)); ans=[0]*n
def ms(l,r):
    if r-l<=1: return
    m=(l+r)//2; ms(l,m); ms(m,r)
    L,R=idx[l:m],idx[m:r]; i=j=rc=0; k=l
    while i<len(L) and j<len(R):
        if a[R[j]]<a[L[i]]: idx[k]=R[j]; rc+=1; j+=1
        else: ans[L[i]]+=rc; idx[k]=L[i]; i+=1
        k+=1
    while i<len(L): ans[L[i]]+=rc; idx[k]=L[i]; i+=1; k+=1
    while j<len(R): idx[k]=R[j]; j+=1; k+=1
ms(0,n); print(' '.join(map(str,ans)))`,
    },
  ],
  9
);

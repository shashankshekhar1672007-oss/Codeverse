const { build } = require("./build");

module.exports = build(
  "array-archipelago",
  [
    {
      title: "Orbital Ring Wrap Sum",
      treasure: "Circular Relay Core",
      intro: "A circular ring of orbital thrusters outputs signed thrust values. Find the maximum contiguous arc sum, allowing wrap-around across the ring seam.",
      statement: "Given a circular integer array of length n, output the maximum possible sum of a nonempty contiguous subarray (wrapping from the end back to index 0 is allowed).",
      input: "First line: n. Second line: n space-separated integers.",
      output: "One integer: the maximum nonempty circular subarray sum.",
      constraints: "1 <= n <= 50000; -10^5 <= a[i] <= 10^5.",
      samples: [
        ["5\n5 -3 5 0 0\n", "10", "Wrapping from the end gives 5 + 5 = 10."],
        ["3\n-3 -2 -3\n", "-2", "All elements are negative; pick the single -2."],
      ],
      hidden: [
        ["4\n1 -2 3 -2\n", "3"],
        ["6\n8 -1 3 4 -2 1\n", "15"],
        ["1\n42\n", "42"],
      ],
      hints: [
        "A wrapping maximum subarray leaves a contiguous non-wrapping minimum subarray in the middle.",
        "Compute standard Kadane maxSum, minimum subarray minSum, and total sum.",
        "If maxSum < 0 (all negative), return maxSum; otherwise return max(maxSum, total - minSum).",
      ],
      editorial: "Either the optimal segment lies inside [0..n-1] (found by Kadane maxSum) or wraps across n-1 to 0 (total - minSum). When all numbers are negative, total equals minSum so return maxSum directly.",
      time: "O(n)",
      space: "O(1)",
      cpp: `int n; cin>>n; long long tot=0,curMax=-1e18,bestMax=-1e18,curMin=1e18,bestMin=1e18;
for(int i=0;i<n;i++){long long x;cin>>x;tot+=x;curMax=max(x,curMax+x);bestMax=max(bestMax,curMax);curMin=min(x,curMin+x);bestMin=min(bestMin,curMin);}
cout<<(bestMax<0?bestMax:max(bestMax,tot-bestMin));`,
      java: `int n=integer(); long tot=0,curMax=Long.MIN_VALUE/4,bestMax=Long.MIN_VALUE/4,curMin=Long.MAX_VALUE/4,bestMin=Long.MAX_VALUE/4;
for(int i=0;i<n;i++){long x=num(); tot+=x; curMax=Math.max(x,curMax+x); bestMax=Math.max(bestMax,curMax); curMin=Math.min(x,curMin+x); bestMin=Math.min(bestMin,curMin);}
System.out.print(bestMax<0?bestMax:Math.max(bestMax,tot-bestMin));`,
      py: `n=I(); a=[I() for _ in range(n)]
tot=sum(a); cm=bm=a[0]; cn=bn=a[0]
for x in a[1:]:
    cm=max(x,cm+x); bm=max(bm,cm)
    cn=min(x,cn+x); bn=min(bn,cn)
print(bm if bm<0 else max(bm,tot-bn))`,
    },
    {
      title: "Sector Exclusion Product",
      treasure: "Modular Product Prism",
      intro: "Sensor arrays must compute every position's excluded product modulo 1000000007 without using division (in case zeros exist).",
      statement: "Given n integers a[0..n-1], print n integers where output[i] equals the product of all a[j] with j != i modulo 1000000007.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "n space-separated integers modulo 1000000007.",
      constraints: "2 <= n <= 50000; 0 <= a[i] <= 10^9.",
      samples: [
        ["4\n1 2 3 4\n", "24 12 8 6", "Products excluding index i are 24, 12, 8, and 6."],
        ["3\n2 0 5\n", "0 10 0", "Zero at index 1 clears index 0 and 2, leaving 2*5=10 at index 1."],
      ],
      hidden: [
        ["4\n0 0 3 4\n", "0 0 0 0"],
        ["2\n7 9\n", "9 7"],
        ["5\n100000 100000 1 2 3\n", "600000 600000 999999587 999999797 999999867"],
      ],
      hints: [
        "Avoid division because elements can be zero.",
        "Forward pass fills prefix products before each i.",
        "Backward pass multiplies suffix products after each i modulo 10^9+7.",
      ],
      editorial: "Store prefix[i] = prod(0..i-1) during a left-to-right pass, then multiply by a running suffix product moving right-to-left under MOD = 1000000007.",
      time: "O(n)",
      space: "O(1) extra besides output",
      cpp: `int n; cin>>n; const long long M=1000000007; vector<long long>a(n),res(n,1);
for(int i=0;i<n;i++){cin>>a[i];a[i]%=M;}
long long p=1; for(int i=0;i<n;i++){res[i]=p;p=p*a[i]%M;}
long long s=1; for(int i=n-1;i>=0;i--){res[i]=res[i]*s%M;s=s*a[i]%M;}
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<res[i];}`,
      java: `int n=integer(); long M=1000000007L; long[] a=new long[n],res=new long[n];
for(int i=0;i<n;i++)a[i]=num()%M;
long p=1; for(int i=0;i<n;i++){res[i]=p;p=p*a[i]%M;}
long s=1; StringBuilder sb=new StringBuilder();
for(int i=n-1;i>=0;i--){res[i]=res[i]*s%M;s=s*a[i]%M;}
for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(res[i]);}
System.out.print(sb);`,
      py: `M=10**9+7; n=I(); a=[I()%M for _ in range(n)]; res=[1]*n
p=1
for i in range(n): res[i]=p; p=p*a[i]%M
s=1
for i in range(n-1,-1,-1): res[i]=res[i]*s%M; s=s*a[i]%M
print(' '.join(map(str,res)))`,
    },
    {
      title: "Longest Asteroid Streak",
      treasure: "Consecutive Beacon Chain",
      intro: "Scattered orbital coordinates contain hidden consecutive integer runs. Measure the longest unbroken integer sequence without full sorting.",
      statement: "Given an unsorted array of n integers, find the length of the longest consecutive integer sequence (elements do not need to be adjacent in input; duplicates do not extend length).",
      input: "First line: n. Second line: n integers.",
      output: "One integer: longest consecutive run length.",
      constraints: "0 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["6\n100 4 200 1 3 2\n", "4", "1, 2, 3, 4 forms a consecutive run of length 4."],
        ["5\n9 1 4 7 3\n", "2", "3 and 4 form the longest consecutive pair."],
      ],
      hidden: [
        ["0\n", "0"],
        ["5\n5 5 5 5 5\n", "1"],
        ["8\n10 5 12 3 55 11 4 2\n", "4"],
      ],
      hints: [
        "Insert all numbers into a hash set.",
        "Only start counting upward from x if (x - 1) is NOT in the set.",
        "Each element is visited at most twice overall, giving O(n) average runtime.",
      ],
      editorial: "Placing all distinct numbers in a hash set lets us detect sequence starts where x - 1 is absent, then step x + 1, x + 2, ... until the run stops.",
      time: "O(n) expected",
      space: "O(n)",
      cpp: `int n; if(!(cin>>n)||n==0){cout<<0;return 0;} unordered_set<long long> s; s.reserve(n*2);
for(int i=0;i<n;i++){long long x;cin>>x;s.insert(x);}
long long best=0;
for(long long x:s){if(!s.count(x-1)){long long cur=x;while(s.count(cur+1))cur++;best=max(best,cur-x+1);}}
cout<<best;`,
      java: `int n=integer(); if(n==0){System.out.print(0);return;}
HashSet<Long> s=new HashSet<>(n*2);
for(int i=0;i<n;i++)s.add(num());
long best=0;
for(long x:s){if(!s.contains(x-1)){long cur=x;while(s.contains(cur+1))cur++;best=Math.max(best,cur-x+1);}}
System.out.print(best);`,
      py: `n=I()
if n==0: print(0)
else:
    s=set(I() for _ in range(n)); best=0
    for x in s:
        if x-1 not in s:
            cur=x
            while cur+1 in s: cur+=1
            best=max(best,cur-x+1)
    print(best)`,
    },
    {
      title: "Tri-Color Thruster Sort",
      treasure: "Three-Way Partition Valve",
      intro: "Fuel cells arrive labeled 0 (cryo), 1 (ion), or 2 (plasma). Group all 0s, 1s, and 2s in ascending order in a single linear pass.",
      statement: "Given n integers each in {0, 1, 2}, sort them in ascending order in O(n) time and O(1) extra space.",
      input: "First line: n. Second line: n integers in {0, 1, 2}.",
      output: "n space-separated integers sorted ascending.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["6\n2 0 2 1 1 0\n", "0 0 1 1 2 2", "All 0s precede 1s, followed by 2s."],
        ["3\n2 0 1\n", "0 1 2", "Single item of each type sorted."],
      ],
      hidden: [
        ["4\n2 2 2 2\n", "2 2 2 2"],
        ["5\n1 0 1 0 1\n", "0 0 1 1 1"],
        ["1\n0\n", "0"],
      ],
      hints: [
        "Track three boundaries: lo (end of 0s), mid (scanner), hi (start of 2s).",
        "When a[mid] == 0 swap with lo and advance both lo and mid.",
        "When a[mid] == 2 swap with hi and decrement hi ONLY (do not advance mid yet).",
      ],
      editorial: "Dutch National Flag maintains [0..lo-1] as 0s, [lo..mid-1] as 1s, and [hi+1..n-1] as 2s in one pass.",
      time: "O(n)",
      space: "O(1) auxiliary",
      cpp: `int n; cin>>n; vector<int>a(n); for(int&x:a)cin>>x;
int lo=0,mid=0,hi=n-1;
while(mid<=hi){if(a[mid]==0)swap(a[lo++],a[mid++]);else if(a[mid]==1)mid++;else swap(a[mid],a[hi--]);}
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<a[i];}`,
      java: `int n=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer();
int lo=0,mid=0,hi=n-1;
while(mid<=hi){if(a[mid]==0){int t=a[lo];a[lo++]=a[mid];a[mid++]=t;}else if(a[mid]==1)mid++;else{int t=a[mid];a[mid]=a[hi];a[hi--]=t;}}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(a[i]);}
System.out.print(sb);`,
      py: `n=I(); a=[I() for _ in range(n)]; lo=mid=0; hi=n-1
while mid<=hi:
    if a[mid]==0: a[lo],a[mid]=a[mid],a[lo]; lo+=1; mid+=1
    elif a[mid]==1: mid+=1
    else: a[mid],a[hi]=a[hi],a[mid]; hi-=1
print(' '.join(map(str,a)))`,
    },
    {
      title: "Minimum Swaps to Cluster",
      treasure: "Contiguous Cargo Magnet",
      intro: "All crates weighing at most K must stand side by side on the loading strip. Count the minimum swaps required to group them together.",
      statement: "Given array a of n integers and threshold K, find the minimum number of swaps needed to bring all elements <= K into one contiguous block.",
      input: "First line: n and K. Second line: n integers.",
      output: "One integer: minimum swaps (0 if <= 1 qualifying element).",
      constraints: "1 <= n <= 50000; -10^9 <= a[i], K <= 10^9.",
      samples: [
        ["5 3\n2 1 5 6 3\n", "1", "There are 3 elements <= 3. Sliding a size-3 window [2,1,5] or [1,5,6] leaves max 2 inside, so 1 swap groups all 3."],
        ["7 5\n2 7 9 5 8 7 4\n", "2", "Three qualifying elements (2,5,4); every length-3 window holds at most 1 of them, needing 2 swaps."],
      ],
      hidden: [
        ["4 10\n12 15 20 30\n", "0"],
        ["5 5\n1 2 3 4 5\n", "0"],
        ["6 3\n5 1 2 6 3 1\n", "1"],
      ],
      hints: [
        "First count total elements good <= K.",
        "Any final clustered arrangement is a contiguous window of length good.",
        "Slide a fixed window of size good and minimize the count of bad (> K) elements inside it.",
      ],
      editorial: "If there are G elements <= K, slide a window of width G across the array tracking how many elements exceed K; the minimum bad count is exact minimum swaps.",
      time: "O(n)",
      space: "O(n)",
      cpp: `int n; long long k; cin>>n>>k; vector<long long>a(n); int good=0;
for(int i=0;i<n;i++){cin>>a[i];if(a[i]<=k)good++;}
if(good<=1){cout<<0;return 0;}
int bad=0; for(int i=0;i<good;i++)if(a[i]>k)bad++;
int ans=bad;
for(int i=good;i<n;i++){if(a[i-good]>k)bad--;if(a[i]>k)bad++;ans=min(ans,bad);}
cout<<ans;`,
      java: `int n=integer(); long k=num(); long[] a=new long[n]; int good=0;
for(int i=0;i<n;i++){a[i]=num();if(a[i]<=k)good++;}
if(good<=1){System.out.print(0);return;}
int bad=0; for(int i=0;i<good;i++)if(a[i]>k)bad++;
int ans=bad;
for(int i=good;i<n;i++){if(a[i-good]>k)bad--;if(a[i]>k)bad++;ans=Math.min(ans,bad);}
System.out.print(ans);`,
      py: `n=I(); k=I(); a=[I() for _ in range(n)]
good=sum(1 for x in a if x<=k)
if good<=1: print(0)
else:
    bad=sum(1 for x in a[:good] if x>k); ans=bad
    for i in range(good,n):
        if a[i-good]>k: bad-=1
        if a[i]>k: bad+=1
        ans=min(ans,bad)
    print(ans)`,
    },
    {
      title: "Equilibrium Split Points",
      treasure: "Orbital Balance Sensor",
      intro: "Count how many partition points split the cargo ledger into two nonempty prefixes and suffixes of identical total weight.",
      statement: "Given n integers, count indices i (0 <= i < n - 1) such that sum(a[0..i]) equals sum(a[i+1..n-1]).",
      input: "First line: n. Second line: n integers.",
      output: "One integer: count of valid equilibrium splits.",
      constraints: "2 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["5\n1 2 3 3 3\n", "1", "Splitting after index 2 gives [1,2,3]=6 and [3,3]=6."],
        ["4\n1 -1 1 -1\n", "1", "Only split after index 1 gives [1,-1]=0 and [1,-1]=0."],
      ],
      hidden: [
        ["4\n0 0 0 0\n", "3"],
        ["2\n5 5\n", "1"],
        ["3\n1 2 4\n", "0"],
      ],
      hints: [
        "Compute the total array sum first.",
        "Scan i from 0 to n - 2 accumulating leftSum.",
        "Whenever 2 * leftSum == totalSum, increment the answer.",
      ],
      editorial: "At split i, suffix sum is total - leftSum, so leftSum == suffix iff 2 * leftSum == total. Scanning once up to n-2 gives O(n) time and O(1) space.",
      time: "O(n)",
      space: "O(1) auxiliary",
      cpp: `int n; cin>>n; vector<long long>a(n); long long tot=0;
for(int i=0;i<n;i++){cin>>a[i];tot+=a[i];}
long long left=0; int ans=0;
for(int i=0;i<n-1;i++){left+=a[i];if(left*2==tot)ans++;}
cout<<ans;`,
      java: `int n=integer(); long[] a=new long[n]; long tot=0;
for(int i=0;i<n;i++){a[i]=num();tot+=a[i];}
long left=0; int ans=0;
for(int i=0;i<n-1;i++){left+=a[i];if(left*2==tot)ans++;}
System.out.print(ans);`,
      py: `n=I(); a=[I() for _ in range(n)]; tot=sum(a); left=ans=0
for x in a[:-1]:
    left+=x
    if left*2==tot: ans+=1
print(ans)`,
    },
    {
      title: "Difference Array Peak Surge",
      treasure: "Pulse Surge Gauge",
      intro: "Range boosters inject delta flux across segments [L, R]. Report the maximum peak across all n sectors after Q injections.",
      statement: "Start with n zeros (1-indexed). Apply q updates (l, r, v) adding v to indices l..r inclusive. Output the maximum value among all n elements.",
      input: "First line: n and q. Next q lines: l, r, v.",
      output: "One integer: peak final sector value.",
      constraints: "1 <= n, q <= 50000; 1 <= l <= r <= n; -10^7 <= v <= 10^7.",
      samples: [
        ["5 3\n1 2 10\n2 5 5\n3 4 3\n", "15", "Final values [10, 15, 8, 8, 5]; maximum is 15."],
        ["3 2\n1 3 -4\n2 2 5\n", "1", "Final array [-4, 1, -4]; peak is 1."],
      ],
      hidden: [
        ["4 1\n1 4 100\n", "100"],
        ["3 2\n1 2 -10\n2 3 -5\n", "-5"],
        ["5 2\n1 1 7\n5 5 9\n", "9"],
      ],
      hints: [
        "Avoid looping over [l, r] per query.",
        "Store diff[l] += v and diff[r + 1] -= v in O(1).",
        "Sweep i from 1 to n accumulating prefix sum and tracking the global max.",
      ],
      editorial: "A difference array records range endpoints in O(1) each, then reconstructs exact sector values in a single linear prefix pass.",
      time: "O(n + q)",
      space: "O(n)",
      cpp: `int n,q; cin>>n>>q; vector<long long>d(n+2,0);
while(q--){int l,r;long long v;cin>>l>>r>>v;d[l]+=v;d[r+1]-=v;}
long long cur=0,best=-1e18;
for(int i=1;i<=n;i++){cur+=d[i];best=max(best,cur);}
cout<<best;`,
      java: `int n=integer(),q=integer(); long[] d=new long[n+2];
while(q-->0){int l=integer(),r=integer(); long v=num(); d[l]+=v; d[r+1]-=v;}
long cur=0,best=Long.MIN_VALUE;
for(int i=1;i<=n;i++){cur+=d[i]; best=Math.max(best,cur);}
System.out.print(best);`,
      py: `n=I(); q=I(); d=[0]*(n+2)
for _ in range(q):
    l=I(); r=I(); v=I(); d[l]+=v; d[r+1]-=v
cur=0; best=-10**18
for i in range(1,n+1): cur+=d[i]; best=max(best,cur)
print(best)`,
    },
    {
      title: "Harmonic Remainder Subarrays",
      treasure: "Modulo Resonance Crystal",
      intro: "Count every contiguous signal stretch whose signed total is an exact multiple of orbital period K.",
      statement: "Given n integers and positive integer K, count nonempty contiguous subarrays whose sum is divisible by K.",
      input: "First line: n and K. Second line: n integers.",
      output: "One integer: count of divisible subarrays.",
      constraints: "1 <= n <= 50000; 1 <= K <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["6 5\n4 5 0 -2 -3 1\n", "7", "Seven contiguous segments sum to multiples of 5."],
        ["3 3\n3 3 3\n", "6", "All six nonempty subarrays are divisible by 3."],
      ],
      hidden: [
        ["3 4\n1 2 3\n", "0"],
        ["4 2\n-1 -1 -1 -1\n", "4"],
        ["5 1\n7 8 9 10 11\n", "15"],
      ],
      hints: [
        "Subarray sum (prefix[r] - prefix[l]) % K == 0 iff prefix[r] and prefix[l] have the same normalized remainder mod K.",
        "Normalize negative remainders using ((sum % K) + K) % K.",
        "Start freq[0] = 1 for the empty prefix, then add freq[rem] before incrementing freq[rem].",
      ],
      editorial: "Maintaining frequencies of normalized prefix remainders in [0..K-1] turns interval divisibility checks into an O(n + K) tally.",
      time: "O(n + K)",
      space: "O(K)",
      cpp: `int n,k; cin>>n>>k; vector<long long>cnt(k,0); cnt[0]=1; long long pref=0,ans=0;
for(int i=0;i<n;i++){long long x;cin>>x;pref=((pref+x)%k+k)%k;ans+=cnt[pref];cnt[pref]++;}
cout<<ans;`,
      java: `int n=integer(),k=integer(); long[] cnt=new long[k]; cnt[0]=1; long pref=0,ans=0;
for(int i=0;i<n;i++){long x=num(); pref=((pref+x)%k+k)%k; ans+=cnt[(int)pref]; cnt[(int)pref]++;}
System.out.print(ans);`,
      py: `n=I(); k=I(); cnt=[0]*k; cnt[0]=1; pref=ans=0
for _ in range(n):
    pref=(pref+I())%k; ans+=cnt[pref]; cnt[pref]+=1
print(ans)`,
    },
    {
      title: "Orbital Containment Reservoir",
      treasure: "Boss Core: Twin Wall Basin",
      intro: "Boss Trial: Select two vertical bulkhead walls so the trapped liquid volume (width × min height) reaches its theoretical maximum.",
      statement: "Given n nonnegative bulkhead heights h[0..n-1], find two distinct indices i < j maximizing (j - i) * min(h[i], h[j]). Print that maximum volume.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: maximum water volume trapped between two walls.",
      constraints: "2 <= n <= 50000; 0 <= h[i] <= 10^9.",
      samples: [
        ["9\n1 8 6 2 5 4 8 3 7\n", "49", "Indices 1 (height 8) and 8 (height 7) hold width 7 * min(8,7) = 49."],
        ["2\n1 1\n", "1", "Width 1 * height 1 = 1."],
      ],
      hidden: [
        ["5\n4 3 2 1 4\n", "16"],
        ["4\n0 5 0 5\n", "10"],
        ["6\n1 2 4 3 2 1\n", "6"],
      ],
      hints: [
        "Start two pointers at extreme walls l = 0 and r = n - 1.",
        "Moving the taller wall inward can never beat the current area because width shrinks while height is still bounded by the shorter wall.",
        "Always advance the shorter pointer inward until l meets r.",
      ],
      editorial: "With l=0, r=n-1, compute (r-l)*min(h[l],h[r]) and step whichever side has the smaller height, guaranteeing optimal discovery in linear time.",
      time: "O(n)",
      space: "O(1) auxiliary",
      cpp: `int n; cin>>n; vector<long long>h(n); for(auto&x:h)cin>>x;
int l=0,r=n-1; long long best=0;
while(l<r){best=max(best,(long long)(r-l)*min(h[l],h[r])); if(h[l]<h[r])l++; else r--;}
cout<<best;`,
      java: `int n=integer(); long[] h=new long[n]; for(int i=0;i<n;i++)h[i]=num();
int l=0,r=n-1; long best=0;
while(l<r){best=Math.max(best,(long)(r-l)*Math.min(h[l],h[r])); if(h[l]<h[r])l++; else r--;}
System.out.print(best);`,
      py: `n=I(); h=[I() for _ in range(n)]; l=0; r=n-1; best=0
while l<r:
    best=max(best,(r-l)*min(h[l],h[r]))
    if h[l]<h[r]: l+=1
    else: r-=1
print(best)`,
    },
  ],
  16
);

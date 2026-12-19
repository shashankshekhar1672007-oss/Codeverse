const { build } = require("./build");

function genParens(n) {
  const out = [];
  function go(o, c, s) {
    if (o === n && c === n) { out.push(s); return; }
    if (o < n) go(o + 1, c, s + "(");
    if (c < o) go(o, c + 1, s + ")");
  }
  go(0, 0, "");
  return out.join("\n");
}

module.exports = build(
  "recursion-realm",
  [
    {
      title: "Subset Target Counter",
      treasure: "Recursive Subset Counter",
      intro: "Count how many subsets of n integers sum to exact target T via recursive branching.",
      statement: "Given n integers (1 <= n <= 20) and target T, count all subsets (empty subset sums to 0) summing to T.",
      input: "First line: n and T. Second line: n integers.",
      output: "One integer: count of matching subsets.",
      constraints: "1 <= n <= 20; -10^6 <= a[i], T <= 10^6.",
      samples: [
        ["4 5\n1 2 3 4\n", "2", "Subsets {1,4} and {2,3} sum to 5."],
        ["3 0\n-1 1 0\n", "4", "Empty, {0}, {-1,1}, {-1,1,0}."],
      ],
      hidden: [
        ["3 10\n1 2 3\n", "0"],
        ["1 5\n5\n", "1"],
        ["5 3\n1 1 1 1 1\n", "10"],
      ],
      hints: [
        "At index i, branch into include a[i] vs exclude a[i].",
        "Base case i == n returns 1 if sum == T else 0.",
        "With n <= 20, 2^20 calls run swiftly.",
      ],
      editorial: "Include/exclude binary recursion explores all 2^n subsets cleanly.",
      time: "O(2^n)",
      space: "O(n)",
      cpp: String.raw`int n; long long T; cin>>n>>T; vector<long long>a(n); for(auto&x:a)cin>>x;
function<long long(int,long long)> dfs=[&](int i,long long s)->long long{return i==n?(s==T):dfs(i+1,s)+dfs(i+1,s+a[i]);};
cout<<dfs(0,0);`,
      java: String.raw`int n=integer(); long T=num(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
class D{long f(int i,long s){return i==n?(s==T?1:0):f(i+1,s)+f(i+1,s+a[i]);}}
System.out.print(new D().f(0,0));`,
      py: String.raw`n=I(); T=I(); a=[I() for _ in range(n)]
def f(i,s): return (1 if s==T else 0) if i==n else f(i+1,s)+f(i+1,s+a[i])
print(f(0,0))`,
    },
    {
      title: "Generate Balanced Bracket Pairs",
      treasure: "Recursive Parenthesis Mirror",
      intro: "Emit all valid balanced parenthesis strings of n pairs in sorted lexicographic order ('(' before ')').",
      statement: "Given integer n (1 <= n <= 8), print every valid balanced sequence of n pairs of parentheses in lexicographic order, one per line.",
      input: "One integer n.",
      output: "Sorted valid bracket strings, one per line.",
      constraints: "1 <= n <= 8.",
      samples: [
        ["2\n", "(())\n()()", "Two valid bracket strings of 2 pairs."],
        ["1\n", "()", "Single pair."],
      ],
      hidden: [
        ["3\n", genParens(3)],
        ["4\n", genParens(4)],
        ["5\n", genParens(5)],
      ],
      hints: [
        "Recurse tracking openCount and closeCount used so far.",
        "Always try '(' first (when openCount < n) before ')' (when closeCount < openCount) to guarantee sorted lexicographic output automatically.",
        "Emit when length reaches 2 * n.",
      ],
      editorial: "Branching '(' before ')' while keeping open >= close prints Catalan-numbered valid sequences in sorted order.",
      time: "O(Catalan(n) * n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; string cur;
function<void(int,int)> dfs=[&](int o,int c){if(o==n&&c==n){cout<<cur<<'\n';return;}
if(o<n){cur.push_back('(');dfs(o+1,c);cur.pop_back();}
if(c<o){cur.push_back(')');dfs(o,c+1);cur.pop_back();}}; dfs(0,0);`,
      java: String.raw`int n=integer(); StringBuilder cur=new StringBuilder(),out=new StringBuilder();
class D{void f(int o,int c){if(o==n&&c==n){out.append(cur).append('\n');return;}
if(o<n){cur.append('(');f(o+1,c);cur.setLength(cur.length()-1);}
if(c<o){cur.append(')');f(o,c+1);cur.setLength(cur.length()-1);}}}
new D().f(0,0); System.out.print(out.toString().trim());`,
      py: String.raw`n=I(); out=[]
def f(o,c,s):
    if o==n and c==n: out.append(s); return
    if o<n: f(o+1,c,s+'(')
    if c<o: f(o,c+1,s+')')
f(0,0,''); print('\n'.join(out))`,
    },
    {
      title: "Lexicographic K-Combinations",
      treasure: "Sorted Combination Vault",
      intro: "Enumerate all k-element subsets of {1..n} in strict ascending lexicographic order.",
      statement: "Given n and k (1 <= k <= n <= 12), output every sorted k-subset of 1..n in lexicographic order, one subset per line.",
      input: "Two integers n and k.",
      output: "All C(n, k) lines of k ascending integers.",
      constraints: "1 <= k <= n <= 12; C(n,k) <= 1000.",
      samples: [
        ["4 2\n", "1 2\n1 3\n1 4\n2 3\n2 4\n3 4", "All 6 size-2 combinations of 1..4."],
        ["3 3\n", "1 2 3", "Only full subset exists."],
      ],
      hidden: [
        ["3 1\n", "1\n2\n3"],
        ["1 1\n", "1"],
        ["5 4\n", "1 2 3 4\n1 2 3 5\n1 2 4 5\n1 3 4 5\n2 3 4 5"],
      ],
      hints: [
        "Pass start value in recursion from 1..n.",
        "Stop early if remaining elements n - x + 1 < k - cur.size().",
        "Loop x from start upward so combinations emerge sorted.",
      ],
      editorial: "Standard backtracking recursion over increasing candidate integers enumerates all combinations cleanly.",
      time: "O(C(n, k) * k)",
      space: "O(k)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<int>cur;
function<void(int)> dfs=[&](int st){if((int)cur.size()==k){for(int i=0;i<k;i++){if(i)cout<<' ';cout<<cur[i];}cout<<'\n';return;}
for(int x=st;x<=n-(k-(int)cur.size())+1;x++){cur.push_back(x);dfs(x+1);cur.pop_back();}}; dfs(1);`,
      java: String.raw`int n=integer(),k=integer(); List<Integer> cur=new ArrayList<>(); StringBuilder sb=new StringBuilder();
class D{void f(int st){if(cur.size()==k){for(int i=0;i<k;i++){if(i>0)sb.append(' ');sb.append(cur.get(i));}sb.append('\n');return;}
for(int x=st;x<=n-(k-cur.size())+1;x++){cur.add(x);f(x+1);cur.remove(cur.size()-1);}}}
new D().f(1); System.out.print(sb.toString().trim());`,
      py: String.raw`n=I(); k=I(); cur=[]; out=[]
def f(st):
    if len(cur)==k: out.append(' '.join(map(str,cur))); return
    for x in range(st,n-(k-len(cur))+2): cur.append(x); f(x+1); cur.pop()
f(1); print('\n'.join(out))`,
    },
    {
      title: "N-Queens Orbit Placements",
      treasure: "Bitmask Queen Shield",
      intro: "Count how many safe placements exist for N non-attacking orbital beacons on an N x N grid.",
      statement: "Given integer N (1 <= N <= 11), output the number of distinct solutions to the N-Queens puzzle.",
      input: "One integer N.",
      output: "One integer: count of distinct N-Queens layouts.",
      constraints: "1 <= N <= 11.",
      samples: [
        ["4\n", "2", "4x4 grid permits 2 valid solutions."],
        ["1\n", "1", "1x1 grid permits 1 placement."],
      ],
      hidden: [
        ["2\n", "0"],
        ["3\n", "0"],
        ["8\n", "92"],
      ],
      hints: [
        "Place one queen per row from row 0 to N-1.",
        "Track occupied columns, main diagonals (r - c), and anti-diagonals (r + c) using arrays or bitmasks.",
        "Backtrack on failure.",
      ],
      editorial: "Column and diagonal bitmask recursion solves up to N=11 in milliseconds.",
      time: "O(N!)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; long long ans=0; int all=(1<<n)-1;
function<void(int,int,int)> dfs=[&](int col,int d1,int d2){if(col==all){ans++;return;}
int avail=all&~(col|d1|d2); while(avail){int bit=avail&-avail;avail-=bit;dfs(col|bit,(d1|bit)<<1,(d2|bit)>>1);}};
dfs(0,0,0); cout<<ans;`,
      java: String.raw`int n=integer(),all=(1<<n)-1; long[] ans={0};
class D{void f(int c,int d1,int d2){if(c==all){ans[0]++;return;} int av=all&~(c|d1|d2);
while(av!=0){int b=av&-av;av-=b;f(c|b,(d1|b)<<1,(d2|b)>>1);}}}
new D().f(0,0,0); System.out.print(ans[0]);`,
      py: String.raw`n=I(); full=(1<<n)-1; ans=0
def f(c,d1,d2):
    global ans
    if c==full: ans+=1; return
    av=full&~(c|d1|d2)
    while av: b=av&-av; av-=b; f(c|b,((d1|b)<<1)&full,(d2|b)>>1)
f(0,0,0); print(ans)`,
    },
    {
      title: "Josephus Circle Survivor",
      treasure: "Cyclic Elimination Seal",
      intro: "N pilots sit around a circular table numbered 1..N. Counting every K-th pilot eliminates one until only 1 survivor remains.",
      statement: "Given N and K (1 <= N, K <= 50000), find the 1-based position of the last surviving pilot.",
      input: "Two integers N and K.",
      output: "One integer: 1-based survivor position.",
      constraints: "1 <= N, K <= 50000.",
      samples: [
        ["5 2\n", "3", "Eliminations: 2, 4, 1, 5 -> 3 survives."],
        ["6 5\n", "1", "Survivor is 1."],
      ],
      hidden: [
        ["1 10\n", "1"],
        ["7 3\n", "4"],
        ["10 1\n", "10"],
      ],
      hints: [
        "Use recurrence J(1) = 0 (0-based) and J(i) = (J(i - 1) + K) % i.",
        "Build bottom-up or recursively; add 1 at the end for 1-based output.",
        "Avoid recursion depth > 50000 in Python by iterating i = 2..N.",
      ],
      editorial: "The modular shift recurrence solves Josephus cleanly in O(N) time and O(1) space.",
      time: "O(N)",
      space: "O(1)",
      cpp: String.raw`int n,k; cin>>n>>k; int ans=0; for(int i=2;i<=n;i++)ans=(ans+k)%i; cout<<ans+1;`,
      java: String.raw`int n=integer(),k=integer(),ans=0; for(int i=2;i<=n;i++)ans=(ans+k)%i; System.out.print(ans+1);`,
      py: String.raw`n=I(); k=I(); ans=0
for i in range(2,n+1): ans=(ans+k)%i
print(ans+1)`,
    },
    {
      title: "Recursive Super Digit",
      treasure: "Digital Root Multiplier",
      intro: "Form a giant integer by concatenating digit string N repeatedly K times, then recursively sum its digits until a single digit remains.",
      statement: "Given non-empty positive digit string N and multiplier K, compute the recursive single-digit super digit.",
      input: "String N and integer K.",
      output: "One single digit (1..9 or 0).",
      constraints: "1 <= |N| <= 100000; 1 <= K <= 10^9.",
      samples: [
        ["9875 4\n", "8", "sum(9875)=29 -> 29*4=116 -> 1+1+6=8."],
        ["148 3\n", "3", "(1+4+8)*3=39 -> 12 -> 3."],
      ],
      hidden: [
        ["0 5\n", "0"],
        ["123 1\n", "6"],
        ["999 100000\n", "9"],
      ],
      hints: [
        "First sum the digits of string N once and multiply by K.",
        "Keep summing decimal digits recursively while > 9.",
        "Use 64-bit integer for initial sum(N) * K.",
      ],
      editorial: "Digital root preserves congruence mod 9, reducing |N| * K in O(|N|) time.",
      time: "O(|N|)",
      space: "O(1)",
      cpp: String.raw`string n; long long k; cin>>n>>k; long long s=0; for(char c:n)s+=c-'0'; s*=k;
function<long long(long long)> sd=[&](long long x)->long long{if(x<10)return x; long long t=0; while(x){t+=x%10;x/=10;} return sd(t);};
cout<<sd(s);`,
      java: String.raw`String n=token(); long k=num(),s=0; for(int i=0;i<n.length();i++)s+=n.charAt(i)-'0'; s*=k;
while(s>=10){long t=0; while(s>0){t+=s%10;s/=10;} s=t;} System.out.print(s);`,
      py: String.raw`n=next(tokens).decode(); k=I(); s=sum(ord(c)-48 for c in n)*k
def sd(x): return x if x<10 else sd(sum(map(int,str(x))))
print(sd(s))`,
    },
    {
      title: "Grid Word Path Trace",
      treasure: "Backtracking Compass Grid",
      intro: "Search whether target word W exists along an orthogonal non-revisiting cell path inside an R x C letter grid.",
      statement: "Given R, C, word W, and R rows of C uppercase letters, print YES if W can be formed by sequentially stepping N/S/E/W without reusing cells.",
      input: "First line: R, C, word W. Next R lines: C-char string.",
      output: "YES or NO.",
      constraints: "1 <= R, C <= 6; 1 <= |W| <= 16.",
      samples: [
        ["3 4 ABCCED\nABCE\nSFCS\nADEE\n", "YES", "ABCCED traces a simple non-overlapping path."],
        ["3 4 ABCB\nABCE\nSFCS\nADEE\n", "NO", "Cannot reuse cell B twice."],
      ],
      hidden: [
        ["1 1 A\nA\n", "YES"],
        ["1 1 B\nA\n", "NO"],
        ["2 2 ABDC\nAB\nCD\n", "YES"],
      ],
      hints: [
        "Try every cell matching W[0] as DFS root.",
        "Temporarily mark grid[r][c] = '#' while recursing into 4 neighbors for idx + 1, then restore.",
        "Return true immediately if idx == |W|.",
      ],
      editorial: "In-place DFS backtracking over 4 directions verifies exact word path existence cleanly.",
      time: "O(R * C * 3^|W|)",
      space: "O(|W|)",
      cpp: String.raw`int r,c; string w; cin>>r>>c>>w; vector<string>g(r); for(auto&row:g)cin>>row;
int dr[4]={-1,1,0,0},dc[4]={0,0,-1,1};
function<bool(int,int,int)> dfs=[&](int i,int j,int k){if(k==(int)w.size())return true;
if(i<0||i>=r||j<0||j>=c||g[i][j]!=w[k])return false; char ch=g[i][j]; g[i][j]='#';
for(int d=0;d<4;d++)if(dfs(i+dr[d],j+dc[d],k+1)){g[i][j]=ch;return true;} g[i][j]=ch;return false;};
for(int i=0;i<r;i++)for(int j=0;j<c;j++)if(dfs(i,j,0)){cout<<"YES";return 0;} cout<<"NO";`,
      java: String.raw`int r=integer(),c=integer(); String w=token(); char[][] g=new char[r][];
for(int i=0;i<r;i++)g[i]=token().toCharArray(); int[] dr={-1,1,0,0},dc={0,0,-1,1};
class D{boolean f(int i,int j,int k){if(k==w.length())return true; if(i<0||i>=r||j<0||j>=c||g[i][j]!=w.charAt(k))return false;
char ch=g[i][j]; g[i][j]='#'; for(int d=0;d<4;d++)if(f(i+dr[d],j+dc[d],k+1)){g[i][j]=ch;return true;} g[i][j]=ch;return false;}}
D d=new D(); for(int i=0;i<r;i++)for(int j=0;j<c;j++)if(d.f(i,j,0)){System.out.print("YES");return;} System.out.print("NO");`,
      py: String.raw`r=I(); c=I(); w=next(tokens).decode(); g=[list(next(tokens).decode()) for _ in range(r)]
def f(i,j,k):
    if k==len(w): return True
    if i<0 or i>=r or j<0 or j>=c or g[i][j]!=w[k]: return False
    ch=g[i][j]; g[i][j]='#'
    res=f(i-1,j,k+1) or f(i+1,j,k+1) or f(i,j-1,k+1) or f(i,j+1,k+1)
    g[i][j]=ch; return res
print("YES" if any(f(i,j,0) for i in range(r) for j in range(c)) else "NO")`,
    },
    {
      title: "Unique Combination Sum II",
      treasure: "Deduplicating Branch Filter",
      intro: "Count how many DISTINCT multiset combinations of candidates sum to target T when duplicate candidate numbers exist and each index is used at most once.",
      statement: "Given n positive integers (possibly repeated) and target T, count unique combinations summing to T.",
      input: "First line: n and T. Second line: n positive integers.",
      output: "One integer: count of distinct value combinations.",
      constraints: "1 <= n <= 22; 1 <= a[i], T <= 100.",
      samples: [
        ["7 8\n10 1 2 7 6 1 5\n", "4", "Unique sets: [1,1,6], [1,2,5], [1,7], [2,6]."],
        ["5 5\n2 5 2 1 2\n", "2", "[1,2,2] and [5]."],
      ],
      hidden: [
        ["3 10\n1 2 3\n", "0"],
        ["4 2\n1 1 1 1\n", "1"],
        ["1 5\n5\n", "1"],
      ],
      hints: [
        "Sort the candidates ascending.",
        "Inside loop i from start..n-1, skip duplicates at same depth: if (i > start && a[i] == a[i - 1]) continue.",
        "Stop branching once rem < a[i].",
      ],
      editorial: "Sorting + skipping duplicate peers at the same recursion depth enumerates unique combinations without hash sets.",
      time: "O(2^n)",
      space: "O(n)",
      cpp: String.raw`int n,T; cin>>n>>T; vector<int>a(n); for(int&x:a)cin>>x; sort(a.begin(),a.end()); long long ans=0;
function<void(int,int)> dfs=[&](int st,int rem){if(rem==0){ans++;return;}
for(int i=st;i<n&&a[i]<=rem;i++){if(i>st&&a[i]==a[i-1])continue; dfs(i+1,rem-a[i]);}}; dfs(0,T); cout<<ans;`,
      java: String.raw`int n=integer(),T=integer(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=integer(); Arrays.sort(a); long[] ans={0};
class D{void f(int st,int rem){if(rem==0){ans[0]++;return;}
for(int i=st;i<n&&a[i]<=rem;i++){if(i>st&&a[i]==a[i-1])continue; f(i+1,rem-a[i]);}}}
new D().f(0,T); System.out.print(ans[0]);`,
      py: String.raw`n=I(); T=I(); a=sorted(I() for _ in range(n)); ans=0
def f(st,rem):
    global ans
    if rem==0: ans+=1; return
    for i in range(st,n):
        if a[i]>rem: break
        if i>st and a[i]==a[i-1]: continue
        f(i+1,rem-a[i])
f(0,T); print(ans)`,
    },
    {
      title: "Palindrome Partition Count",
      treasure: "Symmetric Cut Counter",
      intro: "Count total ways to partition string s completely into contiguous palindromic substrings.",
      statement: "Given lowercase string s (1 <= |s| <= 16), count how many distinct ways s can be split into palindromic substrings.",
      input: "One lowercase string s.",
      output: "One integer: number of palindrome partitions.",
      constraints: "1 <= |s| <= 16.",
      samples: [
        ["aab\n", "2", "['a','a','b'] and ['aa','b']."],
        ["a\n", "1", "['a']."],
      ],
      hidden: [
        ["aaa\n", "4"],
        ["abc\n", "1"],
        ["abba\n", "3"],
      ],
      hints: [
        "Recurse from start index idx = 0..n.",
        "For every end j >= idx where s[idx..j] is a palindrome, recurse into j + 1.",
        "Base case idx == n adds 1 partition.",
      ],
      editorial: "DFS splitting at every palindromic prefix counts exact valid partitions.",
      time: "O(n * 2^n)",
      space: "O(n)",
      cpp: String.raw`string s; cin>>s; int n=s.size();
auto isP=[&](int l,int r){while(l<r)if(s[l++]!=s[r--])return false;return true;};
function<long long(int)> dfs=[&](int i)->long long{if(i==n)return 1; long long c=0; for(int j=i;j<n;j++)if(isP(i,j))c+=dfs(j+1); return c;};
cout<<dfs(0);`,
      java: String.raw`String s=token(); int n=s.length();
class D{boolean p(int l,int r){while(l<r)if(s.charAt(l++)!=s.charAt(r--))return false;return true;}
long f(int i){if(i==n)return 1; long c=0; for(int j=i;j<n;j++)if(p(i,j))c+=f(j+1); return c;}}
System.out.print(new D().f(0));`,
      py: String.raw`s=next(tokens).decode(); n=len(s)
def f(i):
    if i==n: return 1
    return sum(f(j+1) for j in range(i,n) if s[i:j+1]==s[i:j+1][::-1])
print(f(0))`,
    },
    {
      title: "Kth Lexicographic Permutation",
      treasure: "Factorial Number Decoder",
      intro: "Directly compute the k-th (1-based) lexicographic permutation of {1..n} without generating earlier ones.",
      statement: "Given n (1 <= n <= 9) and 1-based rank k (1 <= k <= n!), print the k-th permutation of 1..n as a concatenated digit string.",
      input: "Two integers n and k.",
      output: "n-digit string representing k-th permutation.",
      constraints: "1 <= n <= 9; 1 <= k <= n!.",
      samples: [
        ["3 3\n", "213", "Permutations of 123: 123, 132, 213 -> 3rd is 213."],
        ["4 9\n", "2314", "9th permutation of 1234 is 2314."],
      ],
      hidden: [
        ["1 1\n", "1"],
        ["3 6\n", "321"],
        ["4 1\n", "1234"],
      ],
      hints: [
        "Convert k to 0-based k - 1.",
        "Each block starting with fixed digit has size (remaining - 1)!.",
        "Pick index = k / fact[rem - 1], remove that digit from remaining sorted digits, and update k %= fact[rem - 1].",
      ],
      editorial: "Factorial base indexing selects each digit directly in O(n^2) time.",
      time: "O(n^2)",
      space: "O(n)",
      cpp: String.raw`int n; long long k; cin>>n>>k; k--; vector<int>nums,f(n+1,1);
for(int i=1;i<=n;i++){nums.push_back(i);f[i]=f[i-1]*i;}
string out; for(int rem=n;rem>=1;rem--){int blk=f[rem-1],idx=k/blk; out.push_back('0'+nums[idx]); nums.erase(nums.begin()+idx); k%=blk;}
cout<<out;`,
      java: String.raw`int n=integer(); long k=num()-1; List<Integer> nums=new ArrayList<>(); long[] f=new long[n+1]; f[0]=1;
for(int i=1;i<=n;i++){nums.add(i);f[i]=f[i-1]*i;} StringBuilder sb=new StringBuilder();
for(int rem=n;rem>=1;rem--){long blk=f[rem-1]; int idx=(int)(k/blk); sb.append(nums.remove(idx)); k%=blk;}
System.out.print(sb);`,
      py: String.raw`n=I(); k=I()-1; nums=list(range(1,n+1)); f=[1]*(n+1)
for i in range(1,n+1): f[i]=f[i-1]*i
out=[]
for rem in range(n,0,-1): blk=f[rem-1]; idx=k//blk; out.append(str(nums.pop(idx))); k%=blk
print(''.join(out))`,
    },
    {
      title: "Maze Simple Paths Counter",
      treasure: "Four-Way Path Enumerator",
      intro: "Count every simple path (never visiting any cell twice) from top-left (0,0) to bottom-right (R-1,C-1) avoiding obstacles '#'.",
      statement: "Given R, C (1 <= R, C <= 4) and an R x C grid of '.' (open) and '#' (blocked), count simple paths from (0,0) to (R-1,C-1) moving N/S/E/W.",
      input: "First line: R and C. Next R lines: grid row strings.",
      output: "One integer: count of simple paths.",
      constraints: "1 <= R, C <= 4.",
      samples: [
        ["2 2\n..\n..\n", "2", "Right-Down and Down-Right."],
        ["3 3\n...\n.#.\n...\n", "2", "Center obstacle leaves top-right vs bottom-left routes."],
      ],
      hidden: [
        ["2 2\n.#\n#.\n", "0"],
        ["1 1\n.\n", "1"],
        ["3 3\n...\n...\n...\n", "12"],
      ],
      hints: [
        "Guard (0,0) and (R-1,C-1) open before recursing.",
        "Mark current cell visited, try 4 orthogonal moves, then unmark on backtrack.",
        "Count 1 when reaching (R-1, C-1).",
      ],
      editorial: "Standard visited-mask backtracking enumerates all simple orthogonal walks cleanly.",
      time: "O(3^(R*C))",
      space: "O(R*C)",
      cpp: String.raw`int r,c; cin>>r>>c; vector<string>g(r); for(auto&row:g)cin>>row;
int dr[4]={-1,1,0,0},dc[4]={0,0,-1,1};
function<long long(int,int)> dfs=[&](int i,int j)->long long{
if(i<0||i>=r||j<0||j>=c||g[i][j]=='#')return 0; if(i==r-1&&j==c-1)return 1;
g[i][j]='#'; long long s=0; for(int d=0;d<4;d++)s+=dfs(i+dr[d],j+dc[d]); g[i][j]='.'; return s;};
cout<<dfs(0,0);`,
      java: String.raw`int r=integer(),c=integer(); char[][] g=new char[r][]; for(int i=0;i<r;i++)g[i]=token().toCharArray();
int[] dr={-1,1,0,0},dc={0,0,-1,1};
class D{long f(int i,int j){if(i<0||i>=r||j<0||j>=c||g[i][j]=='#')return 0; if(i==r-1&&j==c-1)return 1;
g[i][j]='#'; long s=0; for(int d=0;d<4;d++)s+=f(i+dr[d],j+dc[d]); g[i][j]='.'; return s;}}
System.out.print(new D().f(0,0));`,
      py: String.raw`r=I(); c=I(); g=[list(next(tokens).decode()) for _ in range(r)]
def f(i,j):
    if i<0 or i>=r or j<0 or j>=c or g[i][j]=='#': return 0
    if i==r-1 and j==c-1: return 1
    g[i][j]='#'; s=f(i-1,j)+f(i+1,j)+f(i,j-1)+f(i,j+1); g[i][j]='.'; return s
print(f(0,0))`,
    },
    {
      title: "Signed Expression Target Ways",
      treasure: "Polarity Branch Evaluator",
      intro: "Assign '+' or '-' before every integer a[0..n-1] and count total sign assignments hitting target sum T.",
      statement: "Given n integers (1 <= n <= 20) and target T, count assignments of signs (+/-) to all n elements summing to T.",
      input: "First line: n and T. Second line: n integers.",
      output: "One integer: number of valid sign assignments.",
      constraints: "1 <= n <= 20; 0 <= a[i] <= 1000.",
      samples: [
        ["5 3\n1 1 1 1 1\n", "5", "Exactly one minus sign in 5 spots yields 3."],
        ["1 1\n1\n", "1", "Only +1."],
      ],
      hidden: [
        ["1 0\n0\n", "2"],
        ["3 0\n1 2 3\n", "2"],
        ["4 10\n1 2 3 4\n", "1"],
      ],
      hints: [
        "Recurse at index i branching into (sum + a[i]) and (sum - a[i]).",
        "Note a[i] == 0 produces TWO distinct paths (+0 and -0) as required by index sign choices.",
        "Base case i == n returns 1 if sum == T else 0.",
      ],
      editorial: "Binary sign recursion counts all 2^n assignments cleanly for n <= 20.",
      time: "O(2^n)",
      space: "O(n)",
      cpp: String.raw`int n; long long T; cin>>n>>T; vector<long long>a(n); for(auto&x:a)cin>>x;
function<long long(int,long long)> dfs=[&](int i,long long s)->long long{return i==n?(s==T):dfs(i+1,s+a[i])+dfs(i+1,s-a[i]);};
cout<<dfs(0,0);`,
      java: String.raw`int n=integer(); long T=num(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
class D{long f(int i,long s){return i==n?(s==T?1:0):f(i+1,s+a[i])+f(i+1,s-a[i]);}}
System.out.print(new D().f(0,0));`,
      py: String.raw`n=I(); T=I(); a=[I() for _ in range(n)]
def f(i,s): return (1 if s==T else 0) if i==n else f(i+1,s+a[i])+f(i+1,s-a[i])
print(f(0,0))`,
    },
    {
      title: "Phone Pad Letter Combinations",
      treasure: "Keypad Branch Emitter",
      intro: "Emit every possible letter string generated by digits 2..9 on a classic keypad in sorted lexicographic order.",
      statement: "Given a string of digits in '2'..'9' (length 1..5), print all mapped strings sorted lexicographically, one per line (2:abc, 3:def, 4:ghi, 5:jkl, 6:mno, 7:pqrs, 8:tuv, 9:wxyz).",
      input: "One digit string.",
      output: "All mapped strings, one per line.",
      constraints: "1 <= |digits| <= 5; chars in '2'..'9'.",
      samples: [
        ["23\n", "ad\nae\naf\nbd\nbe\nbf\ncd\nce\ncf", "3 * 3 = 9 combinations."],
        ["2\n", "a\nb\nc", "Single digit mappings."],
      ],
      hidden: [
        ["7\n", "p\nq\nr\ns"],
        ["9\n", "w\nx\ny\nz"],
        ["22\n", "aa\nab\nac\nba\nbb\nbc\nca\ncb\ncc"],
      ],
      hints: [
        "Store keypad string array for digits '2'..'9'.",
        "Recurse over index 0..|digits|-1 trying letters in ascending order.",
        "Emit completed word when index == |digits|.",
      ],
      editorial: "DFS over keypad letters in natural alphabetical order generates sorted combinations cleanly.",
      time: "O(4^|d| * |d|)",
      space: "O(|d|)",
      cpp: String.raw`string d,cur; cin>>d; string mp[8]={"abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
function<void(int)> dfs=[&](int i){if(i==(int)d.size()){cout<<cur<<'\n';return;}
for(char c:mp[d[i]-'2']){cur.push_back(c);dfs(i+1);cur.pop_back();}}; dfs(0);`,
      java: String.raw`String d=token(); String[] mp={"abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
StringBuilder cur=new StringBuilder(),out=new StringBuilder();
class D{void f(int i){if(i==d.length()){out.append(cur).append('\n');return;}
for(char c:mp[d.charAt(i)-'2'].toCharArray()){cur.append(c);f(i+1);cur.setLength(cur.length()-1);}}}
new D().f(0); System.out.print(out.toString().trim());`,
      py: String.raw`d=next(tokens).decode(); mp={"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}; out=[]
def f(i,s):
    if i==len(d): out.append(s); return
    for c in mp[d[i]]: f(i+1,s+c)
f(0,""); print('\n'.join(out))`,
    },
    {
      title: "Recursive Gray Code Ring",
      treasure: "Bit-Flip Cycle Prism",
      intro: "Generate an n-bit reflected Gray code sequence starting at 0 where consecutive integers (and wrap-around last->0) differ by strictly 1 bit.",
      statement: "Given n (1 <= n <= 12), output the standard 2^n reflected Gray code integers starting at 0, separated by spaces.",
      input: "One integer n.",
      output: "2^n space-separated integers.",
      constraints: "1 <= n <= 12.",
      samples: [
        ["2\n", "0 1 3 2", "Binary: 00, 01, 11, 10."],
        ["1\n", "0 1", "1-bit Gray code."],
      ],
      hidden: [
        ["3\n", "0 1 3 2 6 7 5 4"],
        ["5\n", "0 1 3 2 6 7 5 4 12 13 15 14 10 11 9 8 24 25 27 26 30 31 29 28 20 21 23 22 18 19 17 16"],
        ["4\n", "0 1 3 2 6 7 5 4 12 13 15 14 10 11 9 8"],
      ],
      hints: [
        "Recursively build Gray(n-1), emit list, then reverse-prepend bit (1 << (n-1)).",
        "Notice closed form for element i is simply i ^ (i >> 1)!",
        "Print 0 .. (1 << n) - 1.",
      ],
      editorial: "Reflected recursive construction (equivalently i ^ (i >> 1)) produces standard Gray code in O(2^n).",
      time: "O(2^n)",
      space: "O(2^n)",
      cpp: String.raw`int n; cin>>n; vector<int>g={0};
for(int b=0;b<n;b++)for(int i=(int)g.size()-1;i>=0;i--)g.push_back(g[i]|(1<<b));
for(int i=0;i<(int)g.size();i++){if(i)cout<<' ';cout<<g[i];}`,
      java: String.raw`int n=integer(); int total=1<<n; StringBuilder sb=new StringBuilder();
for(int i=0;i<total;i++){if(i>0)sb.append(' '); sb.append(i^(i>>1));} System.out.print(sb);`,
      py: String.raw`n=I(); print(' '.join(str(i^(i>>1)) for i in range(1<<n)))`,
    },
    {
      title: "Unique Structural BST Count",
      treasure: "Catalan Memo Spire",
      intro: "Count structurally unique Binary Search Trees holding keys 1..N modulo 1000000007 using recursive memoization over root choices.",
      statement: "Given N (1 <= N <= 1000), compute total structurally distinct BSTs storing keys 1..N modulo 1000000007.",
      input: "One integer N.",
      output: "One integer modulo 1000000007.",
      constraints: "1 <= N <= 1000.",
      samples: [
        ["3\n", "5", "C3 = 5 structurally distinct BSTs."],
        ["1\n", "1", "Single-node tree."],
      ],
      hidden: [
        ["4\n", "14"],
        ["5\n", "42"],
        ["10\n", "16796"],
      ],
      hints: [
        "Choosing root i puts i - 1 keys left and n - i keys right.",
        "Recurse count(n) = sum_{i=1..n} count(i - 1) * count(n - i) mod M.",
        "Memoize f(n) for O(n^2) time.",
      ],
      editorial: "Memoized Catalan recursion sums left × right subtree counts cleanly modulo 10^9+7.",
      time: "O(N^2)",
      space: "O(N)",
      cpp: String.raw`int n; cin>>n; const long long M=1000000007; vector<long long>dp(n+1,-1);
function<long long(int)> f=[&](int k)->long long{if(k<=1)return 1; if(dp[k]!=-1)return dp[k];
long long s=0; for(int i=1;i<=k;i++)s=(s+f(i-1)*f(k-i))%M; return dp[k]=s;}; cout<<f(n);`,
      java: String.raw`int n=integer(); long M=1000000007L; long[] dp=new long[n+1]; dp[0]=1;
for(int k=1;k<=n;k++)for(int i=1;i<=k;i++)dp[k]=(dp[k]+dp[i-1]*dp[k-i])%M;
System.out.print(dp[n]);`,
      py: String.raw`import sys
sys.setrecursionlimit(5000); M=10**9+7; n=I(); dp=[-1]*(n+1)
def f(k):
    if k<=1: return 1
    if dp[k]!=-1: return dp[k]
    dp[k]=sum(f(i-1)*f(k-i) for i in range(1,k+1))%M
    return dp[k]
print(f(n))`,
    },
    {
      title: "Partition Into K Equal Buckets",
      treasure: "Boss Core: Bucket Backtracker",
      intro: "Boss Trial: Determine whether n positive integers can be partitioned into K disjoint non-empty subsets of identical sum.",
      statement: "Given n (1 <= n <= 16), K (1 <= K <= n), and n positive integers, print YES if partitionable into K equal-sum subsets and NO otherwise.",
      input: "First line: n and K. Second line: n positive integers.",
      output: "YES or NO.",
      constraints: "1 <= K <= n <= 16; 1 <= a[i] <= 10^6.",
      samples: [
        ["7 4\n4 3 2 3 5 2 1\n", "YES", "(5), (1,4), (2,3), (2,3) each sum to 5."],
        ["4 3\n1 2 3 4\n", "NO", "Total 10 is not divisible by 3."],
      ],
      hidden: [
        ["4 2\n1 5 11 5\n", "YES"],
        ["5 3\n2 2 2 3 3\n", "NO"],
        ["6 3\n3 3 3 3 3 3\n", "YES"],
      ],
      hints: [
        "If sum % K != 0 or max(a) > sum / K, return NO immediately.",
        "Sort elements DESCENDING so large numbers fail early.",
        "Fill K buckets via backtracking; skip duplicate empty buckets or equal bucket sums to prune search heavily!",
      ],
      editorial: "Descending order + symmetry pruning across identical bucket sums solves K-subset partition swiftly.",
      time: "O(K^n) worst-case with heavy pruning",
      space: "O(n + K)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<long long>a(n); long long sum=0;
for(auto&x:a){cin>>x;sum+=x;} sort(a.rbegin(),a.rend());
if(sum%k!=0||a[0]>sum/k){cout<<"NO";return 0;} long long target=sum/k; vector<long long>b(k,0);
function<bool(int)> dfs=[&](int idx){if(idx==n)return true;
for(int i=0;i<k;i++){if(b[i]+a[idx]>target)continue; if(i>0&&b[i]==b[i-1])continue;
b[i]+=a[idx]; if(dfs(idx+1))return true; b[i]-=a[idx]; if(b[i]==0)break;} return false;};
cout<<(dfs(0)?"YES":"NO");`,
      java: String.raw`int n=integer(),k=integer(); long[] a=new long[n]; long sum=0;
for(int i=0;i<n;i++){a[i]=num();sum+=a[i];} Arrays.sort(a);
for(int l=0,r=n-1;l<r;l++,r--){long t=a[l];a[l]=a[r];a[r]=t;}
if(sum%k!=0||a[0]>sum/k){System.out.print("NO");return;} long target=sum/k; long[] b=new long[k];
class D{boolean f(int idx){if(idx==n)return true;
for(int i=0;i<k;i++){if(b[i]+a[idx]>target)continue; if(i>0&&b[i]==b[i-1])continue;
b[i]+=a[idx]; if(f(idx+1))return true; b[i]-=a[idx]; if(b[i]==0)break;} return false;}}
System.out.print(new D().f(0)?"YES":"NO");`,
      py: String.raw`n=I(); k=I(); a=sorted((I() for _ in range(n)), reverse=True); tot=sum(a)
if tot%k!=0 or a[0]>tot//k: print("NO")
else:
    target=tot//k; b=[0]*k
    def f(idx):
        if idx==n: return True
        for i in range(k):
            if b[i]+a[idx]>target: continue
            if i>0 and b[i]==b[i-1]: continue
            b[i]+=a[idx]
            if f(idx+1): return True
            b[i]-=a[idx]
            if b[i]==0: break
        return False
    print("YES" if f(0) else "NO")`,
    },
  ],
  9
);

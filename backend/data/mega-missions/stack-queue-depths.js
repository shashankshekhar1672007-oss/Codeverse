const { build } = require("./build");

module.exports = build(
  "stack-queue-depths",
  [
    {
      title: "Reverse Polish Signal Eval",
      treasure: "Postfix Operator Core",
      intro: "Evaluate an expression written in Reverse Polish Notation (space-separated integers and +, -, *, / truncating toward zero).",
      statement: "Given n postfix tokens (operands are signed integers; operators are +, -, *, / with integer division truncating toward zero), evaluate the expression.",
      input: "First line: n. Second line: n space-separated tokens.",
      output: "One integer: evaluated result.",
      constraints: "1 <= n <= 50000; intermediate values fit in 64-bit signed integer.",
      samples: [
        ["5\n2 1 + 3 *\n", "9", "(2 + 1) * 3 = 9."],
        ["5\n4 13 5 / +\n", "6", "4 + int(13 / 5) = 6."],
      ],
      hidden: [
        ["1\n-7\n", "-7"],
        ["5\n10 6 - -2 /\n", "-2"],
        ["9\n5 1 2 + 4 * + 3 -\n", "14"],
      ],
      hints: [
        "Push numbers onto an operand stack.",
        "On operator, pop right operand b then left operand a, compute a op b, and push back.",
        "In Python, use int(a / b) rather than a // b so negative division truncates toward zero.",
      ],
      editorial: "Standard operand stack evaluates Reverse Polish tokens in O(n) time.",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>st;
while(n--){string t;cin>>t; if(t=="+"||t=="-"||t=="*"||t=="/"){
long long b=st.back();st.pop_back();long long a=st.back();st.pop_back();
st.push_back(t=="+"?a+b:t=="-"?a-b:t=="*"?a*b:a/b);}else st.push_back(stoll(t));}
cout<<st.back();`,
      java: String.raw`int n=integer(); Deque<Long> st=new ArrayDeque<>();
while(n-->0){String t=token(); if(t.equals("+")||t.equals("-")||t.equals("*")||t.equals("/")){
long b=st.pop(),a=st.pop(); st.push(t.equals("+")?a+b:t.equals("-")?a-b:t.equals("*")?a*b:a/b);}else st.push(Long.parseLong(t));}
System.out.print(st.pop());`,
      py: String.raw`n=I(); st=[]
for _ in range(n):
    t=next(tokens).decode()
    if t in ("+","-","*","/"):
        b=st.pop(); a=st.pop()
        st.append(a+b if t=="+" else a-b if t=="-" else a*b if t=="*" else int(a/b))
    else: st.append(int(t))
print(st[-1])`,
    },
    {
      title: "Circular Next Greater Peak",
      treasure: "Ring Monotonic Sensor",
      intro: "Search clockwise around a circular chute ring to locate each reading's first strictly larger value.",
      statement: "Given circular array a[0..n-1], for each index i find the first strictly greater value moving rightwards modulo n, or -1 if none exists.",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers.",
      constraints: "1 <= n <= 50000; -10^9 <= a[i] <= 10^9.",
      samples: [
        ["3\n1 2 1\n", "2 -1 2", "Last 1 wraps around to find 2."],
        ["4\n5 4 3 2\n", "-1 5 5 5", "All elements <= 5 wrap to 5 except 5 itself."],
      ],
      hidden: [
        ["1\n7\n", "-1"],
        ["5\n1 2 3 4 3\n", "2 3 4 -1 4"],
        ["4\n2 2 2 2\n", "-1 -1 -1 -1"],
      ],
      hints: [
        "Walk indices from 2*n - 1 down to 0 modulo n using a monotonic stack.",
        "Pop elements <= a[idx] before peeking stack top.",
        "Write ans[idx] during both passes (or second pass).",
      ],
      editorial: "Walking two passes modulo n resolves circular next-greater elements in O(n).",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n),ans(n,-1); for(auto&x:a)cin>>x; vector<long long>st;
for(int i=2*n-1;i>=0;i--){int j=i%n;while(!st.empty()&&st.back()<=a[j])st.pop_back();if(i<n&&!st.empty())ans[j]=st.back();st.push_back(a[j]);}
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<ans[i];}`,
      java: String.raw`int n=integer(); long[] a=new long[n],ans=new long[n]; Arrays.fill(ans,-1);
for(int i=0;i<n;i++)a[i]=num(); Deque<Long> st=new ArrayDeque<>();
for(int i=2*n-1;i>=0;i--){int j=i%n; while(!st.isEmpty()&&st.peek()<=a[j])st.pop(); if(i<n&&!st.isEmpty())ans[j]=st.peek(); st.push(a[j]);}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(ans[i]);} System.out.print(sb);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; ans=[-1]*n; st=[]
for i in range(2*n-1,-1,-1):
    j=i%n
    while st and st[-1]<=a[j]: st.pop()
    if i<n and st: ans[j]=st[-1]
    st.append(a[j])
print(' '.join(map(str,ans)))`,
    },
    {
      title: "Validate Chute Stack Order",
      treasure: "Push-Pop Permutation Seal",
      intro: "Given push sequence pushed and popped sequence popped (permutations of n distinct items), test if a stack can produce popped.",
      statement: "Given n, pushed[0..n-1], and popped[0..n-1], print YES if valid stack simulation exists and NO otherwise.",
      input: "First line: n. Second line: n pushed integers. Third line: n popped integers.",
      output: "YES or NO.",
      constraints: "1 <= n <= 50000; distinct integers.",
      samples: [
        ["5\n1 2 3 4 5\n4 5 3 2 1\n", "YES", "Push 1..4, pop 4, push 5, pop 5,3,2,1."],
        ["5\n1 2 3 4 5\n4 3 5 1 2\n", "NO", "1 cannot be popped before 2."],
      ],
      hidden: [
        ["1\n9\n9\n", "YES"],
        ["4\n10 20 30 40\n10 20 30 40\n", "YES"],
        ["3\n1 2 3\n3 1 2\n", "NO"],
      ],
      hints: [
        "Simulate greedily: push pushed[i], then pop while stack top == popped[j].",
        "Advance j after each pop.",
        "If stack empties (j == n), sequence is valid.",
      ],
      editorial: "Greedy simulation checks stack realizability in O(n) time.",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<int>pu(n),po(n),st; for(int&x:pu)cin>>x; for(int&x:po)cin>>x;
int j=0; for(int x:pu){st.push_back(x);while(!st.empty()&&j<n&&st.back()==po[j]){st.pop_back();j++;}}
cout<<(j==n?"YES":"NO");`,
      java: String.raw`int n=integer(); int[] pu=new int[n],po=new int[n]; for(int i=0;i<n;i++)pu[i]=integer(); for(int i=0;i<n;i++)po[i]=integer();
Deque<Integer> st=new ArrayDeque<>(); int j=0;
for(int x:pu){st.push(x); while(!st.isEmpty()&&j<n&&st.peek()==po[j]){st.pop();j++;}}
System.out.print(j==n?"YES":"NO");`,
      py: String.raw`n=I(); pu=[I() for _ in range(n)]; po=[I() for _ in range(n)]; st=[]; j=0
for x in pu:
    st.append(x)
    while st and j<n and st[-1]==po[j]: st.pop(); j+=1
print("YES" if j==n else "NO")`,
    },
    {
      title: "Thermal Spike Wait Days",
      treasure: "Decreasing Temperature Stack",
      intro: "For each day i, calculate how many days until a strictly warmer thermal reading arrives (or 0 if never).",
      statement: "Given n temperatures, output n integers wait[0..n-1] where wait[i] = j - i for smallest j > i with T[j] > T[i], or 0.",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["8\n73 74 75 71 69 72 76 73\n", "1 1 4 2 1 1 0 0", "Days until warmer temperature."],
        ["3\n30 40 50\n", "1 1 0", "Increasing daily temperatures."],
      ],
      hidden: [
        ["3\n60 50 40\n", "0 0 0"],
        ["1\n42\n", "0"],
        ["5\n30 30 30 31 20\n", "3 2 1 0 0"],
      ],
      hints: [
        "Store unresolved day indices in a monotonic decreasing temperature stack.",
        "When current T[i] > T[st.top()], pop prev and set wait[prev] = i - prev.",
        "Push i after popping.",
      ],
      editorial: "Each index enters and exits the stack at most once, solving all n queries in O(n).",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<int>t(n),w(n,0),st; for(int&x:t)cin>>x;
for(int i=0;i<n;i++){while(!st.empty()&&t[i]>t[st.back()]){w[st.back()]=i-st.back();st.pop_back();}st.push_back(i);}
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<w[i];}`,
      java: String.raw`int n=integer(); int[] t=new int[n],w=new int[n]; for(int i=0;i<n;i++)t[i]=integer();
Deque<Integer> st=new ArrayDeque<>();
for(int i=0;i<n;i++){while(!st.isEmpty()&&t[i]>t[st.peek()]){int p=st.pop(); w[p]=i-p;} st.push(i);}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(w[i]);} System.out.print(sb);`,
      py: String.raw`n=I(); t=[I() for _ in range(n)]; w=[0]*n; st=[]
for i,v in enumerate(t):
    while st and v>t[st[-1]]: p=st.pop(); w[p]=i-p
    st.append(i)
print(' '.join(map(str,w)))`,
    },
    {
      title: "Sliding Deque Peak Filter",
      treasure: "Monotonic Deque Filter",
      intro: "Track the maximum signal reading in every contiguous window of width k sliding across n readings.",
      statement: "Given n integers and k (1 <= k <= n), print n - k + 1 integers giving the maximum in each length-k window.",
      input: "First line: n and k. Second line: n integers.",
      output: "n - k + 1 space-separated window maxima.",
      constraints: "1 <= k <= n <= 50000.",
      samples: [
        ["8 3\n1 3 -1 -3 5 3 6 7\n", "3 3 5 5 6 7", "Max of each width-3 window."],
        ["3 1\n9 2 5\n", "9 2 5", "Width-1 windows equal input."],
      ],
      hidden: [
        ["4 4\n4 2 8 1\n", "8"],
        ["5 2\n5 4 3 2 1\n", "5 4 3 2"],
        ["5 3\n-2 -5 -1 -3 -4\n", "-1 -1 -1"],
      ],
      hints: [
        "Maintain candidate indices in a decreasing deque.",
        "Pop front indices <= i - k; pop back indices whose values <= a[i].",
        "Front of deque holds the window max once i >= k - 1.",
      ],
      editorial: "A monotonic double-ended queue computes all sliding maxima in O(n) worst-case time.",
      time: "O(n)",
      space: "O(k)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<long long>a(n); for(auto&x:a)cin>>x; deque<int>dq; bool f=false;
for(int i=0;i<n;i++){while(!dq.empty()&&dq.front()<=i-k)dq.pop_front();
while(!dq.empty()&&a[dq.back()]<=a[i])dq.pop_back(); dq.push_back(i);
if(i>=k-1){if(f)cout<<' ';cout<<a[dq.front()];f=true;}}`,
      java: String.raw`int n=integer(),k=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
Deque<Integer> dq=new ArrayDeque<>(); StringBuilder sb=new StringBuilder();
for(int i=0;i<n;i++){while(!dq.isEmpty()&&dq.peekFirst()<=i-k)dq.pollFirst();
while(!dq.isEmpty()&&a[dq.peekLast()]<=a[i])dq.pollLast(); dq.addLast(i);
if(i>=k-1){if(sb.length()>0)sb.append(' '); sb.append(a[dq.peekFirst()]);}}
System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); k=I(); a=[I() for _ in range(n)]; dq=deque(); out=[]
for i,v in enumerate(a):
    while dq and dq[0]<=i-k: dq.popleft()
    while dq and a[dq[-1]]<=v: dq.pop()
    dq.append(i)
    if i>=k-1: out.append(str(a[dq[0]]))
print(' '.join(out))`,
    },
    {
      title: "Asteroid Momentum Collisions",
      treasure: "Collision Vector Stack",
      intro: "Positive asteroids fly right and negative asteroids fly left. Equal-mass opposite collisions destroy both; unequal ones destroy the smaller.",
      statement: "Given n nonzero signed asteroid masses, simulate collisions and print surviving masses left to right (or EMPTY if all annihilate).",
      input: "First line: n. Second line: n nonzero integers.",
      output: "Surviving integers separated by spaces, or EMPTY.",
      constraints: "1 <= n <= 50000; a[i] != 0.",
      samples: [
        ["3\n5 10 -5\n", "5 10", "-5 explodes against 10."],
        ["2\n8 -8\n", "EMPTY", "Equal masses destroy each other."],
      ],
      hidden: [
        ["3\n10 2 -5\n", "10"],
        ["4\n-2 -1 1 2\n", "-2 -1 1 2"],
        ["4\n3 4 5 -6\n", "-6"],
      ],
      hints: [
        "Collisions only occur when stack top > 0 and incoming x < 0.",
        "Pop right-movers smaller than |x|; if equal both explode; if stack top is larger, x explodes.",
        "Otherwise push survivor.",
      ],
      editorial: "A collision stack resolves cascading directional impacts in O(n).",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>st;
for(int i=0;i<n;i++){long long x;cin>>x; bool alive=true;
while(alive&&x<0&&!st.empty()&&st.back()>0){if(st.back()<-x){st.pop_back();}else if(st.back()==-x){st.pop_back();alive=false;}else alive=false;}
if(alive)st.push_back(x);}
if(st.empty())cout<<"EMPTY"; else for(int i=0;i<(int)st.size();i++){if(i)cout<<' ';cout<<st[i];}`,
      java: String.raw`int n=integer(); Deque<Long> st=new ArrayDeque<>();
for(int i=0;i<n;i++){long x=num(); boolean alive=true;
while(alive&&x<0&&!st.isEmpty()&&st.peekLast()>0){long top=st.peekLast(); if(top<-x)st.pollLast(); else{if(top==-x)st.pollLast(); alive=false;}}
if(alive)st.addLast(x);}
if(st.isEmpty()){System.out.print("EMPTY");return;} StringBuilder sb=new StringBuilder();
for(long v:st){if(sb.length()>0)sb.append(' ');sb.append(v);} System.out.print(sb);`,
      py: String.raw`n=I(); st=[]
for _ in range(n):
    x=I(); alive=True
    while alive and x<0 and st and st[-1]>0:
        if st[-1]<-x: st.pop()
        else:
            if st[-1]==-x: st.pop()
            alive=False
    if alive: st.append(x)
print(' '.join(map(str,st)) if st else "EMPTY")`,
    },
    {
      title: "Canonical Orbit Path Simplifier",
      treasure: "Directory Token Stack",
      intro: "Collapse redundant slashes, '.' markers, and '..' parent hops into a clean canonical Unix path.",
      statement: "Given a Unix-style path starting with '/', simplify it (ignoring '.' and multiple slashes, popping directory on '..' without leaving root) and print canonical path.",
      input: "One non-empty string path (no spaces).",
      output: "Canonical path string.",
      constraints: "1 <= |path| <= 50000.",
      samples: [
        ["/home//foo/\n", "/home/foo", "Collapsed double slash and trailing slash."],
        ["/a/./b/../../c/\n", "/c", ".. returns up toward root cleanly."],
      ],
      hidden: [
        ["/../\n", "/"],
        ["/a/b/c/../..\n", "/a"],
        ["///\n", "/"],
      ],
      hints: [
        "Split by '/'.",
        "Skip empty tokens and '.', pop stack on '..', push valid names.",
        "Join with leading '/' (returning '/' if stack is empty).",
      ],
      editorial: "Splitting on '/' and reducing tokens on a folder stack normalizes paths in O(|path|).",
      time: "O(|path|)",
      space: "O(|path|)",
      cpp: String.raw`string s,tok; cin>>s; vector<string>st; stringstream ss(s);
while(getline(ss,tok,'/')){if(tok.empty()||tok==".")continue; if(tok==".."){if(!st.empty())st.pop_back();}else st.push_back(tok);}
if(st.empty()){cout<<'/';return 0;} for(auto&x:st)cout<<'/'<<x;`,
      java: String.raw`String s=token(); Deque<String> st=new ArrayDeque<>();
for(String tok:s.split("/")){if(tok.isEmpty()||tok.equals("."))continue; if(tok.equals("..")){if(!st.isEmpty())st.removeLast();}else st.addLast(tok);}
if(st.isEmpty()){System.out.print("/");return;} StringBuilder sb=new StringBuilder(); for(String x:st)sb.append('/').append(x); System.out.print(sb);`,
      py: String.raw`s=next(tokens).decode(); st=[]
for tok in s.split('/'):
    if not tok or tok=='.': continue
    if tok=='..':
        if st: st.pop()
    else: st.append(tok)
print('/'+'/'.join(st))`,
    },
    {
      title: "Minimum Envelope Stack Log",
      treasure: "Parallel Minimum Stack",
      intro: "Execute PUSH x, POP, and MIN queries on a stack in O(1) time per query.",
      statement: "Process Q operations ('PUSH x', 'POP', or 'MIN' guaranteed valid when stack non-empty). Print one line per MIN query returning the current minimum stack element.",
      input: "First line: Q. Next Q lines: PUSH x, POP, or MIN.",
      output: "One integer per MIN command.",
      constraints: "1 <= Q <= 50000; -10^9 <= x <= 10^9.",
      samples: [
        ["6\nPUSH -2\nPUSH 0\nPUSH -3\nMIN\nPOP\nMIN\n", "-3\n-2", "After popping -3, minimum reverts to -2."],
        ["4\nPUSH 5\nMIN\nPUSH 2\nMIN\n", "5\n2", "Running minimum updates down to 2."],
      ],
      hidden: [
        ["4\nPUSH 3\nPUSH 3\nPOP\nMIN\n", "3"],
        ["3\nPUSH 10\nMIN\nPOP\n", "10"],
        ["6\nPUSH 4\nPUSH 1\nPUSH 5\nMIN\nPOP\nMIN\n", "1\n1"],
      ],
      hints: [
        "Store pairs (value, currentMinSoFar) on the stack.",
        "On PUSH x, push (x, empty ? x : min(x, top.min)).",
        "On MIN, read top.min in O(1).",
      ],
      editorial: "Storing cumulative prefix minimum inside every frame supports PUSH, POP, and MIN in constant O(1) time.",
      time: "O(Q)",
      space: "O(Q)",
      cpp: String.raw`int q; cin>>q; vector<long long>st;
while(q--){string op;cin>>op;if(op=="PUSH"){long long x;cin>>x;st.push_back(st.empty()?x:min(x,st.back()));}
else if(op=="POP")st.pop_back(); else cout<<st.back()<<'\n';}`,
      java: String.raw`int q=integer(); Deque<Long> st=new ArrayDeque<>(); StringBuilder sb=new StringBuilder();
while(q-->0){String op=token(); if(op.equals("PUSH")){long x=num(); st.push(st.isEmpty()?x:Math.min(x,st.peek()));}
else if(op.equals("POP"))st.pop(); else sb.append(st.peek()).append('\n');}
System.out.print(sb.toString().trim());`,
      py: String.raw`q=I(); st=[]; out=[]
for _ in range(q):
    op=next(tokens).decode()
    if op=="PUSH": x=I(); st.append(x if not st else min(x,st[-1]))
    elif op=="POP": st.pop()
    else: out.append(str(st[-1]))
print('\n'.join(out))`,
    },
    {
      title: "Fixed Ring Buffer Dispatch",
      treasure: "Modular Ring Queue",
      intro: "Simulate a fixed-capacity K circular queue supporting ENQ x (1 if ok, 0 if full), DEQ (removed value or -1 if empty), and FRONT (-1 if empty).",
      statement: "Given capacity K and Q operations ('ENQ x', 'DEQ', 'FRONT'), print each operation's output line cleanly.",
      input: "First line: K and Q. Next Q lines: commands.",
      output: "One output line per command.",
      constraints: "1 <= K <= 5000; 1 <= Q <= 20000.",
      samples: [
        ["2 6\nENQ 5\nENQ 8\nENQ 9\nFRONT\nDEQ\nDEQ\n", "1\n1\n0\n5\n5\n8", "Third ENQ fails with 0 since capacity is 2."],
        ["1 3\nDEQ\nENQ 4\nFRONT\n", "-1\n1\n4", "Empty dequeue yields -1."],
      ],
      hidden: [
        ["2 5\nENQ 1\nDEQ\nENQ 2\nENQ 3\nFRONT\n", "1\n1\n1\n1\n2"],
        ["1 2\nFRONT\nENQ 7\n", "-1\n1"],
        ["3 4\nENQ 10\nENQ 20\nDEQ\nFRONT\n", "1\n1\n10\n20"],
      ],
      hints: [
        "Maintain head index, size count, and fixed-size array of length K.",
        "Enqueue writes to (head + size) % K when size < K.",
        "Dequeue reads arr[head] and sets head = (head + 1) % K.",
      ],
      editorial: "Modulo indexing over a preallocated array executes circular queue commands in O(1) each.",
      time: "O(Q)",
      space: "O(K)",
      cpp: String.raw`int k,q; cin>>k>>q; vector<int>buf(k); int head=0,sz=0;
while(q--){string op;cin>>op;if(op=="ENQ"){int x;cin>>x;if(sz==k)cout<<0<<'\n';else{buf[(head+sz)%k]=x;sz++;cout<<1<<'\n';}}
else if(op=="DEQ"){if(sz==0)cout<<-1<<'\n';else{cout<<buf[head]<<'\n';head=(head+1)%k;sz--;}}
else cout<<(sz==0?-1:buf[head])<<'\n';}`,
      java: String.raw`int k=integer(),q=integer(); int[] buf=new int[k]; int head=0,sz=0; StringBuilder sb=new StringBuilder();
while(q-->0){String op=token(); if(op.equals("ENQ")){int x=integer(); if(sz==k)sb.append("0\n"); else{buf[(head+sz)%k]=x;sz++;sb.append("1\n");}}
else if(op.equals("DEQ")){if(sz==0)sb.append("-1\n"); else{sb.append(buf[head]).append('\n'); head=(head+1)%k; sz--;}}
else sb.append(sz==0?-1:buf[head]).append('\n');}
System.out.print(sb.toString().trim());`,
      py: String.raw`k=I(); q=I(); buf=[0]*k; head=sz=0; out=[]
for _ in range(q):
    op=next(tokens).decode()
    if op=="ENQ":
        x=I()
        if sz==k: out.append("0")
        else: buf[(head+sz)%k]=x; sz+=1; out.append("1")
    elif op=="DEQ":
        if sz==0: out.append("-1")
        else: out.append(str(buf[head])); head=(head+1)%k; sz-=1
    else: out.append("-1" if sz==0 else str(buf[head]))
print('\n'.join(out))`,
    },
    {
      title: "First Negative in Window K",
      treasure: "Negative Signal Queue",
      intro: "Track the first negative reading inside every sliding window of size k (or 0 if all readings are non-negative).",
      statement: "Given n integers and k (1 <= k <= n), print n - k + 1 integers: the leftmost negative number in each size-k window, or 0 if none.",
      input: "First line: n and k. Second line: n integers.",
      output: "n - k + 1 space-separated integers.",
      constraints: "1 <= k <= n <= 50000.",
      samples: [
        ["5 2\n-8 2 3 -6 10\n", "-8 0 -6 -6", "Window [2,3] has no negative value so emits 0."],
        ["4 3\n1 2 3 4\n", "0 0", "All elements non-negative."],
      ],
      hidden: [
        ["4 1\n-5 3 -2 0\n", "-5 0 -2 0"],
        ["5 5\n1 2 3 4 -1\n", "-1"],
        ["5 2\n-1 -2 -3 -4 -5\n", "-1 -2 -3 -4"],
      ],
      hints: [
        "Enqueue indices where a[i] < 0 into a FIFO queue.",
        "Discard front index while q.front() <= i - k.",
        "Front of queue gives the earliest negative value in [i-k+1..i].",
      ],
      editorial: "Storing only negative element indices in a FIFO queue resolves all windows in O(n).",
      time: "O(n)",
      space: "O(k)",
      cpp: String.raw`int n,k; cin>>n>>k; vector<long long>a(n); for(auto&x:a)cin>>x; deque<int>dq; bool f=false;
for(int i=0;i<n;i++){if(a[i]<0)dq.push_back(i); while(!dq.empty()&&dq.front()<=i-k)dq.pop_front();
if(i>=k-1){if(f)cout<<' ';cout<<(dq.empty()?0:a[dq.front()]);f=true;}}`,
      java: String.raw`int n=integer(),k=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
Deque<Integer> dq=new ArrayDeque<>(); StringBuilder sb=new StringBuilder();
for(int i=0;i<n;i++){if(a[i]<0)dq.addLast(i); while(!dq.isEmpty()&&dq.peekFirst()<=i-k)dq.pollFirst();
if(i>=k-1){if(sb.length()>0)sb.append(' '); sb.append(dq.isEmpty()?0:a[dq.peekFirst()]);}}
System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); k=I(); a=[I() for _ in range(n)]; dq=deque(); out=[]
for i,v in enumerate(a):
    if v<0: dq.append(i)
    while dq and dq[0]<=i-k: dq.popleft()
    if i>=k-1: out.append(str(a[dq[0]] if dq else 0))
print(' '.join(out))`,
    },
    {
      title: "Orbital Flux Span Count",
      treasure: "Monotonic Span Stack",
      intro: "Compute for each day the length of consecutive preceding days (including today) whose flux values stayed <= today's reading.",
      statement: "Given n integers p[0..n-1], print span[0..n-1] where span[i] is maximum consecutive count ending at i with p[j] <= p[i].",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["7\n100 80 60 70 60 75 85\n", "1 1 1 2 1 4 6", "On day 6 (85), preceding 5 days <= 85 yield span 6."],
        ["3\n10 20 30\n", "1 2 3", "Strictly rising spans accumulate."],
      ],
      hidden: [
        ["3\n30 20 10\n", "1 1 1"],
        ["1\n5\n", "1"],
        ["4\n10 10 10 10\n", "1 2 3 4"],
      ],
      hints: [
        "Keep indices on a monotonic strictly decreasing value stack.",
        "Pop while p[st.top()] <= p[i].",
        "Span equals st.empty() ? i + 1 : i - st.top().",
      ],
      editorial: "Popping dominated predecessors calculates every day's span in O(n) amortized time.",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n); for(auto&x:a)cin>>x; vector<int>st;
for(int i=0;i<n;i++){while(!st.empty()&&a[st.back()]<=a[i])st.pop_back();
if(i)cout<<' '; cout<<(st.empty()?i+1:i-st.back()); st.push_back(i);}`,
      java: String.raw`int n=integer(); long[] a=new long[n]; for(int i=0;i<n;i++)a[i]=num();
Deque<Integer> st=new ArrayDeque<>(); StringBuilder sb=new StringBuilder();
for(int i=0;i<n;i++){while(!st.isEmpty()&&a[st.peek()]<=a[i])st.pop();
if(i>0)sb.append(' '); sb.append(st.isEmpty()?i+1:i-st.peek()); st.push(i);} System.out.print(sb);`,
      py: String.raw`n=I(); a=[I() for _ in range(n)]; st=[]; out=[]
for i,v in enumerate(a):
    while st and a[st[-1]]<=v: st.pop()
    out.append(str(i+1 if not st else i-st[-1])); st.append(i)
print(' '.join(out))`,
    },
    {
      title: "Largest Histogram Bar Area",
      treasure: "Bounding Stack Frame",
      intro: "Measure the largest rectangular panel area that fits underneath n adjacent vertical bars of width 1.",
      statement: "Given n nonnegative bar heights h[0..n-1], output the maximum area of an axis-aligned rectangle inside the histogram.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: largest rectangular area.",
      constraints: "1 <= n <= 50000; 0 <= h[i] <= 10^9.",
      samples: [
        ["6\n2 1 5 6 2 3\n", "10", "Heights 5 and 6 form a 2x5 = 10 rectangle."],
        ["2\n2 4\n", "4", "Single bar height 4 beats 2x2 = 4."],
      ],
      hidden: [
        ["1\n7\n", "7"],
        ["4\n0 0 0 0\n", "0"],
        ["5\n3 3 3 3 3\n", "15"],
      ],
      hints: [
        "Maintain an increasing-height index stack and append a sentinel height 0 at index n.",
        "When h[i] < h[st.top()], popped height H reaches left to previous stack top + 1 and right to i - 1.",
        "Width is st.empty() ? i : i - st.top() - 1; multiply using 64-bit integers.",
      ],
      editorial: "A monotonic increasing stack finds exact left/right smaller boundaries for every bar in one O(n) pass.",
      time: "O(n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>h(n+1,0); for(int i=0;i<n;i++)cin>>h[i];
vector<int>st; long long best=0;
for(int i=0;i<=n;i++){while(!st.empty()&&h[st.back()]>h[i]){long long ht=h[st.back()];st.pop_back();long long w=st.empty()?i:i-st.back()-1;best=max(best,ht*w);}st.push_back(i);}
cout<<best;`,
      java: String.raw`int n=integer(); long[] h=new long[n+1]; for(int i=0;i<n;i++)h[i]=num();
Deque<Integer> st=new ArrayDeque<>(); long best=0;
for(int i=0;i<=n;i++){while(!st.isEmpty()&&h[st.peek()]>h[i]){long ht=h[st.pop()]; long w=st.isEmpty()?i:i-st.peek()-1; best=Math.max(best,ht*w);}st.push(i);}
System.out.print(best);`,
      py: String.raw`n=I(); h=[I() for _ in range(n)]+[0]; st=[]; best=0
for i,v in enumerate(h):
    while st and h[st[-1]]>v:
        ht=h[st.pop()]; w=i if not st else i-st[-1]-1; best=max(best,ht*w)
    st.append(i)
print(best)`,
    },
    {
      title: "Nested Bracket Resonance Score",
      treasure: "Depth Doubling Evaluator",
      intro: "Score balanced bracket expressions: '()' scores 1, 'AB' scores A + B, and '(A)' doubles the nested score to 2 * A.",
      statement: "Given a balanced string s of '(' and ')', output its total score modulo 1000000007.",
      input: "One balanced parenthesis string s.",
      output: "One integer: total score modulo 1000000007.",
      constraints: "2 <= |s| <= 50000; valid balanced brackets.",
      samples: [
        ["(())\n", "2", "Outer layer doubles inner () score 1 -> 2."],
        ["(()(()))\n", "6", "(1 + 2*1)*2 = 6."],
      ],
      hidden: [
        ["()\n", "1"],
        ["()()\n", "2"],
        ["((()))\n", "4"],
      ],
      hints: [
        "Keep a stack of accumulated level scores initialized with 0 at outer level.",
        "On '(', push 0 for the new level.",
        "On ')', pop v and add max(2 * v, 1) (mod M) onto new stack top.",
      ],
      editorial: "Accumulating per-depth values on a stack evaluates nested score in O(|s|) time.",
      time: "O(|s|)",
      space: "O(|s|)",
      cpp: String.raw`string s; cin>>s; const long long M=1000000007; vector<long long>st(1,0);
for(char c:s){if(c=='(')st.push_back(0); else{long long v=st.back();st.pop_back();st.back()=(st.back()+max(2*v%M,1LL))%M;}}
cout<<st[0];`,
      java: String.raw`String s=token(); long M=1000000007L; Deque<Long> st=new ArrayDeque<>(); st.push(0L);
for(int i=0;i<s.length();i++){if(s.charAt(i)=='(')st.push(0L); else{long v=st.pop(); long add=(v==0)?1:(2*v%M); st.push((st.pop()+add)%M);}}
System.out.print(st.pop());`,
      py: String.raw`M=10**9+7; s=next(tokens).decode(); st=[0]
for c in s:
    if c=='(': st.append(0)
    else: v=st.pop(); st[-1]=(st[-1]+(1 if v==0 else 2*v))%M
print(st[0])`,
    },
    {
      title: "Orbital Convoy Fleets",
      treasure: "Arrival Stack Cluster",
      intro: "Fast ships catch slower ships ahead on a single-lane warp corridor and merge into fleets moving at the front ship's speed.",
      statement: "Given target distance T and n ships with initial position pos[i] < T and speed spd[i] > 0 (all positions distinct), count how many distinct convoy fleets arrive at T.",
      input: "First line: n and T. Next n lines: pos[i] and spd[i].",
      output: "One integer: number of convoy fleets.",
      constraints: "1 <= n <= 50000; 0 <= pos[i] < T <= 10^9; 1 <= spd[i] <= 10^6.",
      samples: [
        ["5 12\n10 2\n8 4\n0 1\n5 1\n3 3\n", "3", "Ships merge into 3 fleets arriving at T=12."],
        ["1 10\n3 3\n", "1", "Single ship arrives alone."],
      ],
      hidden: [
        ["3 100\n0 2\n2 4\n4 1\n", "1"],
        ["3 10\n2 2\n5 3\n8 5\n", "3"],
        ["2 10\n5 5\n7 3\n", "1"],
      ],
      hints: [
        "Sort ships in DESCENDING order of position (closest to destination T first).",
        "Use exact cross-multiplication (T - posA) * spdB vs (T - posB) * spdA to avoid floating-point inaccuracy!",
        "If behind ship arrives <= leader's arrival time, it merges; otherwise increment fleet count and set new leader.",
      ],
      editorial: "Scanning ships nearest T backward with exact cross-multiplied arrival time comparisons avoids floats and solves fleets in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; long long T; cin>>n>>T; vector<pair<long long,long long>>a(n);
for(auto&p:a)cin>>p.first>>p.second; sort(a.rbegin(),a.rend());
int fleets=0; long long lp=0,ls=1; bool has=false;
for(auto[p,s]:a){if(!has||(T-p)*ls>(T-lp)*s){fleets++;lp=p;ls=s;has=true;}}
cout<<fleets;`,
      java: String.raw`int n=integer(); long T=num(); long[][] a=new long[n][2];
for(int i=0;i<n;i++){a[i][0]=num();a[i][1]=num();}
Arrays.sort(a,(x,y)->Long.compare(y[0],x[0]));
int fleets=0; long lp=0,ls=1; boolean has=false;
for(long[] x:a){if(!has||(T-x[0])*ls>(T-lp)*x[1]){fleets++;lp=x[0];ls=x[1];has=true;}}
System.out.print(fleets);`,
      py: String.raw`n=I(); T=I(); a=[(I(),I()) for _ in range(n)]; a.sort(reverse=True)
fleets=0; lp=0; ls=1; has=False
for p,s in a:
    if not has or (T-p)*ls>(T-lp)*s: fleets+=1; lp=p; ls=s; has=True
print(fleets)`,
    },
    {
      title: "Reverse-Simulate Card Reveal",
      treasure: "Deque Unshuffle Valve",
      intro: "Construct an initial deck permutation so repeating (reveal top card, move next card to bottom) reveals cards in sorted ascending order.",
      statement: "Given n integers, find the initial deck ordering (top to bottom) that reveals the input elements sorted ascending.",
      input: "First line: n. Second line: n integers.",
      output: "n space-separated integers of the initial deck.",
      constraints: "1 <= n <= 50000.",
      samples: [
        ["7\n17 13 11 2 3 5 7\n", "2 13 3 11 5 17 7", "Simulating reveals yields 2,3,5,7,11,13,17."],
        ["2\n1 1000\n", "1 1000", "Already ordered."],
      ],
      hidden: [
        ["1\n5\n", "5"],
        ["4\n4 3 2 1\n", "1 3 2 4"],
        ["5\n10 20 30 40 50\n", "10 50 20 40 30"],
      ],
      hints: [
        "Sort the input numbers ascending, OR simulate a deque of positions 0..n-1.",
        "Forward simulation on an index queue [0..n-1] tells you which original slot each ascending card lands in!",
        "Slot revealed k-th gets sorted[k].",
      ],
      editorial: "Simulating the index queue 0..n-1 immediately yields the exact initial placement permutation in O(n log n).",
      time: "O(n log n)",
      space: "O(n)",
      cpp: String.raw`int n; cin>>n; vector<long long>a(n),ans(n); for(auto&x:a)cin>>x; sort(a.begin(),a.end());
deque<int>dq; for(int i=0;i<n;i++)dq.push_back(i);
for(int i=0;i<n;i++){ans[dq.front()]=a[i];dq.pop_front();if(!dq.empty()){dq.push_back(dq.front());dq.pop_front();}}
for(int i=0;i<n;i++){if(i)cout<<' ';cout<<ans[i];}`,
      java: String.raw`int n=integer(); long[] a=new long[n],ans=new long[n]; for(int i=0;i<n;i++)a[i]=num(); Arrays.sort(a);
Deque<Integer> dq=new ArrayDeque<>(); for(int i=0;i<n;i++)dq.addLast(i);
for(int i=0;i<n;i++){ans[dq.pollFirst()]=a[i]; if(!dq.isEmpty())dq.addLast(dq.pollFirst());}
StringBuilder sb=new StringBuilder(); for(int i=0;i<n;i++){if(i>0)sb.append(' ');sb.append(ans[i]);} System.out.print(sb);`,
      py: String.raw`from collections import deque
n=I(); a=sorted(I() for _ in range(n)); dq=deque(range(n)); ans=[0]*n
for v in a:
    ans[dq.popleft()]=v
    if dq: dq.append(dq.popleft())
print(' '.join(map(str,ans)))`,
    },
    {
      title: "Trap Liquid Between Towers",
      treasure: "Boss Core: Rainwater Vault",
      intro: "Boss Trial: Given bar heights across an elevation grid, calculate total units of liquid trapped after storms fill every hollow.",
      statement: "Given n nonnegative integers h[0..n-1] of unit width 1, compute the total volume of trapped water above bars.",
      input: "First line: n. Second line: n nonnegative integers.",
      output: "One integer: total trapped liquid units.",
      constraints: "1 <= n <= 50000; 0 <= h[i] <= 10^9.",
      samples: [
        ["12\n0 1 0 2 1 0 1 3 2 1 2 1\n", "6", "Traps 6 unit cells across valleys."],
        ["6\n4 2 0 3 2 5\n", "9", "Single deep basin holds 9 units."],
      ],
      hidden: [
        ["1\n5\n", "0"],
        ["4\n1 2 3 4\n", "0"],
        ["5\n5 0 2 0 5\n", "13"],
      ],
      hints: [
        "Water above bar i equals min(maxLeft[i], maxRight[i]) - h[i].",
        "Maintain two pointers l = 0, r = n - 1 with running leftMax and rightMax.",
        "Advance whichever side has smaller wall height so the bounding level is guaranteed exact in O(1) space.",
      ],
      editorial: "Two-pointer boundary tracking accumulates exact trapped liquid in O(n) time and O(1) space.",
      time: "O(n)",
      space: "O(1) auxiliary",
      cpp: String.raw`int n; cin>>n; vector<long long>h(n); for(auto&x:h)cin>>x;
int l=0,r=n-1; long long lm=0,rm=0,ans=0;
while(l<=r){if(h[l]<=h[r]){lm=max(lm,h[l]);ans+=lm-h[l];l++;}else{rm=max(rm,h[r]);ans+=rm-h[r];r--;}}
cout<<ans;`,
      java: String.raw`int n=integer(); long[] h=new long[n]; for(int i=0;i<n;i++)h[i]=num();
int l=0,r=n-1; long lm=0,rm=0,ans=0;
while(l<=r){if(h[l]<=h[r]){lm=Math.max(lm,h[l]);ans+=lm-h[l];l++;}else{rm=Math.max(rm,h[r]);ans+=rm-h[r];r--;}}
System.out.print(ans);`,
      py: String.raw`n=I(); h=[I() for _ in range(n)]; l=0; r=n-1; lm=rm=ans=0
while l<=r:
    if h[l]<=h[r]: lm=max(lm,h[l]); ans+=lm-h[l]; l+=1
    else: rm=max(rm,h[r]); ans+=rm-h[r]; r-=1
print(ans)`,
    },
  ],
  9
);

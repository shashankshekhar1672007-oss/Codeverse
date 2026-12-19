const { build } = require("./build");

module.exports = build(
  "stringwood-forest",
  [
    {
      title: "First Unique Canopy Symbol",
      treasure: "Single Frequency Prism",
      intro: "Locate the earliest signal character appearing strictly once across the transmission stream.",
      statement: "Given a lowercase ASCII string s, print the 0-based index of the first non-repeating character, or -1 if every character repeats.",
      input: "One line containing non-empty lowercase string s.",
      output: "One integer: 0-based index or -1.",
      constraints: "1 <= |s| <= 100000.",
      samples: [
        ["codeverse\n", "0", "'c' occurs only once at index 0."],
        ["aabbcc\n", "-1", "Every letter repeats."],
      ],
      hidden: [
        ["loveleetcode\n", "2"],
        ["z\n", "0"],
        ["abcab\n", "2"],
      ],
      hints: [
        "Count character frequencies across s in an array of size 26.",
        "Scan left to right and return the first i with freq[s[i]] == 1.",
        "If none exists, print -1.",
      ],
      editorial: "Two linear scans with a 26-bucket frequency table identify the earliest unique index in O(|s|) time and O(1) space.",
      time: "O(|s|)",
      space: "O(1)",
      cpp: `string s; cin>>s; array<int,26> f{}; for(char c:s)f[c-'a']++;
for(int i=0;i<(int)s.size();i++)if(f[s[i]-'a']==1){cout<<i;return 0;} cout<<-1;`,
      java: `String s=token(); int[] f=new int[26]; for(int i=0;i<s.length();i++)f[s.charAt(i)-'a']++;
for(int i=0;i<s.length();i++)if(f[s.charAt(i)-'a']==1){System.out.print(i);return;}
System.out.print(-1);`,
      py: `s=next(tokens).decode(); f=[0]*26
for c in s: f[ord(c)-97]+=1
ans=-1
for i,c in enumerate(s):
    if f[ord(c)-97]==1: ans=i; break
print(ans)`,
    },
    {
      title: "Anagram Signal Clusters",
      treasure: "Sorted Signature Seal",
      intro: "Group intercepted transmissions that share exact character multiplicities and report how many distinct anagram families exist.",
      statement: "Given n lowercase ASCII words, count how many distinct anagram groups they form.",
      input: "First line: n. Next line(s): n space-separated lowercase words.",
      output: "One integer: number of distinct anagram equivalence classes.",
      constraints: "1 <= n <= 20000; sum of lengths <= 100000.",
      samples: [
        ["6\neat tea tan ate nat bat\n", "3", "{eat,tea,ate}, {tan,nat}, and {bat} form 3 groups."],
        ["3\nabc bca cab\n", "1", "All three are anagrams."],
      ],
      hidden: [
        ["1\nsolo\n", "1"],
        ["4\na aa b bb\n", "4"],
        ["5\nstop pots tops opts spot\n", "1"],
      ],
      hints: [
        "Two words are anagrams iff sorting their letters yields the exact same string.",
        "Insert each sorted signature into a hash set.",
        "Print the set size.",
      ],
      editorial: "Sorting each word's letters produces its canonical signature in O(L log L); inserting into a set counts unique anagram classes.",
      time: "O(N * L log L)",
      space: "O(sum L)",
      cpp: `int n; cin>>n; unordered_set<string> st; st.reserve(n*2);
while(n--){string w;cin>>w;sort(w.begin(),w.end());st.insert(w);} cout<<st.size();`,
      java: `int n=integer(); HashSet<String> st=new HashSet<>();
while(n-->0){char[] a=token().toCharArray();Arrays.sort(a);st.add(new String(a));}
System.out.print(st.size());`,
      py: `n=I(); st=set()
for _ in range(n): st.add(''.join(sorted(next(tokens).decode())))
print(len(st))`,
    },
    {
      title: "Longest Distinct Signal Span",
      treasure: "Collision-Free Window Lens",
      intro: "Measure the widest uninterrupted transmission window containing zero duplicate characters.",
      statement: "Given a non-empty ASCII string s, find the length of the longest contiguous substring with all distinct characters.",
      input: "One token string s (no whitespace).",
      output: "One integer: longest unique-character substring length.",
      constraints: "1 <= |s| <= 100000.",
      samples: [
        ["abcabcbb\n", "3", "'abc' has length 3."],
        ["bbbbb\n", "1", "Single character repeats throughout."],
      ],
      hidden: [
        ["pwwkew\n", "3"],
        ["abcdef\n", "6"],
        ["dvdf\n", "3"],
      ],
      hints: [
        "Store last seen index for every ASCII code.",
        "Move left window bound past any repeated character inside the active window.",
        "Update max(best, r - l + 1) at each step.",
      ],
      editorial: "Sliding window jumps left boundary directly past lastSeen[s[r]] whenever that occurrence sits >= left, running in O(|s|).",
      time: "O(|s|)",
      space: "O(1)",
      cpp: `string s; cin>>s; vector<int> last(256,-1); int l=0,best=0;
for(int r=0;r<(int)s.size();r++){unsigned char c=s[r]; if(last[c]>=l)l=last[c]+1; last[c]=r; best=max(best,r-l+1);}
cout<<best;`,
      java: `String s=token(); int[] last=new int[256]; Arrays.fill(last,-1); int l=0,best=0;
for(int r=0;r<s.length();r++){int c=s.charAt(r); if(last[c]>=l)l=last[c]+1; last[c]=r; best=Math.max(best,r-l+1);}
System.out.print(best);`,
      py: `s=next(tokens).decode(); last={}; l=best=0
for r,c in enumerate(s):
    if last.get(c,-1)>=l: l=last[c]+1
    last[c]=r; best=max(best,r-l+1)
print(best)`,
    },
    {
      title: "Run-Length Canopy Compression",
      treasure: "Consecutive Run Compressor",
      intro: "Compress repeated adjacent letters into character-plus-count tokens so canopy telemetry fits narrow bursts.",
      statement: "Compress lowercase string s by replacing each maximal run of identical character c of length k (k >= 1) with c followed by decimal digits of k.",
      input: "One lowercase string s.",
      output: "Compressed string.",
      constraints: "1 <= |s| <= 100000.",
      samples: [
        ["aaabbc\n", "a3b2c1", "Runs of 3 a's, 2 b's, 1 c."],
        ["zzzz\n", "z4", "Single run of 4 z's."],
      ],
      hidden: [
        ["a\n", "a1"],
        ["abab\n", "a1b1a1b1"],
        ["xxxxxxxxxxxxy\n", "x12y1"],
      ],
      hints: [
        "Walk index i; advance j while s[j] == s[i].",
        "Append s[i] and string of (j - i), then jump i = j.",
        "Always include count even when run length is 1.",
      ],
      editorial: "Two pointers measure each maximal equal run in one linear pass and emit character + count.",
      time: "O(|s|)",
      space: "O(|s|)",
      cpp: `string s,out; cin>>s;
for(int i=0,n=s.size();i<n;){int j=i;while(j<n&&s[j]==s[i])j++;out.push_back(s[i]);out+=to_string(j-i);i=j;}
cout<<out;`,
      java: `String s=token(); StringBuilder sb=new StringBuilder();
for(int i=0,n=s.length();i<n;){int j=i;while(j<n&&s.charAt(j)==s.charAt(i))j++;sb.append(s.charAt(i)).append(j-i);i=j;}
System.out.print(sb);`,
      py: `s=next(tokens).decode(); out=[]; i=0; n=len(s)
while i<n:
    j=i
    while j<n and s[j]==s[i]: j+=1
    out.append(s[i]+str(j-i)); i=j
print(''.join(out))`,
    },
    {
      title: "Orbital Ring Rotation Check",
      treasure: "Doubled String Detector",
      intro: "Verify whether beacon log b is an exact cyclic rotation of beacon log a.",
      statement: "Given two lowercase strings a and b, print YES if b can be obtained by cyclically shifting a, or NO otherwise.",
      input: "Two whitespace-separated strings a and b.",
      output: "YES or NO.",
      constraints: "1 <= |a|, |b| <= 50000.",
      samples: [
        ["abcde cdeab\n", "YES", "Shifting abcde left by 2 yields cdeab."],
        ["abcde abced\n", "NO", "Different cyclic ordering."],
      ],
      hidden: [
        ["a a\n", "YES"],
        ["ab abc\n", "NO"],
        ["aaaaab aaaaba\n", "YES"],
      ],
      hints: [
        "Rotations always preserve exact string length.",
        "If |a| == |b|, every cyclic shift of a is a contiguous substring of a + a.",
        "Use linear KMP or built-in substring find on a + a.",
      ],
      editorial: "Check |a| == |b| and test whether b occurs in a + a using linear KMP (or fast substring search).",
      time: "O(|a| + |b|)",
      space: "O(|a|)",
      cpp: `string a,b; cin>>a>>b;
if(a.size()!=b.size()){cout<<"NO";return 0;}
string t=a+a; cout<<(t.find(b)!=string::npos?"YES":"NO");`,
      java: `String a=token(),b=token();
if(a.length()!=b.length()){System.out.print("NO");return;}
System.out.print((a+a).contains(b)?"YES":"NO");`,
      py: `a=next(tokens).decode(); b=next(tokens).decode()
print("YES" if len(a)==len(b) and b in (a+a) else "NO")`,
    },
    {
      title: "Smallest Cover Window",
      treasure: "Minimum Filter Lens",
      intro: "Find the shortest substring of canopy stream s that includes every required character of blueprint t with multiplicity.",
      statement: "Given uppercase ASCII strings s and t, print the minimum length of a contiguous substring of s containing all characters of t (including duplicates), or 0 if impossible.",
      input: "Two tokens s and t.",
      output: "One integer: minimum cover window length or 0.",
      constraints: "1 <= |s|, |t| <= 100000.",
      samples: [
        ["ADOBECODEBANC ABC\n", "4", "Substring BANC covers A, B, and C in length 4."],
        ["A AA\n", "0", "Only one A exists in s."],
      ],
      hidden: [
        ["ABBA BB\n", "2"],
        ["XYZ XY\n", "2"],
        ["AAABBC ABC\n", "4"],
      ],
      hints: [
        "Track remaining needed count per ASCII code and total missing characters.",
        "Expand right pointer until missing == 0.",
        "Shrink left pointer greedily while cover remains valid to record minimum width.",
      ],
      editorial: "Classic two-pointer minimum window tracks satisfied frequency requirements in O(|s| + |t|).",
      time: "O(|s| + |t|)",
      space: "O(1)",
      cpp: `string s,t; cin>>s>>t; array<int,256> need{}; for(unsigned char c:t)need[c]++;
int miss=t.size(),l=0,best=1e9;
for(int r=0;r<(int)s.size();r++){unsigned char c=s[r];if(need[c]>0)miss--;need[c]--;
while(miss==0){best=min(best,r-l+1);unsigned char lc=s[l++];need[lc]++;if(need[lc]>0)miss++;}}
cout<<(best>1e8?0:best);`,
      java: `String s=token(),t=token(); int[] need=new int[256]; for(int i=0;i<t.length();i++)need[t.charAt(i)]++;
int miss=t.length(),l=0,best=Integer.MAX_VALUE;
for(int r=0;r<s.length();r++){char c=s.charAt(r);if(need[c]>0)miss--;need[c]--;
while(miss==0){best=Math.min(best,r-l+1);char lc=s.charAt(l++);need[lc]++;if(need[lc]>0)miss++;}}
System.out.print(best==Integer.MAX_VALUE?0:best);`,
      py: `s=next(tokens).decode(); t=next(tokens).decode(); need=[0]*128
for c in t: need[ord(c)]+=1
miss=len(t); l=0; best=10**9
for r,ch in enumerate(s):
    o=ord(ch)
    if need[o]>0: miss-=1
    need[o]-=1
    while miss==0:
        best=min(best,r-l+1); lo=ord(s[l]); l+=1; need[lo]+=1
        if need[lo]>0: miss+=1
print(0 if best>10**8 else best)`,
    },
    {
      title: "Longest Palindromic Core",
      treasure: "Symmetric Mirror Crystal",
      intro: "Locate the longest symmetric palindromic block inside a character transmission.",
      statement: "Given lowercase string s, find the length of its longest palindromic contiguous substring.",
      input: "One string s.",
      output: "One integer: longest palindromic substring length.",
      constraints: "1 <= |s| <= 5000.",
      samples: [
        ["babad\n", "3", "'bab' and 'aba' have length 3."],
        ["cbbd\n", "2", "'bb' has length 2."],
      ],
      hidden: [
        ["a\n", "1"],
        ["racecarxyz\n", "7"],
        ["abacdfgdcaba\n", "3"],
      ],
      hints: [
        "Every palindrome expands outward from either 1 center char (odd) or 2 center chars (even).",
        "Loop every center index i from 0 to n-1 expanding (i, i) and (i, i+1).",
        "Keep the largest (r - l - 1) observed.",
      ],
      editorial: "Expanding from all 2n - 1 possible centers avoids O(n^2) space DP while finding the longest palindrome in O(n^2) time and O(1) space.",
      time: "O(n^2)",
      space: "O(1)",
      cpp: `string s; cin>>s; int n=s.size(),best=1;
auto exp=[&](int l,int r){while(l>=0&&r<n&&s[l]==s[r]){l--;r++;}return r-l-1;};
for(int i=0;i<n;i++)best=max({best,exp(i,i),exp(i,i+1)});
cout<<best;`,
      java: `String s=token(); int n=s.length(),best=1;
for(int i=0;i<n;i++){
    int l=i,r=i; while(l>=0&&r<n&&s.charAt(l)==s.charAt(r)){l--;r++;} best=Math.max(best,r-l-1);
    l=i;r=i+1; while(l>=0&&r<n&&s.charAt(l)==s.charAt(r)){l--;r++;} best=Math.max(best,r-l-1);
}
System.out.print(best);`,
      py: `s=next(tokens).decode(); n=len(s); best=1
for i in range(n):
    for l,r in ((i,i),(i,i+1)):
        while l>=0 and r<n and s[l]==s[r]: l-=1; r+=1
        best=max(best,r-l-1)
print(best)`,
    },
    {
      title: "Cancel Adjacent Signal Pairs",
      treasure: "Pair Cancellation Filter",
      intro: "Whenever two identical adjacent signals touch in the buffer, both annihilate repeatedly until no equal neighbors remain.",
      statement: "Repeatedly remove any pair of adjacent equal lowercase characters until none remain. Print the surviving string (or EMPTY if nothing survives).",
      input: "One string s.",
      output: "Final reduced string or EMPTY.",
      constraints: "1 <= |s| <= 100000.",
      samples: [
        ["abbaca\n", "ca", "bb cancels leaving aaca -> aa cancels leaving ca."],
        ["azxxzy\n", "ay", "xx -> zzzz? zz cancels leaving azy? wait: xx cancels leaving azzy, then zz cancels leaving ay."],
      ],
      hidden: [
        ["abba\n", "EMPTY"],
        ["abc\n", "abc"],
        ["aaabccba\n", "EMPTY"],
      ],
      hints: [
        "Use a character stack.",
        "If stack top equals current character, pop top; otherwise push.",
        "Emit EMPTY when stack ends empty.",
      ],
      editorial: "A linear stack greedily resolves cascading adjacent cancellations as each character arrives in O(|s|).",
      time: "O(|s|)",
      space: "O(|s|)",
      cpp: `string s,st; cin>>s; for(char c:s){if(!st.empty()&&st.back()==c)st.pop_back();else st.push_back(c);}
cout<<(st.empty()?"EMPTY":st);`,
      java: `String s=token(); StringBuilder st=new StringBuilder();
for(int i=0;i<s.length();i++){char c=s.charAt(i); int m=st.length(); if(m>0&&st.charAt(m-1)==c)st.setLength(m-1); else st.append(c);}
System.out.print(st.length()==0?"EMPTY":st.toString());`,
      py: `s=next(tokens).decode(); st=[]
for c in s:
    if st and st[-1]==c: st.pop()
    else: st.append(c)
print(''.join(st) if st else "EMPTY")`,
    },
    {
      title: "Longest Uniform Substring After K Edits",
      treasure: "Signal Override Filter",
      intro: "Noise corrupts up to K letters inside any transmission segment. Find the longest segment convertible to one identical character.",
      statement: "Given uppercase ASCII string s and integer k, find the maximum length substring obtainable where at most k characters need replacement so all letters become identical.",
      input: "String s and integer k.",
      output: "One integer: longest achievable uniform substring length.",
      constraints: "1 <= |s| <= 100000; 0 <= k <= |s|.",
      samples: [
        ["ABAB 2\n", "4", "Replace both B's with A's."],
        ["AABABBA 1\n", "4", "Substring AABA or ABBA uses 1 edit."],
      ],
      hidden: [
        ["AAAA 0\n", "4"],
        ["ABCD 1\n", "2"],
        ["BAAAB 2\n", "5"],
      ],
      hints: [
        "For window [l..r], needed edits equal (r - l + 1) - maxFreq.",
        "Track historical maxFreq inside expanding windows; shrink l when (r - l + 1) - maxFreq > k.",
        "Notice maxFreq never needs decrementing on shrink because smaller lengths cannot beat best.",
      ],
      editorial: "Sliding window maintains character counts and peak frequency across the active span, achieving O(|s|) time.",
      time: "O(|s|)",
      space: "O(1)",
      cpp: `string s; int k; cin>>s>>k; array<int,26> f{}; int l=0,mx=0,best=0;
for(int r=0;r<(int)s.size();r++){mx=max(mx,++f[s[r]-'A']); while(r-l+1-mx>k){f[s[l++]-'A']--;} best=max(best,r-l+1);}
cout<<best;`,
      java: `String s=token(); int k=integer(); int[] f=new int[26]; int l=0,mx=0,best=0;
for(int r=0;r<s.length();r++){mx=Math.max(mx,++f[s.charAt(r)-'A']); while(r-l+1-mx>k)f[s.charAt(l++)-'A']--; best=Math.max(best,r-l+1);}
System.out.print(best);`,
      py: `s=next(tokens).decode(); k=I(); f=[0]*26; l=mx=best=0
for r,c in enumerate(s):
    idx=ord(c)-65; f[idx]+=1; mx=max(mx,f[idx])
    while r-l+1-mx>k: f[ord(s[l])-65]-=1; l+=1
    best=max(best,r-l+1)
print(best)`,
    },
    {
      title: "Count Palindromic Echoes",
      treasure: "Resonance Echo Counter",
      intro: "Every palindromic substring — even single letters and overlapping mirrors — creates an acoustic echo in Lexis-9's canopy.",
      statement: "Given lowercase string s, count total nonempty contiguous palindromic substrings.",
      input: "One string s.",
      output: "One integer: total palindromic substrings.",
      constraints: "1 <= |s| <= 5000.",
      samples: [
        ["abc\n", "3", "Only single characters 'a', 'b', 'c'."],
        ["aaa\n", "6", "'a', 'a', 'a', 'aa', 'aa', 'aaa' total 6."],
      ],
      hidden: [
        ["abba\n", "6"],
        ["a\n", "1"],
        ["ababa\n", "9"],
      ],
      hints: [
        "Expand outward from each odd center (i, i) and even center (i, i+1).",
        "Increment count for every matching outward expansion step.",
        "Total runs in O(n^2) time and O(1) space.",
      ],
      editorial: "Every palindrome uniquely corresponds to one expansion step from either an element center or between-element center.",
      time: "O(n^2)",
      space: "O(1)",
      cpp: `string s; cin>>s; int n=s.size(); long long ans=0;
auto count=[&](int l,int r){while(l>=0&&r<n&&s[l]==s[r]){ans++;l--;r++;}};
for(int i=0;i<n;i++){count(i,i);count(i,i+1);} cout<<ans;`,
      java: `String s=token(); int n=s.length(); long ans=0;
for(int i=0;i<n;i++){
    int l=i,r=i; while(l>=0&&r<n&&s.charAt(l)==s.charAt(r)){ans++;l--;r++;}
    l=i;r=i+1; while(l>=0&&r<n&&s.charAt(l)==s.charAt(r)){ans++;l--;r++;}
}
System.out.print(ans);`,
      py: `s=next(tokens).decode(); n=len(s); ans=0
for i in range(n):
    for l,r in ((i,i),(i,i+1)):
        while l>=0 and r<n and s[l]==s[r]: ans+=1; l-=1; r+=1
print(ans)`,
    },
    {
      title: "Isomorphic Signal Bijection",
      treasure: "Cipher Mapping Lock",
      intro: "Check whether two equal-length transmissions share a one-to-one character substitution mapping (no two distinct letters map to the same output).",
      statement: "Given two strings s and t of equal length (printable non-whitespace ASCII), output YES if s and t are isomorphic and NO otherwise.",
      input: "Two whitespace-separated strings s and t.",
      output: "YES or NO.",
      constraints: "1 <= |s| = |t| <= 100000.",
      samples: [
        ["egg add\n", "YES", "e->a and g->d forms a valid bijection."],
        ["foo bar\n", "NO", "o cannot map to both a and r."],
      ],
      hidden: [
        ["paper title\n", "YES"],
        ["ab aa\n", "NO"],
        ["badc baba\n", "NO"],
      ],
      hints: [
        "Maintain BOTH mappings: mapST[c1] == c2 AND mapTS[c2] == c1.",
        "Checking only s->t misses many-to-one collisions like 'ab' -> 'aa'.",
        "Verify symmetry at every index.",
      ],
      editorial: "Bidirectional tables verify injectivity and consistency in O(|s|) time and O(1) space.",
      time: "O(|s|)",
      space: "O(1)",
      cpp: `string s,t; cin>>s>>t; array<int,256> st{},ts{}; st.fill(-1); ts.fill(-1);
for(int i=0;i<(int)s.size();i++){unsigned char a=s[i],b=t[i];
if((st[a]!=-1&&st[a]!=b)||(ts[b]!=-1&&ts[b]!=a)){cout<<"NO";return 0;}
st[a]=b; ts[b]=a;} cout<<"YES";`,
      java: `String s=token(),t=token(); int[] st=new int[256],ts=new int[256]; Arrays.fill(st,-1); Arrays.fill(ts,-1);
for(int i=0;i<s.length();i++){int a=s.charAt(i),b=t.charAt(i);
if((st[a]!=-1&&st[a]!=b)||(ts[b]!=-1&&ts[b]!=a)){System.out.print("NO");return;}
st[a]=b; ts[b]=a;} System.out.print("YES");`,
      py: `s=next(tokens).decode(); t=next(tokens).decode(); st={}; ts={}; ok=True
for a,b in zip(s,t):
    if st.get(a,b)!=b or ts.get(b,a)!=a: ok=False; break
    st[a]=b; ts[b]=a
print("YES" if ok else "NO")`,
    },
    {
      title: "Unique Character Frequencies",
      treasure: "Frequency Collision Trimmer",
      intro: "Every character species in the signal must appear a distinct number of times (or be deleted completely). Minimize total deletions.",
      statement: "Given lowercase string s, find the minimum number of character deletions required so no two distinct remaining characters have the same positive frequency.",
      input: "One lowercase string s.",
      output: "One integer: minimum deletions.",
      constraints: "1 <= |s| <= 100000.",
      samples: [
        ["aaabbbcc\n", "2", "Frequencies (3,3,2) reduce to (3,2,1) with 2 deletions."],
        ["ceabaacb\n", "2", "Frequencies reduce cleanly in 2 deletions."],
      ],
      hidden: [
        ["aab\n", "0"],
        ["abc\n", "2"],
        ["zzzz\n", "0"],
      ],
      hints: [
        "Count frequencies for the 26 letters.",
        "Keep a set of already claimed positive frequencies.",
        "For each positive frequency f, decrement f while f > 0 and f is already used, counting decrements.",
      ],
      editorial: "With only 26 letters, greedily lowering duplicate frequencies into the nearest lower unused slot is optimal and takes O(|s| + 26^2).",
      time: "O(|s|)",
      space: "O(1)",
      cpp: `string s; cin>>s; array<int,26> f{}; for(char c:s)f[c-'a']++;
unordered_set<int> used; int del=0;
for(int x:f){while(x>0&&used.count(x)){x--;del++;} if(x>0)used.insert(x);}
cout<<del;`,
      java: `String s=token(); int[] f=new int[26]; for(int i=0;i<s.length();i++)f[s.charAt(i)-'a']++;
HashSet<Integer> used=new HashSet<>(); int del=0;
for(int x:f){while(x>0&&used.contains(x)){x--;del++;} if(x>0)used.add(x);}
System.out.print(del);`,
      py: `s=next(tokens).decode(); f=[0]*26
for c in s: f[ord(c)-97]+=1
used=set(); d=0
for x in f:
    while x>0 and x in used: x-=1; d+=1
    if x>0: used.add(x)
print(d)`,
    },
    {
      title: "Common Canopy Prefix",
      treasure: "Shared Header Extractor",
      intro: "Extract the longest leading command prefix shared identically across all n telemetry strings.",
      statement: "Given n non-empty lowercase strings, print their longest common prefix, or NONE if their first letters differ.",
      input: "First line: n. Next: n whitespace-separated strings.",
      output: "Longest common prefix or NONE.",
      constraints: "1 <= n <= 10000; sum of lengths <= 100000.",
      samples: [
        ["3\nflower flow flight\n", "fl", "All three begin with 'fl'."],
        ["3\ndog racecar car\n", "NONE", "No common starting character."],
      ],
      hidden: [
        ["1\nsignal\n", "signal"],
        ["3\nabc abc abc\n", "abc"],
        ["4\ninterstellar internet internal interval\n", "inter"],
      ],
      hints: [
        "Sort the array of strings or scan character positions column-by-column against the first string.",
        "Actually comparing only the lexicographically smallest and largest strings after sorting takes only one pass!",
        "Stop at the first mismatch and emit NONE if prefix length is 0.",
      ],
      editorial: "Sorting places the most divergent strings at ends; their shared prefix equals the common prefix of the entire set.",
      time: "O(N log N + L)",
      space: "O(sum L)",
      cpp: `int n; cin>>n; vector<string> a(n); for(auto&w:a)cin>>w;
string pre=a[0]; for(int i=1;i<n;i++){int j=0;while(j<(int)pre.size()&&j<(int)a[i].size()&&pre[j]==a[i][j])j++;pre.resize(j);}
cout<<(pre.empty()?"NONE":pre);`,
      java: `int n=integer(); String pre=token();
for(int i=1;i<n;i++){String w=token(); int j=0; while(j<pre.length()&&j<w.length()&&pre.charAt(j)==w.charAt(j))j++; pre=pre.substring(0,j);}
System.out.print(pre.isEmpty()?"NONE":pre);`,
      py: `n=I(); pre=next(tokens).decode()
for _ in range(n-1):
    w=next(tokens).decode(); j=0
    while j<len(pre) and j<len(w) and pre[j]==w[j]: j+=1
    pre=pre[:j]
print(pre if pre else "NONE")`,
    },
    {
      title: "Trim K Digits to Minimize Signal",
      treasure: "Monotonic Digit Carver",
      intro: "Erase exactly k digits from a numeric calibration code without reordering the survivors to minimize its numeric value.",
      statement: "Given non-empty digit string num and integer k (k <= |num|), remove k digits to form the smallest possible nonnegative integer without leading zeros (or '0' if empty).",
      input: "String num and integer k.",
      output: "Minimum resulting integer string.",
      constraints: "1 <= |num| <= 100000; 0 <= k <= |num|.",
      samples: [
        ["1432219 3\n", "1219", "Removing 4, 3, and 2 produces 1219."],
        ["10200 1\n", "200", "Removing 1 leaves 0200 -> 200."],
      ],
      hidden: [
        ["10 2\n", "0"],
        ["9 1\n", "0"],
        ["112 1\n", "11"],
      ],
      hints: [
        "Walk left to right keeping a monotonic non-decreasing stack of digits.",
        "Whenever k > 0 and stack.back() > currentDigit, pop stack.back() and decrement k.",
        "If k > 0 remains after scanning, pop from the end, then strip leading zeros.",
      ],
      editorial: "Removing larger earlier digits greedily minimizes higher place values first, running in linear time.",
      time: "O(|num|)",
      space: "O(|num|)",
      cpp: `string s,st; int k; cin>>s>>k;
for(char c:s){while(k>0&&!st.empty()&&st.back()>c){st.pop_back();k--;} st.push_back(c);}
while(k>0&&!st.empty()){st.pop_back();k--;}
size_t p=0; while(p<st.size()&&st[p]=='0')p++;
string res=st.substr(p); cout<<(res.empty()?"0":res);`,
      java: `String s=token(); int k=integer(); StringBuilder st=new StringBuilder();
for(int i=0;i<s.length();i++){char c=s.charAt(i); while(k>0&&st.length()>0&&st.charAt(st.length()-1)>c){st.setLength(st.length()-1);k--;} st.append(c);}
while(k>0&&st.length()>0){st.setLength(st.length()-1);k--;}
int p=0; while(p<st.length()&&st.charAt(p)=='0')p++;
String res=st.substring(p); System.out.print(res.isEmpty()?"0":res);`,
      py: `s=next(tokens).decode(); k=I(); st=[]
for c in s:
    while k>0 and st and st[-1]>c: st.pop(); k-=1
    st.append(c)
if k>0: st=st[:-k] if k<len(st) else []
res=''.join(st).lstrip('0')
print(res if res else '0')`,
    },
    {
      title: "Decode Nested Repeater Packets",
      treasure: "Bracket Decoder Matrix",
      intro: "Expand compressed bracketed repeater strings such as 3[a2[c]] into their full unrolled signal.",
      statement: "Decode an encoded lowercase+digit+bracket string following the rule k[encoded_string], where k is a positive integer (>= 1) and brackets may nest arbitrarily.",
      input: "One encoded token string.",
      output: "Decoded uppercase/lowercase string.",
      constraints: "Output length <= 100000; 1 <= k <= 200.",
      samples: [
        ["3[a2[c]]\n", "accaccacc", "Inner 2[c] expands to cc, so a2[c] repeats 3 times."],
        ["2[abc]3[cd]ef\n", "abcabccdcdcdef", "Concatenation of sequential blocks."],
      ],
      hidden: [
        ["3[a]2[bc]\n", "aaabcbc"],
        ["abc\n", "abc"],
        ["2[2[y]pq]\n", "yypqyypq"],
      ],
      hints: [
        "Maintain two stacks: multiplier counts and previous outer string builders.",
        "On '[', push current multiplier and current string, then reset both.",
        "On ']', pop multiplier k and prefix string, appending current string k times to prefix.",
      ],
      editorial: "Explicit count and string stacks evaluate nested brackets linearly in output size.",
      time: "O(|output|)",
      space: "O(|output|)",
      cpp: `string s,cur=""; cin>>s; vector<int> cs; vector<string> ss; int k=0;
for(char c:s){if(isdigit(c))k=k*10+(c-'0');else if(c=='['){cs.push_back(k);ss.push_back(cur);cur="";k=0;}
else if(c==']'){int rep=cs.back();cs.pop_back();string prev=ss.back();ss.pop_back();while(rep--)prev+=cur;cur=prev;}
else cur.push_back(c);} cout<<cur;`,
      java: `String s=token(); Deque<Integer> cs=new ArrayDeque<>(); Deque<StringBuilder> ss=new ArrayDeque<>();
StringBuilder cur=new StringBuilder(); int k=0;
for(int i=0;i<s.length();i++){char c=s.charAt(i); if(Character.isDigit(c))k=k*10+(c-'0');
else if(c=='['){cs.push(k);ss.push(cur);cur=new StringBuilder();k=0;}
else if(c==']'){int rep=cs.pop(); StringBuilder prev=ss.pop(); while(rep-->0)prev.append(cur); cur=prev;}
else cur.append(c);} System.out.print(cur);`,
      py: `s=next(tokens).decode(); cs=[]; ss=[]; cur=[]; k=0
for c in s:
    if c.isdigit(): k=k*10+int(c)
    elif c=='[': cs.append(k); ss.append(''.join(cur)); cur=[]; k=0
    elif c==']': rep=cs.pop(); cur=[ss.pop()+''.join(cur)*rep]
    else: cur.append(c)
print(''.join(cur))`,
    },
    {
      title: "Levenshtein Signal Alignment",
      treasure: "Boss Core: Edit Matrix",
      intro: "Boss Trial: Transform corrupted string a into target string b using minimum single-character insertions, deletions, or substitutions.",
      statement: "Given two non-empty lowercase strings a and b, compute their minimum Levenshtein edit distance.",
      input: "Two whitespace-separated strings a and b.",
      output: "One integer: minimum edit operations.",
      constraints: "1 <= |a|, |b| <= 2000.",
      samples: [
        ["horse ros\n", "3", "horse -> rorse -> rose -> ros uses 3 edits."],
        ["intention execution\n", "5", "Minimum distance is 5 edits."],
      ],
      hidden: [
        ["abc abc\n", "0"],
        ["a b\n", "1"],
        ["kitten sitting\n", "3"],
      ],
      hints: [
        "Define dp[i][j] = edit distance between prefixes a[0..i-1] and b[0..j-1].",
        "If a[i-1] == b[j-1], dp[i][j] = dp[i-1][j-1]; else 1 + min(insert, delete, replace).",
        "Use two rolling 1D rows of length |b| + 1 to save memory.",
      ],
      editorial: "Standard O(|a||b|) Levenshtein dynamic programming with O(|b|) space.",
      time: "O(|a| * |b|)",
      space: "O(|b|)",
      cpp: `string a,b; cin>>a>>b; int n=a.size(),m=b.size(); vector<int> dp(m+1); iota(dp.begin(),dp.end(),0);
for(int i=1;i<=n;i++){vector<int> nd(m+1); nd[0]=i; for(int j=1;j<=m;j++)
nd[j]=(a[i-1]==b[j-1])?dp[j-1]:1+min({dp[j],nd[j-1],dp[j-1]}); dp.swap(nd);}
cout<<dp[m];`,
      java: `String a=token(),b=token(); int n=a.length(),m=b.length(); int[] dp=new int[m+1];
for(int j=0;j<=m;j++)dp[j]=j;
for(int i=1;i<=n;i++){int[] nd=new int[m+1]; nd[0]=i; for(int j=1;j<=m;j++)
nd[j]=(a.charAt(i-1)==b.charAt(j-1))?dp[j-1]:1+Math.min(dp[j-1],Math.min(dp[j],nd[j-1])); dp=nd;}
System.out.print(dp[m]);`,
      py: `a=next(tokens).decode(); b=next(tokens).decode(); n,m=len(a),len(b); dp=list(range(m+1))
for i in range(1,n+1):
    nd=[i]+[0]*m; ai=a[i-1]
    for j in range(1,m+1):
        nd[j]=dp[j-1] if ai==b[j-1] else 1+min(dp[j],nd[j-1],dp[j-1])
    dp=nd
print(dp[m])`,
    },
  ],
  9
);

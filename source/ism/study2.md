# ISM Topic 2: Probability

These notes start from the exam question. You need only fractions and decimals.

**In one line:** draw the circles, fill them from the inside out, and every "only", "exactly" and "at least" is just reading the picture.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Three sets: all three, exactly two, only one, none | Section 3 | June 2026 Set 1 (6 marks), Jan 2026, Dec 2025, July 2023 |
| 🔴 High | Two sets: both, only one, at least one, neither | Section 2 | June 2026 Set 2 (5 marks), Jan 2025, Feb 2024 |
| 🟡 Medium | Mutually exclusive or independent? Prove it | Section 4 | July 2024, Jan 2024 |
| 🟡 Medium | Is this probability assignment valid? | Section 1 | slides, July 2023 |
| 🟢 Lower | Counting with combinations | Section 5 | slides |

**Short of time?** Sections 2 and 3. They were worth 5 to 6 marks in both June 2026 papers.

## 1. The words and the three rules

> **The question will look like this:** $A,B,C,D$ are mutually exclusive and are the only outcomes. Is $P=0.38,\ 0.16,\ 0.11,\ 0.35$ allowed?
>
> **What to do:** check two things: nothing below 0, and the total is exactly 1.

| Word | Sign | Say it as | Die example |
|---|---|---|---|
| Sample space | $S$ | everything that can happen | $\{1,2,3,4,5,6\}$ |
| Event | $A$ | the outcomes we want | even $=\{2,4,6\}$ |
| Complement | $A^c$ or $A'$ | **not** $A$ | odd |
| Union | $A\cup B$ | $A$ **or** $B$ or both, "at least one" | |
| Intersection | $A\cap B$ | $A$ **and** $B$, "both" | |

**Trick:** $\cup$ is a cup. It collects everything. $\cap$ is a cap that covers only the shared part.

**The three axioms (write these if asked):**

1. $P(S)=1$. Something must happen.
2. $0\le P(A)\le1$.
3. If $A$ and $B$ cannot happen together, $P(A\cup B)=P(A)+P(B)$.

**Three ways to get a probability:** *classical*, favourable ÷ total (fair die). *Empirical*, how often it happened in the past (40 late buses in 200 days). *Axiomatic*, any numbers that obey the three rules.

**Answer to the question:** nothing is negative, and $0.38+0.16+0.11+0.35=1.00$ ✓ Allowed. A set such as $0.42,0.30,-0.06,0.34$ is not allowed: a probability cannot be negative.

**Quick check 1.** $P(A)=0.3,\ P(B)=0.5,\ P(C)=0.3$, exclusive and the only outcomes. Valid?

## 2. Two events: the addition rule

> **The question in short:** Of 500 customers, 220 responded to Email, 180 to Social Media and 80 to both. Find the probability of both, only Social Media, and exactly one. (June 2026 Set 2) [Read it exactly as printed: Q8](guide.html#q8)
>
> **What to do:** put the overlap in the middle first. Then subtract it from each circle.

$$\boxed{P(A\cup B)=P(A)+P(B)-P(A\cap B)}$$

We subtract the overlap because it was counted twice, once in each circle.

{{venn: 140,80,100,180 | Email (220), Social (180) | 220 − 80 = 140 and 180 − 80 = 100 }}

| Words in the question | Formula | Number | Probability |
|---|---|---|---|
| both | $A\cap B$ | 80 | $80/500=0.16$ |
| only Social | $P(B)-P(A\cap B)$ | $180-80=100$ | $0.20$ |
| exactly one | only $A$ + only $B$ | $140+100=240$ | $0.48$ |
| at least one | $P(A\cup B)$ | $220+180-80=320$ | $0.64$ |
| neither | $1-P(A\cup B)$ | $500-320=180$ | $0.36$ |

**Notice:** the paper also says every customer responded to at least one campaign. That would need 320 customers, not 500. The numbers do not agree. In the exam, use 500 as the total, because the question gives it, and write this in one line. See the [guide](guide.html) for the full answer.

**The complement trick.** "At least one" and "neither" are opposites:

$$P(\text{at least one})=1-P(\text{none})$$

**Rearranged.** $P(S)=\frac23$, $P(M^c)=\frac59$, $P(S\cup M)=\frac45$. Find $P(S\cap M)$. First $P(M)=1-\frac59=\frac49$. Then $\frac23+\frac49-\frac45=\frac{30+20-36}{45}=\frac{14}{45}$.

**Common mistake:** writing 180 for "only Social". 180 is all of Social, and it includes the 80 who did both.

**Quick check 2.** 60% have Internet, 80% have TV, 50% have both. Find at least one, exactly one, neither.

## 3. Three events

> **The question in short:** 600 students: $|P|=380$, $|C|=260$, $|B|=420$, $|P\cap C|=150$, $|P\cap B|=250$, $|C\cap B|=180$. Everyone qualified in at least one. Find all three, exactly two, only Biology. (June 2026 Set 1, 6 marks) [Read it exactly as printed: Q7](guide.html#q7)
>
> **What to do:** find the centre first. Then work outwards: pairs, then singles.

$$\boxed{|A\cup B\cup C|=\underbrace{(A+B+C)}_{\text{add singles}}-\underbrace{(AB+BC+CA)}_{\text{subtract pairs}}+\underbrace{ABC}_{\text{add centre}}}$$

**Trick: "add, subtract, add".** Singles +, pairs −, triple +.

**Step 1: The centre.** Let it be $x$. Everyone is in at least one circle, so the union is 600.

$$600=(380+260+420)-(150+250+180)+x=1060-580+x\ \Rightarrow\ x=\mathbf{120}$$

**Step 2: Pairs without the centre.** Physics and Chemistry only: $150-120=30$. Physics and Biology only: $250-120=130$. Chemistry and Biology only: $180-120=60$.

**Step 3: Singles.** Only Physics: $380-30-130-120=100$. Only Chemistry: $260-30-60-120=50$. Only Biology: $420-130-60-120=110$.

{{venn3: 100,50,110,30,130,60,120,0 | Physics, Chemistry, Biology | All seven parts add to 600 }}

**Step 4: Check.** $100+50+110+30+130+60+120=600$ ✓

| Words | What to add | Count | Probability |
|---|---|---|---|
| all three | centre | 120 | 0.20 |
| exactly two | $30+130+60$ | 220 | 0.367 |
| Physics but not Biology | $100+30$ | 130 | 0.217 |
| only Biology | | 110 | 0.183 |
| Physics or Biology but not Chemistry | $100+130+110$ | 340 | 0.567 |

**Short formula:** exactly two $=(\text{sum of pairs})-3(\text{centre})=580-360=220$.

**Common mistake:** reading "$|P\cap C|=150$" as "only Physics and Chemistry". It includes the centre, unless the question says **only**.

**Quick check 3.** $A=50,\ B=40,\ C=30$, pairs $AB=20,\ BC=10,\ CA=15$, centre 5, total 100. Find the union, none, and only $A$.

## 4. Mutually exclusive or independent?

> **The question in short:** Validate the statement "Mutually exclusive events are always independent" with logic and an example. (January 2024, 4 marks) [Read it exactly as printed: Q10](guide.html#q10)
>
> **What to do:** write the two definitions, then show that they cannot both be true.

| | Mutually exclusive | Independent |
|---|---|---|
| Meaning | they **cannot** happen together | one **does not change** the other |
| Test | $P(A\cap B)=0$ | $P(A\cap B)=P(A)\,P(B)$ |
| Example | pass and fail in one exam | rain today and a friend's birthday |
| $P(A\cup B)$ | $P(A)+P(B)$ | $P(A)+P(B)-P(A)P(B)$ |

**Model answer:** *"False. If $A$ and $B$ are mutually exclusive, $P(A\cap B)=0$. If they were independent, $P(A\cap B)=P(A)P(B)$, which is more than 0 when both events are possible. So they cannot be independent. Example: one coin toss, $A$ = head, $B$ = tail. If a head comes, a tail is impossible. One event completely changes the other."*

**Trick:** exclusive = "either you or me". Independent = "I don't care what you do".

**A test with numbers.** $P(A)=0.45$, $P(B)=0.20$, $P(A\cap B)=0.09$. Check: $0.45\times0.20=0.09$ ✓ Independent.

If $A$ and $B$ are independent, then $A^c$ and $B^c$ are also independent: $P(A^c\cap B^c)=(1-P(A))(1-P(B))$.

**Common mistake:** adding for "and". **And → multiply** (independent events). **Or → add** (then subtract the overlap).

**Quick check 4.** $P(A)=0.35$, $P(B)=0.30$, independent. Find $P(A\cap B)$, $P(A\cup B)$ and $P(A^c\cap B^c)$.

## 5. Counting

> **The question will look like this:** A committee of 5 is chosen from 8 men and 4 women. Find the probability that women are the majority.
>
> **What to do:** choose from each group with ${}^nC_r$, multiply, and divide by all possible ways.

$${}^nC_r=\frac{n!}{r!\,(n-r)!}\qquad\text{example: }{}^8C_2=\frac{8\times7}{2\times1}=28$$

| Majority women means | Ways |
|---|---|
| 3 women, 2 men | ${}^4C_3\times{}^8C_2=4\times28=112$ |
| 4 women, 1 man | ${}^4C_4\times{}^8C_1=1\times8=8$ |
| **Total good** | **120** |
| All committees | ${}^{12}C_5=792$ |

$P=120/792=\mathbf{5/33=0.152}$

**Two dice.** 36 equal outcomes. Ways to get a sum:

{{bars: 2:1, 3:2, 4:3, 5:4, 6:5, 7:6, 8:5, 9:4, 10:3, 11:2, 12:1 | Number of ways out of 36 }}

- $P(\text{sum}>8)=(4+3+2+1)/36=10/36=5/18$
- $P(\text{neither 7 nor 11})=1-(6+2)/36=28/36=7/9$

**Quick check 5.** 10 motors, 2 are bad. Two are picked. Find the probability that both work.

## Practice problems

1. **(January 2026, Q6b)** b) At Bharat Auto Forge, every brake disc undergoes inspection for three common manufacturing flaws:

    W: Warpage (non-flat surface),

    C: Cracking (micro-fractures),

    S: Surface scoring (tool-mark scratches).

    A recent audit of 10,000 units revealed: 1,200 had warpage, 850 had cracking, 1,500 had surface scoring, 300 had both warpage and cracking, 400 had both warpage and scoring, 250 had both cracking and scoring, 100 had all three defects

    (i) What is the probability that a randomly selected brake disc has at least one of these three defects? [1 mark]

    (ii) How many discs (out of 10,000) are expected to be completely defect-free? [1 mark]

2. **(December 2025, Q6, 5 marks)** A meteorological department is analyzing the probabilities of three independent weather alerts being issued on a given day in a region: [5 marks]

    A: Flood Alert, B: Landslide Alert, C: Storm Alert

    Based on historical data, they observe:

    Each alert (A, B, or C) is equally likely to be issued: $P(A)=P(B)=P(C)$

    The probability that any two alerts occur together (e.g., flood and landslide, landslide and storm, or storm and flood) is: $P(A\cap B)=P(B\cap C)=P(C\cap A)=\frac18$

    The probability that all three alerts occur together is: $P(A\cap B\cap C)=\frac1{16}$

    The probability of no alerts at all (completely calm weather) is: $P(\overline{A\cup B\cup C})=\frac14$

    Now, help the department to compute:

    a) The probability that a Flood Alert is issued

    b) The probability that exactly two of the alerts are issued

    c) The probability that at least one alert is issued

    d) The probability that exactly one alert is issued

3. **(February 2024, Q1b)** Consider two events such that P(A) = 0.6 and P(B) = 0.7, P(A and B) = 0.3. Then find the following probabilities of the events mentioned

    i) Only A

    ii) Only B

    iii) A and $B^c$

    iv) $A^c$ and B

    (Where superscript c indicates the complimentary event)

4. **(July 2024, Q2, 4 marks)** Let A and B are two independent events with probabilities 0.35 and 0.30 respectively. Then validate the following statements and justify

    a) $P(A\cup B)=0$ as they are independent

    b) $P(A\cap B)=0$ as they are mutually exclusive

    c) Find $P(A^c\cap B^c)$ (where $A^c$ indicates the compliment of event A)

5. **(January 2024, Q1a)** Let A,B and C are three events such that P(A) = 0.26, P(B) = 0.36, P(B) = 0.48, P(A and B) = 0.03, P(B and C) = 0.05, P(A and C) = 0.04 and P(A and B and C) = 0.01. Then find P(A and $B^c$), P($A^c$ and B), P($A^c$ U $B^c$ U $C^c$) and P(A only), P(B only) and P(C only). (Note: Superscript c indicates the compliment of the corresponding event)

    *(The paper itself prints P(B) twice. The second one, 0.48, means P(C).)*

6. **(EC-3, 5 September 2026, Set 1 Q1)** In a class of 120 students, 70 study Mathematics, 55 study Statistics, and 30 study both subjects. Find the probability that a randomly selected student studies exactly one of the two subjects. [1M]

7. (Slides Q5) 55% drink coffee, 45% drink soda, 70% drink at least one. Find both, and neither.

8. (Slides Q2) $A$ speaks the truth 80% of the time, $B$ 60%. How often do they contradict each other?

9. (Slides Q7) $P(A\cup B)=\frac78,\ P(A\cap B)=\frac14,\ P(A')=\frac58$. Find $P(A),P(B),P(A\cap B')$.

10. (Slides) $A$ and $B$ are mutually exclusive and $A\cup B=S$. What is the largest possible $P(A)P(B)$?

11. (Slides) A cable must be $2000\pm10$ mm. $P(\text{within})=0.99$, and too long is as likely as too short. Find $P(X>1990)$.

## Answers

**Quick checks**

1. No. The total is 1.1, more than 1.
2. At least one $=0.6+0.8-0.5=0.9$. Exactly one $=0.1+0.3=0.4$. Neither $=0.1$.
3. Union $=120-45+5=80$. None $=20$. Only $A=50-20-15+5=20$.
4. $0.105$. $0.35+0.30-0.105=0.545$. $0.65\times0.70=0.455$, which is also $1-0.545$ ✓.
5. ${}^8C_2/{}^{10}C_2=28/45=0.622$.

**Practice problems**

1. $1200+850+1500-300-400-250+100=2700$. $P=0.27$. No defect: $10000-2700=7300$.
2. At least one $=1-\frac14=\frac34$. Let $P(A)=p$: $3p-\frac38+\frac1{16}=\frac34$, so $3p=\frac{17}{16}$ and $p=\frac{17}{48}=0.354$. Exactly two $=\frac38-\frac3{16}=\frac3{16}$. Exactly one $=\frac34-\frac3{16}-\frac1{16}=\frac12$. [All parts, step by step: Q9](guide.html#q9)
3. (i) Only $A=0.6-0.3=0.3$. (ii) Only $B=0.7-0.3=0.4$. (iii) "A and $B^c$" is the same as only $A$: $0.3$. (iv) "$A^c$ and B" is the same as only $B$: $0.4$.
4. No. Independent means $P(A\cap B)=0.35\times0.30=0.105$. It is not 0, so they are not mutually exclusive. [All parts, step by step: Q11](guide.html#q11)
5. $P(A\cap B^c)=0.26-0.03=0.23$. $P(A^c\cap B)=0.36-0.03=0.33$. $P(A^c\cup B^c\cup C^c)=1-P(A\cap B\cap C)=0.99$. $A$ only $=0.26-0.03-0.04+0.01=0.20$. $B$ only $=0.36-0.03-0.05+0.01=0.29$. $C$ only $=0.48-0.04-0.05+0.01=0.40$.
6. Only Mathematics $=70-30=40$. Only Statistics $=55-30=25$. Exactly one $=65$, so $65/120=0.542$.
7. Both $=0.55+0.45-0.70=0.30$. Neither $=0.30$.
8. One is true and the other false: $0.8(0.4)+0.2(0.6)=0.44$, so 44%.
9. $P(A)=\frac38$. $P(B)=\frac78+\frac14-\frac38=\frac34$. $P(A\cap B')=\frac38-\frac14=\frac18$.
10. $P(A)+P(B)=1$. The product is largest when they are equal: $\frac12\times\frac12=\frac14$.
11. Too long $=0.01/2=0.005$. $P(X>1990)=0.99+0.005=0.995$.

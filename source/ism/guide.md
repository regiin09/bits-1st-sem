# ISM Question Paper Guide (EC-2: Topics 1–7)

What the past mid-semester papers ask, in what order to study it, and which official answers to be careful with.

**What I read.** 13 mid-semester papers, every question: June 2026 Set 1 and Set 2, March 2026, January 2026 (makeup), December 2025, June 2025 (makeup), January 2025, July 2024 (regular and makeup), January 2024, February 2024 (makeup), and July 2023 (regular and makeup). Also part of the 2024-25 makeup paper, the two EC-3 papers of 5 September 2026 for the topics that belong here, and the slides of Sessions 1 to 7.

**The newest format (June 2026):** closed book, **2 hours**, 6 questions of 5 or 6 marks, 30 marks, 30% weight. The normal table was printed at the end of Set 1 and Set 2. That is 4 minutes per mark.

**Not for EC-2 (skip for now):** hypothesis testing, ANOVA, correlation, regression, time series. They come in EC-3 (sessions 9 to 16). The handout says EC-2 covers sessions 1 to 8.

## What to focus on for good marks

Past papers show what is likely, not what is certain.

### Which topics

I counted the marks per topic in each paper (section 1 has the full table). **How the priority is set:** 🔴 High means at least 5 marks on average in the last five papers. 🟡 Medium means 3 to 5. 🟢 Lower is the rest. **Order** is the order to study.

| Priority | Order | Topic | Average, last 5 papers | Average, all 13 | Papers (of 13) |
|---|---|---|---|---|---|
| 🔴 High | 5 | **Topic 5** [Random variables: pdf, pmf, joint](topic5.html) | **8.6** | 7.8 | 13 |
| 🔴 High | 4 | **Topic 4** [Bayes and Naïve Bayes](topic4.html) | **7.0** | 6.1 | 13 |
| 🔴 High | 6 | **Topic 6** [Binomial, Poisson, Normal](topic6.html) | **5.6** | 5.6 | 13 |
| 🟡 Medium | 1 | **Topic 1** [Five-number summary, outliers, s.d](topic1.html) | 4.2 | 3.2 | 11 |
| 🟡 Medium | 2 | **Topic 2** [Probability, Venn diagrams](topic2.html) | 3.4 | 3.1 | 9 |
| 🟢 Lower | 3 | **Topic 3** [Conditional, total probability](topic3.html) | 1.2 | 2.6 | 10 |
| 🟢 Lower | 7 | **Topic 7** [Sampling, CLT, intervals](topic7.html) | 0 | 1.7 | 6 |

**Two warnings about the low ones.** Topic 3 is the first half of every Bayes question, so you cannot skip it. Topic 7 was not in the last five papers, but it was in June 2025 (4 marks) and it is on the syllabus.

**Topics 4, 5 and 6 together give about 21 of 30 marks.**

### Which concepts: do these eight without notes

| | Concept | Where to learn it |
|---|---|---|
| 1 | Five-number summary with the $(n+1)$ positions, then the outlier fences | [Topic 1](topic1.html) |
| 2 | Three-set Venn: centre first, then pairs, then singles | [Topic 2](topic2.html) |
| 3 | Bayes in a table: prior × likelihood, add, divide | [Topic 4](topic4.html) |
| 4 | Naïve Bayes from a table, and with Laplace smoothing | [Topic 4](topic4.html) |
| 5 | A pdf: valid, probability, $E(X)$, $Var(X)$, one line of meaning | [Topic 5](topic5.html) |
| 6 | A joint table: marginals, conditional, independent or not | [Topic 5](topic5.html) |
| 7 | Binomial and Poisson: "exactly", "at least", "more than" | [Topic 6](topic6.html) |
| 8 | Normal: $z$, table, cut-off, continuity correction | [Topic 6](topic6.html) |

### Best order when time is short

1. **Topic 1**, Sections 3 and 4. 30 minutes gives you 3 to 5 sure marks. It is Question 1 in most papers.
2. **Topic 2**, Sections 2 and 3. Only a drawing and subtraction.
3. **Topic 3**, Section 4. The tree.
4. **Topic 4.** The same tree, plus one division. Then Naïve Bayes.
5. **Topic 5**, Sections 3 and 5. The biggest topic.
6. **Topic 6.** Three formulas.
7. **Topic 7**, Section 2. Topic 6's normal question with $\sqrt n$.

For practice, do June 2026 Set 1 first, then Set 2, then December 2025.

## Real exam questions for the seven topics

All of these come from past papers. Each topic starts with the meaning of its words. Work each one on paper first, then open the answer. Newest papers come first. Every question is printed word for word as in the paper, with its story, its marks and even its spelling mistakes, so you practise reading it the way you will in the exam.

Three habits for every numerical answer: write the formula first, show every number you put into it, and say in one line what the result means.

### 1. Basics of statistics (Topic 1)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Median** | The middle value after sorting. Half of the data is below it. |
| **$Q_1$, $Q_3$** | A quarter of the data is below $Q_1$. A quarter is above $Q_3$. |
| **IQR** | $Q_3-Q_1$, the width of the middle half. |
| **Outlier** | A value outside $Q_1-1.5\,$IQR or $Q_3+1.5\,$IQR. |
| **Right (positive) skew** | Mean > median. A few very large values. |
| **Standard deviation $s$** | The usual distance of a value from the mean. |

**Q1. (June 2026 Set 1, Q1a, 3 marks)** a) A telecom company is assessing the performance of its customer support center using the following customer waiting times (in minutes):

2.1, 3.5, 4.0, 5.2, 6.8, 2.9, 3.0, 4.5, 7.2, 8.0, 1.5, 2.8, 3.7, 4.9, 6.0, 7.5, 2.2, 3.3, 4.1, 5.8

(i) Calculate the five-number summary for the data. [2 Marks]

(ii) Interpret the results and discuss what they indicate about: [1 Mark]

a) Customer service efficiency.

b) The presence of unusually long waiting times.

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Sort.** $n=20$.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| 1.5 | 2.1 | 2.2 | 2.8 | **2.9** | **3.0** | 3.3 | 3.5 | 3.7 | **4.0** |

| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| **4.1** | 4.5 | 4.9 | 5.2 | **5.8** | **6.0** | 6.8 | 7.2 | 7.5 | 8.0 |

**Step 2: Positions**, $\frac{k(n+1)}4$ with $n+1=21$.

- $Q_1$: position $5.25$ → $2.9+0.25(3.0-2.9)=\mathbf{2.925}$
- Median: position $10.5$ → $(4.0+4.1)/2=\mathbf{4.05}$
- $Q_3$: position $15.75$ → $5.8+0.75(6.0-5.8)=\mathbf{5.95}$

**Answer:** Min **1.5**, $Q_1$ **2.925**, Median **4.05**, $Q_3$ **5.95**, Max **8.0**.

{{box: 1.5,2.93,4.05,5.95,8 | | Waiting time in minutes }}

**(ii) Efficiency.** Half of the customers wait about 4 minutes or less, and the middle half waits between 2.9 and 6.0 minutes. The service is reasonable, but not steady: one quarter waits about 6 to 8 minutes.

**Unusually long times.** IQR $=5.95-2.925=3.025$. Upper fence $=5.95+1.5(3.025)=10.49$. The longest wait is 8.0, below 10.49. Lower fence $=-1.61$. **So there is no outlier.** The upper part (4.05 to 8.0) is longer than the lower part (1.5 to 4.05), so the data has a slight right skew.

</div></details>

**Q2. (June 2026 Set 2, Q1, 5 marks)** a) Consider the following waiting times (in minutes) for a company's IT support team to respond to cyber security risks: 2.15, 4.50, 1.20, 6.00, 3.45, 5.10, 2.50, 4.20, 1.50, 6.50. Determine the five-number summary: Minimum, Q1, Median, Q3, Maximum. Based on the results obtained, give an interpretation about the data, considering what it may indicate about the company's response times to cyber security risks. [3 Marks]

b) Using the five-number summary obtained in part (a), identify whether any potential outliers exist using the IQR method. Comment on what the presence or absence of outliers indicates about the consistency of the company's response times to cyber security incidents. [2 Marks]

<details class="ans"><summary>Show answer</summary><div>

**(a) Sort:** 1.20, 1.50, 2.15, 2.50, 3.45, 4.20, 4.50, 5.10, 6.00, 6.50. $n=10$, $n+1=11$.

| | Position | Working | Value |
|---|---|---|---|
| Min | 1 | | **1.20** |
| $Q_1$ | $11/4=2.75$ | $1.50+0.75(0.65)$ | **1.9875** |
| Median | $5.5$ | $(3.45+4.20)/2$ | **3.825** |
| $Q_3$ | $33/4=8.25$ | $5.10+0.25(0.90)$ | **5.325** |
| Max | 10 | | **6.50** |

**Interpretation:** half of the risks are answered within 3.8 minutes. The middle half takes 2.0 to 5.3 minutes. The slowest answer (6.5) takes more than five times as long as the fastest (1.2). For cyber security, a delay of 5 to 6 minutes can matter, so the slow cases should be improved.

**(b)** IQR $=5.325-1.9875=3.3375$, and $1.5\times3.3375=5.006$.

- Lower fence $=1.9875-5.006=-3.02$
- Upper fence $=5.325+5.006=10.33$

All values are between them. **No outliers.**

**Comment:** no response is abnormally slow, so the process is under control. But the IQR (3.34) is nearly as large as the median (3.83), so the times are **not very consistent**.

</div></details>

**Q3. (March 2026, Q1, 3 marks)** The daily income (in ₹) of 12 small shop owners is: 200, 220, 240, 260, 280, 300, 320, 350, 400, 600, 900, 1500.

(a) Calculate Q1, Q3, and the Inter Quartile range. [1.5M]

(b) Determine whether the distribution is right-skewed or left-skewed using mean and median. [1.5M]

<details class="ans"><summary>Show answer</summary><div>

The data is already sorted. $n=12$, $n+1=13$.

**(a)**

- $Q_1$: position $13/4=3.25$ → $240+0.25(260-240)=\mathbf{245}$
- $Q_3$: position $39/4=9.75$ → $400+0.75(600-400)=\mathbf{550}$
- IQR $=550-245=\mathbf{305}$

**(b)** Mean $=\dfrac{5570}{12}=\mathbf{464.17}$. Median $=\dfrac{300+320}2=\mathbf{310}$.

Mean > median, so the distribution is **right-skewed (positively skewed)**. Three owners earn much more (600, 900, 1500), and they pull the mean up. The median, 310, describes a typical owner better.

</div></details>

**Q4. (January 2026, Q1, 5 marks)** You are a Data Intern at Vertex Auto Parts, reviewing 10-day production output (units/day) post-automation:

190, 250, 240, 270, 230, 280, 245, 265, 285, 380

Provide the five-number summary and identify outliers. [3 marks]

Based on the distribution (especially the spread and extreme values), what does this suggest about the stability and consistency of the production process? Is the variation likely due to routine fluctuations, or does it indicate a process shift or data quality concern? Justify briefly. [2 marks]

<details class="ans"><summary>Show answer</summary><div>

**Sort:** 190, 230, 240, 245, 250, 265, 270, 280, 285, 380.

- $Q_1$: position 2.75 → $230+0.75(10)=\mathbf{237.5}$
- Median: $(250+265)/2=\mathbf{257.5}$
- $Q_3$: position 8.25 → $280+0.25(5)=\mathbf{281.25}$
- Min **190**, Max **380**

**Outliers:** IQR $=43.75$. Fences: $237.5-65.625=171.875$ and $281.25+65.625=346.875$. **380 is an outlier.** 190 is not.

**Stability:** nine days are between 190 and 285, so the process is mostly stable. 380 is far outside, so it is **not** a routine change. One single day does not show a permanent shift either. It is a special event (an extra shift) or a recording error (counted twice). Check that day before using the data.

</div></details>

**Q5. (December 2025, Q1, 5 marks)** The data below represent the total fat (in grams per serving) for a random sample of 10 chicken sandwiches from various fast-food chains:

7, 4, 20, 23, 25, 19, 30, 30, 40, 56

a. Compute the mean, median, sample standard deviation and interquartile range (IQR). Using the 1.5 × IQR criterion, identify any potential outliers. [3 marks]

b. Synthesize your findings from the above to draw statistically sound conclusions regarding the central tendency, dispersion, and variability of total fat content in chicken sandwiches. Comment on the implications for nutritional consistency and quality control in fast-food offerings. [2 marks]

<details class="ans"><summary>Show answer</summary><div>

**Sort:** 4, 7, 19, 20, 23, 25, 30, 30, 40, 56.

**Mean** $=254/10=\mathbf{25.4}$. **Median** $=(23+25)/2=\mathbf{24}$.

**Standard deviation:**

| $x$ | $x-25.4$ | square |
|---|---|---|
| 4 | −21.4 | 457.96 |
| 7 | −18.4 | 338.56 |
| 19 | −6.4 | 40.96 |
| 20 | −5.4 | 29.16 |
| 23 | −2.4 | 5.76 |
| 25 | −0.4 | 0.16 |
| 30 | 4.6 | 21.16 |
| 30 | 4.6 | 21.16 |
| 40 | 14.6 | 213.16 |
| 56 | 30.6 | 936.36 |
| | **Sum** | **2064.40** |

$$s=\sqrt{\frac{2064.4}{10-1}}=\sqrt{229.38}=\mathbf{15.15}\text{ g}$$

**IQR:** $Q_1$ at 2.75 → $7+0.75(12)=16$. $Q_3$ at 8.25 → $30+0.25(10)=32.5$. IQR $=\mathbf{16.5}$.

**Fences:** $16-24.75=-8.75$ and $32.5+24.75=57.25$. **No outliers**, but 56 is very close to the upper fence.

**(b)** A typical sandwich has about 24 to 25 g of fat. The mean is a little above the median: slight right skew. The spread is large: $s=15.15$ is 60% of the mean. The same kind of food can have 4 g or 56 g. So nutrition is **not consistent** between chains. They should standardise portions and recipes, and show the fat content.

</div></details>

**Q6. (July 2024, Q1, 3 marks)** Following is the statistical summary of some data set

| | HHV | WBN | BNC | HBCN |
|---|---|---|---|---|
| Count | 908 | 900 | 867 | 908 |
| Mean | 150 | 65 | 150 | 68 |
| S.D | 10 | 5 | 8 | 4 |
| 25% | 90 | 25 | 90 | 30 |
| 50% | 120 | 65 | 125 | 60 |
| 75% | 130 | 70 | 135 | 63 |
| Minimum | 30 | 15 | 75 | 30 |
| Maximum | 160 | 75 | 180 | 90 |

Write at least three inferences based on the above summary which helps in understanding the data

<details class="ans"><summary>Show answer</summary><div>

**1. Consistency, CV $=\frac{\text{S.D}}{\text{mean}}\times100$.** HHV 6.7%, WBN 7.7%, BNC 5.3%, HBCN 5.9%. **BNC is the most consistent.**

**2. Skew, mean against median.** HHV 150 > 120, BNC 150 > 125, HBCN 68 > 60: positive skew. WBN 65 = 65: symmetric.

**3. Outliers, fences.**

| | IQR | Fences | Min, Max | Result |
|---|---|---|---|---|
| HHV | 40 | 30 to 190 | 30, 160 | 30 is exactly on the fence |
| WBN | 45 | −42.5 to 137.5 | 15, 75 | none |
| BNC | 45 | 22.5 to 202.5 | 75, 180 | none |
| HBCN | 33 | −19.5 to 112.5 | 30, 90 | none |

**4. Missing data.** The counts differ. If there are 908 rows, WBN misses 8 values and BNC misses 41. Fill or remove them before modelling.

</div></details>

### 2. Probability (Topic 2)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **At least one** | $A\cup B$. Everything inside the circles. |
| **Exactly one** | Only $A$ + only $B$. Not the overlap. |
| **Neither** | Outside all circles. $1-P(A\cup B)$. |
| **Mutually exclusive** | Cannot happen together. $P(A\cap B)=0$. |
| **Independent** | One does not change the other. $P(A\cap B)=P(A)P(B)$. |

**Q7. (June 2026 Set 1, Q2, 6 marks)** The National Testing Agency (NTA) conducted a post-examination analysis of 600 NEET 2025 aspirants to study subject-wise performance in Physics (P), Chemistry (C), and Biology (B). The following information was obtained:

$|P|=380$

$|C|=260$

$|B|=420$

$|P\cap C|=150$

$|P\cap B|=250$

$|C\cap B|=180$

Assume that every student qualified in at least one subject.

Answer the following:

a) Determine the number and probability of students who qualified in all three subjects. [1 Mark]

b) Determine the probability that a randomly selected student qualified in exactly two subjects. [1 Mark]

c) Determine the probability that a student qualified in Physics but not Biology. [1 Mark]

d) Determine the probability that a student qualified in only Biology. [1 Mark]

e) Determine the probability that a student qualified in Physics or Biology but not Chemistry. [1 Mark]

f) Based on your calculations, comment on the overall overlap among the three subjects and its implications for student performance patterns. [1 Mark]

<details class="ans"><summary>Show answer</summary><div>

**(a) All three.** Let it be $x$.

$$|P\cup C\cup B|=(380+260+420)-(150+250+180)+x$$

$$600=1060-580+x\ \Rightarrow\ x=\mathbf{120},\qquad P=\frac{120}{600}=\mathbf{0.20}$$

**Fill the diagram, from the centre outwards.**

- Only $P$ and $C$: $150-120=30$
- Only $P$ and $B$: $250-120=130$
- Only $C$ and $B$: $180-120=60$
- Only $P$: $380-(30+130+120)=100$
- Only $C$: $260-(30+60+120)=50$
- Only $B$: $420-(130+60+120)=110$

{{venn3: 100,50,110,30,130,60,120,0 | Physics, Chemistry, Biology | Check: all parts add to 600 }}

**(b) Exactly two:** $30+130+60=220$. $P=220/600=\mathbf{0.367}$

**(c) Physics but not Biology:** $380-250=130$ (or $100+30$). $P=130/600=\mathbf{0.217}$

**(d) Only Biology:** $110/600=\mathbf{0.183}$

**(e) Physics or Biology but not Chemistry:** $100+130+110=340$. $P=340/600=\mathbf{0.567}$

**(f) Comment:** $220+120=340$ students, 56.7%, qualified in two or more subjects. The biggest pair is Physics with Biology (250). The overlap is strong, so students who do well in one subject often do well in another. Chemistry is the weakest: the smallest total (260), and only 50 students qualified in it alone. It needs more support.

</div></details>

**Q8. (June 2026 Set 2, Q2, 5 marks)** A digital marketing company is evaluating the effectiveness of two customer engagement channels: Email Campaigns (E) and Social Media Campaigns (S). During a promotional event, data was collected from 500 customers. The analysis revealed the following:

- 220 customers responded to the Email Campaign (E)
- 180 customers responded to the Social Media Campaign (S)
- 80 customers responded to both campaigns
- Every customer responded to at least one of the two campaigns.

Answer the following:

a) Determine the probability that a randomly selected customer responded to both Email and Social Media campaigns. [1 Mark]

b) Determine the probability that a customer responded only to the Social Media campaign. [1 Mark]

c) Determine the probability that a customer responded to the Email campaign given that the customer responded to the Social Media campaign. [1 Mark]

d) Determine the probability that a customer responded to exactly one campaign. [1 Mark]

e) A marketing analyst claims that customer engagement is primarily driven by a single communication channel rather than a combination of channels. Based on your calculations, comment on the validity of this claim and discuss the implications for future marketing strategy. [1 Mark]

<details class="ans"><summary>Show answer</summary><div>

{{venn: 140,80,100,180 | Email (220), Social (180) | 500 customers }}

Only E $=220-80=140$. Only S $=180-80=100$.

**(a)** $80/500=\mathbf{0.16}$

**(b)** $100/500=\mathbf{0.20}$

**(c)** $P(E\mid S)=\dfrac{P(E\cap S)}{P(S)}=\dfrac{80}{180}=\mathbf{0.444}$

**(d)** $\dfrac{140+100}{500}=\dfrac{240}{500}=\mathbf{0.48}$

**(e)** Among the 320 who responded, 240 (75%) used one channel and 80 (25%) used both. So the claim is **mostly right**: a single channel is the main driver. But 44% of the Social responders also responded to Email, so the combination is not useless. Strategy: keep Email as the main channel, and send Email to Social users too.

**Write this assumption:** $220+180-80=320$, but the question says all 500 responded to at least one. The two statements do not agree. I use 500 as the total, because it is the number of customers in the data. (With 320 as the total, the answers would be 0.25, 0.3125, 0.444 and 0.75.)

</div></details>

**Q9. (December 2025, Q6, 5 marks)** A meteorological department is analyzing the probabilities of three independent weather alerts being issued on a given day in a region: [5 marks]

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

<details class="ans"><summary>Show answer</summary><div>

**(c) first, because it is the easiest.** $P(\text{at least one})=1-\frac14=\mathbf{\frac34}$

**(a)** Let $P(A)=P(B)=P(C)=p$.

$$\frac34=3p-3\cdot\frac18+\frac1{16}\ \Rightarrow\ 3p=\frac{12}{16}+\frac6{16}-\frac1{16}=\frac{17}{16}\ \Rightarrow\ p=\mathbf{\frac{17}{48}}=0.354$$

**(b)** Exactly two $=$ (sum of pairs) $-3\times$ (all three) $=\frac38-\frac3{16}=\mathbf{\frac3{16}}=0.1875$

**(d)** Exactly one $=$ at least one − exactly two − all three $=\frac{12}{16}-\frac3{16}-\frac1{16}=\frac8{16}=\mathbf{\frac12}$

**Check:** $\frac14+\frac12+\frac3{16}+\frac1{16}=1$ ✓

**Note:** the question calls the alerts "independent". With $p=\frac{17}{48}$ all three together would then be $p^3=0.044$, not $\frac1{16}=0.0625$. Do not multiply. Use the given intersections.

</div></details>

**Q10. (January 2024, Q1b, 4 marks)** Validate the statement "Mutually exclusive events are always independent". Validate with logic and examples in support.

<details class="ans"><summary>Show answer</summary><div>

**The statement is false.**

| | Mutually exclusive | Independent |
|---|---|---|
| Definition | cannot happen together | one does not change the other's probability |
| Formula | $P(A\cap B)=0$ | $P(A\cap B)=P(A)\,P(B)$ |

**Logic.** Let $P(A)>0$ and $P(B)>0$. If they are mutually exclusive, $P(A\cap B)=0$. If they were also independent, $P(A\cap B)=P(A)P(B)>0$. Both cannot be true. So they are **dependent**: once $A$ happens, $P(B\mid A)=0\ne P(B)$.

**Example 1 (exclusive, not independent).** One coin toss: $A$ = head, $B$ = tail. $P(A\cap B)=0$, but $P(A)P(B)=\frac14$.

**Example 2 (independent, not exclusive).** Two coin tosses: $A$ = first is head, $B$ = second is head. $P(A\cap B)=\frac14=\frac12\times\frac12$. Both can happen together.

**The only exception:** when one of the events is impossible, $P(A)=0$.

</div></details>

**Q11. (July 2024, Q2, 4 marks)** Let A and B are two independent events with probabilities 0.35 and 0.30 respectively. Then validate the following statements and justify

a) $P(A\cup B)=0$ as they are independent

b) $P(A\cap B)=0$ as they are mutually exclusive

c) Find $P(A^c\cap B^c)$ (where $A^c$ indicates the compliment of event A)

<details class="ans"><summary>Show answer</summary><div>

Independent, so $P(A\cap B)=0.35\times0.30=\mathbf{0.105}$.

**(a) Incorrect.** $P(A\cup B)=0.35+0.30-0.105=\mathbf{0.545}$, not 0.

**(b) Incorrect.** $P(A\cap B)=0.105\ne0$. They can happen together, so they are not mutually exclusive.

**(c)** If $A,B$ are independent, $A^c,B^c$ are independent too: $(1-0.35)(1-0.30)=0.65\times0.70=\mathbf{0.455}$.

**Check:** neither $=1-P(A\cup B)=1-0.545=0.455$ ✓

</div></details>

### 3. Conditional and total probability (Topic 3)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **$P(A\mid B)$, "given"** | $B$ already happened. $B$ is the new total. |
| **Partition** | Groups that do not overlap and cover everything. |
| **Total probability** | (group share × group rate), added for all groups. |

**Q12. (June 2026 Set 1, Q1b, 2 marks)** b) In a e-coding competition, participant A has a 50% chance of completing the final challenge. If A fails to complete the challenge, participant B wins with probability 0.85. If A completes the challenge, participant B wins with probability 0.25. Determine the probability that participant B wins the competition. [2 Marks]

<details class="ans"><summary>Show answer</summary><div>

Let $C$ = A completes. $P(C)=0.5$, $P(C^c)=0.5$.

{{tree: A completes,0.5,0.25,0.125 ; A fails,0.5,0.85,0.425 | B wins }}

$$P(B)=P(C)P(B\mid C)+P(C^c)P(B\mid C^c)=0.5(0.25)+0.5(0.85)=0.125+0.425=\mathbf{0.55}$$

B wins with a chance of 55%.

</div></details>

**Q13. (March 2026, Q2, 5 marks)** A company is launching a new product and wants to estimate the probability of a customer buying it based on their age and income level. A sample of 1000 potential customers is collected.

The age distribution is as follows: 300 customers are between 18–25 years, 400 customers are between 26–35 years, 300 customers are above 35 years.

The income distribution is: 200 customers have low income (< ₹30,000), 500 customers have medium income (₹30,000–₹60,000), 300 customers have high income (> ₹60,000).

Assume that age group and income are independent and each customer belongs to exactly one age group and one income group. The conditional probabilities $P(B\mid A_i\cap I_j)$ for all age–income combinations are given in the following table:

| Income \ Age group | 18 - 25 | 26 – 35 | Above 35 |
|---|---|---|---|
| Low | 0.2 | 0.25 | 0.3 |
| Medium | 0.25 | 0.3 | 0.35 |
| High | 0.3 | 0.35 | 0.4 |

(a) Using the Law of Total Probability, compute the overall probability that a randomly selected customer buys the product. [3M]

(b) If a randomly selected customer has bought the product, what is the probability that the customer belongs to the age group above 35 and has high income? [2M]

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Shares.** Age: 0.3, 0.4, 0.3. Income: 0.2, 0.5, 0.3. Independent, so $P(A_i\cap I_j)=P(A_i)P(I_j)$.

**Step 2:** each cell = age share × income share × buying probability.

| | 18–25 | 26–35 | Above 35 | Row sum |
|---|---|---|---|---|
| Low | $0.06(0.20)=0.0120$ | $0.08(0.25)=0.0200$ | $0.06(0.30)=0.0180$ | 0.0500 |
| Medium | $0.15(0.25)=0.0375$ | $0.20(0.30)=0.0600$ | $0.15(0.35)=0.0525$ | 0.1500 |
| High | $0.09(0.30)=0.0270$ | $0.12(0.35)=0.0420$ | $0.09(0.40)=\mathbf{0.0360}$ | 0.1050 |

**(a)** $P(B)=0.05+0.15+0.105=\mathbf{0.305}$. About 305 of 1000 customers will buy.

**(b) Bayes:**

$$P(\text{above 35}\cap\text{high}\mid B)=\frac{0.036}{0.305}=\mathbf{0.118}$$

This group buys most often (40%), but it is only 9% of the customers, so it gives only 11.8% of the buyers.

</div></details>

**Q14. (January 2025, Q2, 5 marks)** A study on ethics in the workplace by the Ethics Resource Center and Kronos, Inc., revealed that 35% of employees admit to keeping quiet when they see co-worker misconduct. Suppose 75% of employees who admit to keeping quiet when they see co-worker misconduct call in sick when they are well. In addition, suppose that 40% of the employees who call in sick when they are well admit to keeping quiet when they see co-worker misconduct. If an employee is randomly selected, determine the following probabilities:

a. The employee calls in sick when well and admits to keeping quiet when seeing co-worker misconduct.

b. The employee admits to keeping quiet when seeing co-worker misconduct or calls in sick when well.

c. Given that the employee calls in sick when well, he or she does not keep quiet when seeing co-worker misconduct.

d. The employee neither keeps quiet when seeing co-worker misconduct nor calls in sick when well.

e. The employee admits to keeping quiet when seeing co-worker misconduct and does not call in sick when well. [5 Marks]

<details class="ans"><summary>Show answer</summary><div>

Let $Q$ = quiet, $S$ = sick. **Given:** $P(Q)=0.35$, $P(S\mid Q)=0.75$, $P(Q\mid S)=0.40$. The last two are conditional ("of those who").

**(a)** $P(Q\cap S)=P(Q)P(S\mid Q)=0.35\times0.75=\mathbf{0.2625}$

**Find $P(S)$.** $P(Q\mid S)=\dfrac{P(Q\cap S)}{P(S)}$, so $P(S)=\dfrac{0.2625}{0.40}=0.65625$

**(b)** $0.35+0.65625-0.2625=\mathbf{0.74375}$

**(c)** $P(Q^c\mid S)=1-0.40=\mathbf{0.60}$

**(d)** $1-0.74375=\mathbf{0.25625}$

**(e)** $P(Q)-P(Q\cap S)=0.35-0.2625=\mathbf{0.0875}$

</div></details>

**Q15. (July 2024, Q3, 4 marks)** Consider the following probabilities of three events A,B and C:

$P(A)=0.50$, $P(B)=0.55$, $P(C)=0.45$, $P(A\cap B)=0.20$, $P(B\cap C)=0.20$, $P(A\cap C)=0.15$ and $P(A\cap B\cap C)=0.05$

Find the following

a) $P(A\mid A\cup B)$

b) $P(B\mid A\cap B)$

c) $P(A\cap B\mid A\cup B)$

d) $P(A\cup B\mid A\cap B\cap C)$

<details class="ans"><summary>Show answer</summary><div>

$P(A\cup B)=0.50+0.55-0.20=0.85$

**(a)** All of $A$ is inside $A\cup B$: $\dfrac{0.50}{0.85}=\mathbf{0.588}$

**(b)** If both $A$ and $B$ happened, then $B$ happened: $\dfrac{P(A\cap B)}{P(A\cap B)}=\mathbf1$

**(c)** $A\cap B$ is inside $A\cup B$: $\dfrac{0.20}{0.85}=\mathbf{0.235}$

**(d)** If all three happened, then "$A$ or $B$" happened: $\mathbf1$

($P(C)$, $P(B\cap C)$ and $P(A\cap C)$ are not needed here. They are extra numbers.)

</div></details>

### 4. Bayes' theorem and Naïve Bayes (Topic 4)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Prior** | The chance of a cause before we see anything. |
| **Likelihood** | The chance of what we saw, if that cause is true. |
| **Posterior** | The chance of the cause after we saw it. |
| **Naïve** | Pretend the features do not affect each other inside a class. |
| **Laplace smoothing** | Add 1 to each count so that no probability is 0. |

**Q16. (June 2026 Set 1, Q6a, 3 marks)** a) A bank uses an automated system to flag potentially fraudulent transactions. From historical data, 2% of all transactions are fraudulent. If a transaction is fraudulent, the system correctly flags it 90% of the time. If a transaction is not fraudulent, the system incorrectly flags it as suspicious 5% of the time. One day, a customer's transaction is flagged as suspicious. [3 Marks]

(i) Compute the probability that the flagged transaction is actually fraudulent.

(ii) Comment on whether the system's flag strongly indicates fraud, and discuss implications for customer trust.

<details class="ans"><summary>Show answer</summary><div>

**(i)**

| Cause | Prior | $P(\text{flag}\mid\text{cause})$ | Multiply |
|---|---|---|---|
| Fraud $F$ | 0.02 | 0.90 | 0.018 |
| Genuine | 0.98 | 0.05 | 0.049 |
| | | $P(\text{flag})$ | **0.067** |

$$P(F\mid\text{flag})=\frac{0.018}{0.067}=\mathbf{0.2687}\approx26.9\%$$

**(ii)** Not strong. About 73% of the flagged transactions are genuine, because fraud is rare (2%) and genuine transactions are many. Still, the chance rose from 2% to 27%, so a flag is worth checking.

**Customer trust:** if the bank blocks every flagged payment, 3 of 4 blocked customers did nothing wrong. Use a second step (OTP, SMS, a call) before blocking, and reduce the 5% false alarm rate.

</div></details>

**Q17. (June 2026 Set 2, Q5a, 3 marks)** a) A company produces two types of products: Product A, which makes up 70% of total sales, and Product B, which accounts for 30% of total sales. Due to manufacturing defects, the company has to replace 12% of Product A and 22% of Product B. If a product is chosen randomly, calculate the probability that it will be defective. Also, calculate the probability that a randomly selected defective unit is from Model B. [3 Marks]

<details class="ans"><summary>Show answer</summary><div>

| Product | Share | Defective rate | Multiply |
|---|---|---|---|
| A | 0.70 | 0.12 | 0.084 |
| B | 0.30 | 0.22 | 0.066 |
| | | $P(D)$ | **0.150** |

**Defective:** $P(D)=\mathbf{0.15}$

**From B:** $P(B\mid D)=\dfrac{0.066}{0.150}=\mathbf{0.44}$

B is only 30% of the sales, but it gives 44% of the defects.

</div></details>

**Q18. (June 2026 Set 1, Q5, 5 marks)** A company wants to classify whether a customer will **buy a product (Yes/No)** based on two features: **Age Group** and **Income Level**. Past data is summarized below: [5 Marks]

| Age Group | Income Level | Buy = Yes | Buy = No |
|---|---|---|---|
| Young | Low | 5 | 15 |
| Young | High | 20 | 5 |
| Middle | Low | 10 | 10 |
| Middle | High | 30 | 10 |
| Senior | Low | 3 | 12 |
| Senior | High | 12 | 8 |

A prospective customer belongs to the Middle age group and has a High income level.

Using the Naïve Bayes assumption of conditional independence approach:

a) Compute the prior probabilities of the target classes. [1 Mark]

b) Calculate the likelihood probabilities associated with the customer's attributes. [1 Mark]

c) Determine the posterior probabilities for both classes (Buy = Yes and Buy = No). [2 Marks]

d) Predict whether the customer is likely to purchase the product and interpret the result from a business perspective. [1 Mark]

<details class="ans"><summary>Show answer</summary><div>

**Totals first.** Yes: $5+20+10+30+3+12=80$. No: $15+5+10+10+12+8=60$. All: 140.

**(a)** $P(Y)=80/140=\mathbf{0.571}$, $P(N)=60/140=\mathbf{0.429}$

**(b)**

| | Yes | No |
|---|---|---|
| Middle | $(10+30)/80=\mathbf{0.500}$ | $(10+10)/60=\mathbf{0.333}$ |
| High | $(20+30+12)/80=\mathbf{0.775}$ | $(5+10+8)/60=\mathbf{0.383}$ |

**(c)** Naïve assumption: multiply the two likelihoods.

- Yes: $0.5714\times0.500\times0.775=0.2214$
- No: $0.4286\times0.3333\times0.3833=0.0548$
- Sum: $0.2762$

$$P(Y\mid M,H)=\frac{0.2214}{0.2762}=\mathbf{0.802}\qquad P(N\mid M,H)=\frac{0.0548}{0.2762}=\mathbf{0.198}$$

**(d)** Predict **Buy = Yes**. A Middle age, High income customer buys with a chance of about 80%. The company should target this group with offers.

</div></details>

**Q19. (June 2026 Set 2, Q6, 5 marks)** A mobile app company wants to understand how different types of notifications influence user engagement. The company collected data from previous users, recording the notification type they received and whether they continued using the app afterward.

| Notification Type | User Continued Using App |
|---|---|
| Promo | Yes |
| Update | No |
| Reminder | Yes |
| Promo | Yes |
| Update | Yes |
| Social | No |
| Promo | No |
| Reminder | Yes |
| Social | Yes |
| Update | No |
| Reminder | No |
| Social | No |
| Promo | Yes |

A new user receives a Social notification.

Using the Naïve Bayes classification algorithm, predict whether the user is likely to continue using the app (Yes) or not (No). Show all probability calculations and justify your prediction. [5 Marks]

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Count.** 13 rows.

| Type | Yes | No | Total |
|---|---|---|---|
| Promo | 3 | 1 | 4 |
| Update | 1 | 2 | 3 |
| Reminder | 2 | 1 | 3 |
| **Social** | **1** | **2** | **3** |
| Total | **7** | **6** | **13** |

**Step 2: Priors.** $P(Y)=7/13=0.538$, $P(N)=6/13=0.462$

**Step 3: Likelihoods.** $P(\text{Social}\mid Y)=1/7=0.143$, $P(\text{Social}\mid N)=2/6=0.333$

**Step 4: Scores.** Yes: $\frac7{13}\cdot\frac17=\frac1{13}=0.0769$. No: $\frac6{13}\cdot\frac26=\frac2{13}=0.1538$.

**Step 5: Posteriors.** Sum $=\frac3{13}$. $P(Y\mid\text{Social})=\mathbf{\frac13=0.333}$, $P(N\mid\text{Social})=\mathbf{\frac23=0.667}$

**Prediction: No.** The user will probably not continue. **Justification:** 0.667 > 0.333. Only 1 of the 3 Social users stayed. The company should use Promo or Reminder messages instead. (Only 3 Social rows, so the evidence is small.)

</div></details>

**Q20. (March 2026, Q3, 7 marks)** Consider the following training dataset used for binary classification. Each feature $F_1,F_2,F_3$ can take one of three nominal values: a, b, c.

| F1 | F2 | F3 | Category |
|---|---|---|---|
| a | c | a | + |
| c | a | c | + |
| a | a | c | − |
| b | c | a | − |
| c | c | b | − |

(a) Using the Naïve Bayes classifier with Laplace smoothing with smoothing constant = 1, compute:

1\. The prior probabilities of each class. [1M]

2\. The conditional probabilities required for classification. [3M]

(b) Using the probabilities computed above, determine the posterior probability for each class and classify the following test example:

$$F_1=a,\ F_2=c,\ F_3=b$$

Clearly show all steps of your calculations and state the final predicted class. [3]

<details class="ans"><summary>Show answer</summary><div>

**(a) Priors.** $P(+)=\frac25=0.4$, $P(-)=\frac35=0.6$.

**Conditionals.** $P(\text{value}\mid\text{class})=\dfrac{\text{count}+1}{\text{class rows}+3}$, because each feature has 3 values. The bottom is $2+3=5$ for +, and $3+3=6$ for −.

| | + : a | + : b | + : c | − : a | − : b | − : c |
|---|---|---|---|---|---|---|
| $F_1$ | $\mathbf{2/5}$ | $1/5$ | $2/5$ | $\mathbf{2/6}$ | $2/6$ | $2/6$ |
| $F_2$ | $2/5$ | $1/5$ | $\mathbf{2/5}$ | $2/6$ | $1/6$ | $\mathbf{3/6}$ |
| $F_3$ | $2/5$ | $\mathbf{1/5}$ | $2/5$ | $2/6$ | $\mathbf{2/6}$ | $2/6$ |

**Check:** in each class, a row adds to 1 ($\frac25+\frac15+\frac25=1$ ✓). The bold ones are needed.

**(b) Scores.**

$$+:\ 0.4\times\frac25\times\frac25\times\frac15=0.0128\qquad-:\ 0.6\times\frac26\times\frac36\times\frac26=0.0333$$

**Posteriors.** Sum $=0.0461$.

$$P(+\mid x)=\frac{0.0128}{0.0461}=\mathbf{0.277}\qquad P(-\mid x)=\frac{0.0333}{0.0461}=\mathbf{0.723}$$

**Predicted class: −.**

</div></details>

**Q21. (December 2025, Q2, 5 marks)** A school wants to build a simple system to classify student messages as "Urgent" or "Not Urgent" using the Naïve Bayes classifier. Here is a small sample dataset: [5 marks]

| Message ID | Words in Message | Label |
|---|---|---|
| 1 | assignment due tomorrow please help | Urgent |
| 2 | lunch plans today? | Not Urgent |
| 3 | exam rescheduled urgent attention | Urgent |
| 4 | thanks for the notes | Not Urgent |

New Message to Classify: "assignment urgent" Using Naïve Bayes with Laplace smoothing ($\alpha=1$), classify this message as Urgent or Not Urgent. Show brief working.

<details class="ans"><summary>Show answer</summary><div>

**Step 1: Vocabulary.** assignment, due, tomorrow, please, help, lunch, plans, today, exam, rescheduled, urgent, attention, thanks, for, the, notes. $V=\mathbf{16}$.

**Step 2: Words per class.** Urgent: $5+4=9$. Not Urgent: $3+4=7$.

**Step 3: Priors.** 2 of 4 each: $0.5$ and $0.5$.

**Step 4: Likelihoods.**

| Word | Urgent | Not Urgent |
|---|---|---|
| assignment | $\frac{1+1}{9+16}=\frac2{25}$ | $\frac{0+1}{7+16}=\frac1{23}$ |
| urgent | $\frac{1+1}{9+16}=\frac2{25}$ | $\frac{0+1}{7+16}=\frac1{23}$ |

**Step 5: Scores.** Urgent: $0.5\times\frac2{25}\times\frac2{25}=\mathbf{0.0032}$. Not Urgent: $0.5\times\frac1{23}\times\frac1{23}=\mathbf{0.000945}$.

**Answer: Urgent.** (Posterior $0.0032/0.004145=0.77$.)

</div></details>

**Q22. (June 2025, Q2, 5 marks)** You are given a very small dataset of text messages, and your task is to determine whether a new message is spam or not spam (ham) using Naive Bayes.

| Message | Label |
|---|---|
| Win money | Spam |
| Free prize | Spam |
| See you soon | Ham |
| Call me now | Ham |

Test the new message "Win free money" by using the Naive Bayes to classify as Spam or Ham. [5 Marks]

<details class="ans"><summary>Show answer</summary><div>

**Counts:** Spam has 4 words, Ham has 6. All are different, so $V=10$. Priors: 0.5 each.

**Smoothing is needed**, because win, free and money never appear in Ham.

| Word | Spam ($4+10=14$) | Ham ($6+10=16$) |
|---|---|---|
| win | $2/14$ | $1/16$ |
| free | $2/14$ | $1/16$ |
| money | $2/14$ | $1/16$ |

- Spam: $0.5\times\left(\frac2{14}\right)^3=0.5\times0.002915=\mathbf{0.001458}$
- Ham: $0.5\times\left(\frac1{16}\right)^3=0.5\times0.000244=\mathbf{0.000122}$

**Answer: Spam**, about 12 times more likely.

</div></details>

**Q23. (June 2025, Q4, 5 marks)** A suspect's DNA matches a sample found at a crime scene. The chance of a random person matching the DNA is 1 in 1,000,000.

There are 5,000,000 people in the region.

Assuming the crime was committed by someone in the region, what's the probability the suspect is guilty based on the DNA match alone?

<details class="ans"><summary>Show answer</summary><div>

**Prior:** $P(G)=\dfrac1{5{,}000{,}000}$. **Likelihoods:** $P(M\mid G)=1$, $P(M\mid G^c)=\dfrac1{1{,}000{,}000}$.

| | Prior | Likelihood | Multiply |
|---|---|---|---|
| Guilty | $2\times10^{-7}$ | 1 | $2\times10^{-7}$ |
| Not guilty | $\approx1$ | $10^{-6}$ | $10\times10^{-7}$ |

$$P(G\mid M)=\frac{2}{2+10}=\frac16=\mathbf{0.167}$$

**Meaning:** in 5 million people, about 5 innocent people also match by chance. The guilty one makes 6. So the match alone gives only 1 in 6. More evidence is needed.

</div></details>

**Q24. (July 2024 makeup, Q3, 8 marks)**

| Vehicle | Credit card/Debit card | Travel | Employment |
|---|---|---|---|
| BMW | Credit card | Flight | Business |
| Scooter | Debit card | Bus | Salaried |
| Bicycle | None | Local train | Business |
| Verna | Credit card | Vande Bharat | Salaried |
| Scooter | Credit card | Flight | Salaried |
| Auto | None | Bus | Business |
| BMW | Debit card | Vande Bharat | Salaried |
| No | No | Bus | Salaried |

Based on the data is it possible to find whether the following is salaried or business person. If possible find with the help of suitable theorem / algorithm. Show the working, mention assumptions if any.

"Vehicle = scooter; Credit Card = yes, Travel = Bus"

<details class="ans"><summary>Show answer</summary><div>

**Method:** Naïve Bayes. **Assumption:** vehicle, card and travel are independent once the employment type is known.

**Priors:** Salaried 5 of 8, Business 3 of 8.

| | Salaried (5) | Business (3) |
|---|---|---|
| Scooter | $2/5$ | $0/3$ |
| Credit card | $2/5$ | $1/3$ |
| Bus | $2/5$ | $1/3$ |

- Salaried: $\frac58\times\frac25\times\frac25\times\frac25=\mathbf{0.04}$
- Business: $\frac38\times0\times\frac13\times\frac13=\mathbf{0}$

**Answer: Salaried.**

**With Laplace smoothing** (so that no value is 0). Different values: vehicle 6, card 3 (credit, debit, none), travel 4.

- Salaried: $\frac58\times\frac{3}{11}\times\frac38\times\frac39=0.0213$
- Business: $\frac38\times\frac19\times\frac26\times\frac27=0.0040$

Still **Salaried**, with a posterior of $0.0213/0.0253=0.84$.

</div></details>

### 5. Random variables (Topic 5)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **pmf** | A list of values with their probabilities. They add to 1. |
| **pdf** | A curve. Area = probability. The total area is 1. |
| **CDF $F(x)$** | The probability up to $x$. |
| **Marginal** | The distribution of one variable alone: the row or column totals. |
| **$E(X)$** | The long-run average. |

**Q25. (June 2026 Set 1, Q4, 5 marks)** The lifetime (in years) of a certain type of battery is modelled by the probability density function: [5 Marks]

$$f(x)=\begin{cases}\dfrac x{50},&0\le x\le10\\[4pt]0,&\text{otherwise}\end{cases}$$

i. Is f(x) a valid probability density function?

ii. Find the probability that a battery lasts more than 8 years.

iii. Find the expected lifetime E(X).

iv. Find the variance of X.

v. Interpret the results in terms of product reliability.

<details class="ans"><summary>Show answer</summary><div>

**(i)** $f(x)\ge0$ for $0\le x\le10$ ✓ $\displaystyle\int_0^{10}\frac x{50}dx=\left[\frac{x^2}{100}\right]_0^{10}=1$ ✓ **Valid.**

**(ii)** $\displaystyle P(X>8)=\left[\frac{x^2}{100}\right]_8^{10}=\frac{100-64}{100}=\mathbf{0.36}$

**(iii)** $\displaystyle E(X)=\int_0^{10}\frac{x^2}{50}dx=\left[\frac{x^3}{150}\right]_0^{10}=\frac{1000}{150}=\mathbf{6.67}$ years

**(iv)** $\displaystyle E(X^2)=\int_0^{10}\frac{x^3}{50}dx=\left[\frac{x^4}{200}\right]_0^{10}=\frac{10000}{200}=50$

$$Var(X)=50-\left(\frac{20}3\right)^2=50-44.44=\mathbf{5.56}\text{ years}^2,\qquad\sigma=2.36\text{ years}$$

**(v)** On average a battery lasts about 6.7 years, and 36% last more than 8 years. That is good. But $\sigma=2.36$ years is large, so lifetimes vary a lot. Also $P(X<3)=\frac9{100}=9\%$ fail within 3 years. A 3-year warranty would mean about 9% replacements.

</div></details>

**Q26. (June 2026 Set 2, Q4, 5 marks)** Let **X** be a continuous random variable representing the time (in hours) a machine operates before needing maintenance. The probability density function is given by

$$f(x)=\begin{cases}\dfrac x8,&0\le x\le4,\\[4pt]0,&\text{otherwise.}\end{cases}$$

Answer the following questions: [5 Marks]

a) Show that $f(x)$ is a valid probability density function.

b) Find the probability that the machine operates between 1 and 3 hours, i.e., find $P(1\le X\le3)$.

c) Find the mean operating time E(X).

d) Find the variance of X, denoted by Var(X).

<details class="ans"><summary>Show answer</summary><div>

**(a)** $\frac x8\ge0$ on 0 to 4 ✓ $\displaystyle\int_0^4\frac x8dx=\left[\frac{x^2}{16}\right]_0^4=\frac{16}{16}=1$ ✓

**(b)** $\displaystyle\left[\frac{x^2}{16}\right]_1^3=\frac{9-1}{16}=\mathbf{0.5}$

**(c)** $\displaystyle E(X)=\int_0^4\frac{x^2}8dx=\left[\frac{x^3}{24}\right]_0^4=\frac{64}{24}=\mathbf{\frac83=2.67}$ hours

**(d)** $\displaystyle E(X^2)=\int_0^4\frac{x^3}8dx=\left[\frac{x^4}{32}\right]_0^4=8$

$$Var(X)=8-\left(\frac83\right)^2=8-\frac{64}9=\mathbf{\frac89=0.889}$$

The machine needs maintenance after about 2.7 hours on average, give or take $\sqrt{0.889}=0.94$ hours.

</div></details>

**Q27. (June 2026 Set 2, Q3b, 3 marks)** b) Consider the joint probability distribution of two discrete random variables, **X** and **Y**, where **X** represents the number of hours spent studying for an exam and **Y** represents the score achieved on the exam. The joint probability distribution is given in the table below, where **X** values are shown in rows and **Y** values are shown in columns. [3 Marks]

| X \ Y | 60 | 70 | 80 | 90 |
|---|---|---|---|---|
| 1 | 0.05 | 0.10 | 0.00 | 0.00 |
| 2 | 0.10 | 0.20 | 0.15 | 0.00 |
| 3 | 0.00 | 0.10 | 0.20 | 0.1 |

Using the above joint probability distribution, calculate

i. $P(X>2,\ Y<80)$.

ii. Find the conditional probability $P(Y\ge70\mid X=2)$.

<details class="ans"><summary>Show answer</summary><div>

**(i)** $X>2$ → only $X=3$. $Y<80$ → 60 and 70.

$$P=0.00+0.10=\mathbf{0.10}$$

**(ii)** First the row total: $P(X=2)=0.10+0.20+0.15+0.00=0.45$.

$$P(Y\ge70\mid X=2)=\frac{P(X=2,\ Y\ge70)}{P(X=2)}=\frac{0.20+0.15+0.00}{0.45}=\frac{0.35}{0.45}=\mathbf{0.778}$$

A student who studies 2 hours scores 70 or more with a chance of about 78%.

</div></details>

**Q28. (March 2026, Q4, 7 marks)** Let $X$ be a continuous random variable with probability density function:

$$f(x)=\begin{cases}6x^5,&0\le x\le1\\0,&\text{otherwise}\end{cases}$$

(a) Verify that $f(x)$ is a valid probability density function. [1M]

(b) Find the mean $\mu=E[X]$. [2M]

(c) Find the standard deviation of $X$. [2M]

(d) Find the probability $P\left(\frac12<X<\frac32\right)$. [2M]

<details class="ans"><summary>Show answer</summary><div>

**(a)** $6x^5\ge0$ ✓ $\displaystyle\int_0^16x^5dx=[x^6]_0^1=1$ ✓

**(b)** $\displaystyle\mu=\int_0^16x^6dx=\frac67=\mathbf{0.857}$

**(c)** $\displaystyle E(X^2)=\int_0^16x^7dx=\frac68=0.75$

$$Var(X)=\frac34-\frac{36}{49}=\frac{147-144}{196}=\frac3{196}=0.0153,\qquad\sigma=\sqrt{0.0153}=\mathbf{0.124}$$

**(d)** The density is 0 after 1. So integrate only from $\frac12$ to 1:

$$P=[x^6]_{1/2}^1=1-\frac1{64}=\mathbf{\frac{63}{64}=0.984}$$

</div></details>

**Q29. (March 2026, Q5, 5 marks)** Let $X$ and $Y$ be two discrete random variables with joint probability mass function given below:

| Y \ X | 0 | 1 | 2 |
|---|---|---|---|
| 0 | 0.1 | 0.05 | 0.05 |
| 1 | 0.15 | 0.2 | 0.1 |
| 2 | 0.1 | 0.15 | 0.1 |

(a) Find the marginal probability distributions of $X$ and $Y$. [1M]

(b) Compute: $P(X\le1,\ Y\ge1)$ [1M]

(d) Determine whether $X$ and $Y$ are independent random variables. Justify your answer. [2M]

(e) Find $E[X]$, $E[Y]$, and $E[XY]$. [1M]

<details class="ans"><summary>Show answer</summary><div>

**(a)** Column totals give $X$, row totals give $Y$.

| $x$ | 0 | 1 | 2 | | $y$ | 0 | 1 | 2 |
|---|---|---|---|---|---|---|---|---|
| $p(x)$ | **0.35** | **0.40** | **0.25** | | $p(y)$ | **0.20** | **0.45** | **0.35** |

**(b)** $X=0,1$ and $Y=1,2$: $0.15+0.2+0.1+0.15=\mathbf{0.60}$

**(d)** Check the cell $(0,0)$: $p(X=0)\,p(Y=0)=0.35\times0.20=0.07$, but the table says $0.1$. **Not independent.**

**(e)**

- $E(X)=0(0.35)+1(0.40)+2(0.25)=\mathbf{0.90}$
- $E(Y)=0(0.20)+1(0.45)+2(0.35)=\mathbf{1.15}$
- $E(XY)=1\cdot1(0.2)+2\cdot1(0.1)+1\cdot2(0.15)+2\cdot2(0.1)=0.2+0.2+0.3+0.4=\mathbf{1.10}$

$E(X)E(Y)=1.035\ne1.10$, which also shows they are not independent.

</div></details>

**Q30. (January 2026, Q4, 5 marks)** A cybersecurity operations team models joint behaviour of two discrete metrics during night shifts:

Let X = number of servers compromised (0, 1, 2, 3),

Y = severity level of the attack (values: -1, 0, 1, 2). where (X,Y) has joint probability mass function $f(x,y)=c(x^2+y+1)$ for $x\in\{0,1,2,3\}$, $y\in\{-1,0,1,2\}$

(Note: The domain includes negative severity — interpreted as "false alarm" or "low-impact probe.")

(a) Find the normalizing constant c [1 mark]

(b) Compute $P(X=1,Y\ge0)$ [1 mark]

(c) Are X and Y independent? Justify using marginal distributions. [1 mark]

(d) Given that at least one server was compromised ($X\ge1$), what is the probability that the attack severity was non-negative ($Y\ge0$)? [2 marks]

<details class="ans"><summary>Show answer</summary><div>

**Make the table of $x^2+y+1$ first** (without $c$).

| $x\backslash y$ | −1 | 0 | 1 | 2 | Row |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 2 | 3 | 6 |
| 1 | 1 | 2 | 3 | 4 | 10 |
| 2 | 4 | 5 | 6 | 7 | 22 |
| 3 | 9 | 10 | 11 | 12 | 42 |
| Column | 14 | 18 | 22 | 26 | **80** |

**(a)** $80c=1$, so $c=\mathbf{\frac1{80}}$

**(b)** $\dfrac{2+3+4}{80}=\mathbf{\dfrac9{80}=0.1125}$

**(c)** $P(X=1)=\frac{10}{80}$, $P(Y=0)=\frac{18}{80}$. Product $=\frac{180}{6400}=0.028$. The cell is $\frac2{80}=0.025$. Not equal: **not independent**.

**(d)** $P(X\ge1)=\dfrac{74}{80}$. $P(X\ge1,Y\ge0)=\dfrac{(2+3+4)+(5+6+7)+(10+11+12)}{80}=\dfrac{60}{80}$.

$$P(Y\ge0\mid X\ge1)=\frac{60}{74}=\frac{30}{37}=\mathbf{0.811}$$

</div></details>

**Q31. (January 2026, Q5, 5 marks)** A data centre monitors the normalized overheating index X (unitless, range: 0 to 3). The cumulative distribution function (CDF) of X is:

$$F(x)=\begin{cases}0,&x\le0\\kx^2,&0<x\le1\\k(2x-1),&1<x\le3\\1,&x>3\end{cases}$$

X=0 means fully cooled; X=3 triggers emergency shutdown.

a) Find the constant k [2 marks]

b) Find the probability that the system is in warning zone (i.e., $1\le X\le2$). [2 marks]

c) Compute the probability density function f(x) [1 mark]

<details class="ans"><summary>Show answer</summary><div>

**(a)** The CDF must reach 1 at $x=3$: $k(2\cdot3-1)=5k=1$, so $k=\mathbf{\frac15}$.

**(b)** $F(2)-F(1)=\frac15(3)-\frac15(1)=\mathbf{\frac25=0.4}$

**(c)** Differentiate each piece:

$$f(x)=\begin{cases}\frac25x&0<x\le1\\[2pt]\frac25&1<x\le3\\[2pt]0&\text{otherwise}\end{cases}$$

**Check:** area $=\frac15+\frac45=1$ ✓

</div></details>

**Q32. (December 2025, Q3a, 3 marks)** a) A random variable X has the following probability function:

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| p(x) | 0 | $k$ | $2k$ | $2k$ | $3k$ | $k^2$ | $2k^2$ | $7k^2+k$ |

i) Find the value of k [1 mark]

ii) Evaluate $P(X<6)$, $P(X\ge6)$ [1 mark]

iii) $P(0<X<5)$ [1 mark]

<details class="ans"><summary>Show answer</summary><div>

**$k$:** add all: $9k+10k^2=1$, so $10k^2+9k-1=0$ and $(10k-1)(k+1)=0$. $k=0.1$ or $-1$. A probability cannot be negative, so $k=\mathbf{0.1}$.

**$P(X<6)$** $=0+0.1+0.2+0.2+0.3+0.01=\mathbf{0.81}$

**$P(X\ge6)$** $=1-0.81=\mathbf{0.19}$. Check: $0.02+0.17=0.19$ ✓

**$P(0<X<5)$** $=0.1+0.2+0.2+0.3=\mathbf{0.80}$

</div></details>

**Q33. (December 2025, Q4, 5 marks)** Let X and Y be continuous random variables with joint probability density function: [5 marks]

$$f(x,y)=\begin{cases}6x^2y&\text{if }0\le x\le1,\ 0\le y\le1\\0&\text{otherwise}\end{cases}$$

i. Verify that f(x,y) is a valid joint PDF.

ii. Find the marginal densities $f_X(x)$ and $f_Y(y)$

iii. Compute P(X<0.5, Y>0.5)

iv. Are X and Y independent? Justify.

v. Compute E[X], E[Y] and E[XY].

<details class="ans"><summary>Show answer</summary><div>

**(i)** $6x^2y\ge0$ ✓ $\displaystyle\int_0^1\!\int_0^16x^2y\,dy\,dx=6\left[\frac{x^3}3\right]_0^1\left[\frac{y^2}2\right]_0^1=6\cdot\frac13\cdot\frac12=1$ ✓

**(ii)** $\displaystyle f_X(x)=\int_0^16x^2y\,dy=6x^2\cdot\frac12=\mathbf{3x^2}$, $\displaystyle f_Y(y)=\int_0^16x^2y\,dx=6y\cdot\frac13=\mathbf{2y}$

**(iii)** $\displaystyle\int_0^{0.5}3x^2dx\times\int_{0.5}^12y\,dy=[x^3]_0^{0.5}\times[y^2]_{0.5}^1=0.125\times0.75=\mathbf{0.09375}$

**(iv)** $f_X(x)f_Y(y)=3x^2\cdot2y=6x^2y=f(x,y)$ for all $x,y$. **Independent.**

**(v)** $\displaystyle E(X)=\int_0^13x^3dx=\mathbf{\frac34}$, $\displaystyle E(Y)=\int_0^12y^2dy=\mathbf{\frac23}$, and because they are independent $E(XY)=\frac34\cdot\frac23=\mathbf{\frac12}$.

</div></details>

**Q34. (June 2025, Q6, 5 marks)** In a machine learning application, the random variable $X$ represents the rating of an item in a recommendation system. The rating can range from 0 to 2, and follows a piecewise probability density function (PDF) defined as:

$$f(x)=\begin{cases}kx^2&0\le x\le1\\k(2-x)&1<x\le2\\0&\text{otherwise}\end{cases}$$

Find a) constant $k$ b) $P\left(\frac12<X<\frac32\right)$ c) $E(X)$

<details class="ans"><summary>Show answer</summary><div>

**(a)** $\displaystyle k\int_0^1x^2dx+k\int_1^2(2-x)dx=k\left(\frac13+\frac12\right)=\frac{5k}6=1$, so $k=\mathbf{\frac65}$

**(b)** Split at 1.

$$\int_{1/2}^1x^2dx=\frac{1-\frac18}3=\frac7{24}\qquad\int_1^{3/2}(2-x)dx=\left[2x-\frac{x^2}2\right]_1^{3/2}=\frac{15}8-\frac32=\frac38$$

$$P=\frac65\left(\frac7{24}+\frac9{24}\right)=\frac65\cdot\frac23=\mathbf{\frac45=0.8}$$

**(c)**

$$E(X)=\frac65\left(\int_0^1x^3dx+\int_1^2(2x-x^2)dx\right)=\frac65\left(\frac14+\frac23\right)=\frac65\cdot\frac{11}{12}=\mathbf{1.1}$$

</div></details>

**Q35. (2024-25 makeup, Q5, 6 marks)** If the joint probability mass function of two discrete random variables is given below:

| X \ Y | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0 | 0.11 | 0.09 | 0.01 | 0.07 |
| 1 | 0.09 | 0.11 | 0.06 | 0.01 |
| 2 | 0.01 | 0.06 | 0.11 | 0.04 |
| 3 | 0.07 | 0.01 | 0.04 | 0.11 |

(i) Find the marginal probability mass function of X and Y [6 Marks]

(ii) Find the conditional probability of X = 1 given Y = 2

(iii) Find the conditional probability of Y = 1 given X = 1

(iv) Find the Mean and Variance for the marginal distribution of X and Y

<details class="ans"><summary>Show answer</summary><div>

**(i)** Add the rows and the columns. The table is symmetric, so both are the same.

| Value | 0 | 1 | 2 | 3 | Sum |
|---|---|---|---|---|---|
| $p(x)=p(y)$ | **0.28** | **0.27** | **0.22** | **0.23** | 1.00 ✓ |

**(ii)** $\dfrac{0.06}{0.22}=\mathbf{0.273}$

**(iii)** $\dfrac{0.11}{0.27}=\mathbf{0.407}$

**(iv)** $E(X)=0+0.27+0.44+0.69=\mathbf{1.40}$

$E(X^2)=0.27+4(0.22)+9(0.23)=0.27+0.88+2.07=3.22$

$Var(X)=3.22-1.40^2=3.22-1.96=\mathbf{1.26}$. The same for $Y$.

</div></details>

**Q36. (January 2025, Q4, 5 marks)** a) The discrete random variables $X$ and $Y$ have joint probability mass function [3 Marks]

$$f(x,y)=\begin{cases}cxy&x=1,2,3,\ \ y=1,2\\0&\text{otherwise}\end{cases}$$

i) Find the value of constant $c$.

ii) Find the marginal probability function for $X$ and $Y$.

b) From a lot of 10 items containing 3 defective items, a sample of 4 items is drawn at random. Let the random variable $X$ denote the number of defective items in the sample. Answer the following when the sample is drawn without replacement [2 Marks]

i) Find the probability distribution of $X$.

ii) Find $P(X\le1)$

iii) Find $P(0<X\le2)$

<details class="ans"><summary>Show answer</summary><div>

**(a)** Cells: $c,2c$ for $x=1$; $2c,4c$ for $x=2$; $3c,6c$ for $x=3$. Sum $=18c=1$, so $c=\mathbf{\frac1{18}}$.

$g(x)=cx(1+2)=\frac{3x}{18}=\mathbf{\frac x6}$, $x=1,2,3$. $h(y)=cy(1+2+3)=\frac{6y}{18}=\mathbf{\frac y3}$, $y=1,2$.

**(b)** $P(X=k)=\dfrac{{}^3C_k\;{}^7C_{4-k}}{{}^{10}C_4}$, with ${}^{10}C_4=210$.

| $k$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Ways | 35 | 105 | 63 | 7 |
| $P$ | $\frac16$ | $\frac12$ | $\frac3{10}$ | $\frac1{30}$ |

$P(X\le1)=\frac16+\frac12=\mathbf{\frac23}$. $P(0<X\le2)=\frac12+\frac3{10}=\mathbf{\frac45}$.

</div></details>

**Q37. (February 2024, Q3b, 5 marks)** Consider the following probability distribution.

$$f(x,y)=\frac k2e^{-(x+y)},\quad0<x<\infty,\ 0<y<\infty$$

i) Find k value

ii) Check whether x and y are independent or not.

iii) Find P(0 < x < 2 , 0 < y < 5)

iv) P(0 < x < 2 / 0 < y < 5)

<details class="ans"><summary>Show answer</summary><div>

**(i)** $\displaystyle\frac k2\int_0^\infty e^{-x}dx\int_0^\infty e^{-y}dy=\frac k2\cdot1\cdot1=1$, so $k=\mathbf2$ and $f=e^{-(x+y)}$.

**(ii)** $f_X(x)=e^{-x}$, $f_Y(y)=e^{-y}$. The product is $e^{-(x+y)}=f(x,y)$. **Independent.**

**(iii)** $(1-e^{-2})(1-e^{-5})=0.8647\times0.9933=\mathbf{0.859}$

**(iv)** Independent, so the condition changes nothing: $P(0<x<2)=1-e^{-2}=\mathbf{0.865}$

</div></details>

### 6. Probability distributions (Topic 6)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Binomial** | Count successes in $n$ fixed trials. |
| **Poisson** | Count events when you know only the rate $\lambda$. |
| **Normal** | A bell curve with centre $\mu$ and spread $\sigma$. |
| **$z$** | How many standard deviations from the mean. |
| **Continuity correction** | Move the limit by 0.5 when a normal curve replaces whole numbers. |

**Q38. (June 2026 Set 1, Q3, 4 marks)** a) A manufacturer of AI accelerator chips reports that the probability of a chip being defective is 0.03. A quality control engineer randomly inspects 40 chips from a large shipment.

i) Find the probability that exactly 4 chips are defective. [1 Mark]

ii) Find the probability that between 2 and 5 chips (inclusive) are defective. [2 Marks]

iii) The shipment is flagged for further inspection if the sample contains more than 4 defective chips. Compute the probability that the shipment is flagged. [1 Mark]

<details class="ans"><summary>Show answer</summary><div>

**Binomial:** fixed $n=40$, $p=0.03$ (defective), $q=0.97$.

$$P(X=x)={}^{40}C_x(0.03)^x(0.97)^{40-x}$$

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $P$ | 0.29571 | 0.36583 | 0.22063 | 0.08643 | 0.02473 | 0.00551 |

**(i)** $P(4)=91390\times(0.03)^4\times(0.97)^{36}=\mathbf{0.0247}$

**(ii)** $0.22063+0.08643+0.02473+0.00551=\mathbf{0.3373}$

**(iii)** $P(X>4)=1-(0.29571+0.36583+0.22063+0.08643+0.02473)=1-0.99333=\mathbf{0.0067}$

A flag is rare (0.67%). If it happens, the real defect rate is probably higher than 3%.

**Shortcut to check:** Poisson with $\lambda=np=1.2$ gives 0.026, 0.336 and 0.0077. Close.

</div></details>

**Q39. (June 2026 Set 1, Q6b, 2 marks)** b) An e-commerce company records the delivery times (in days) for its packages. Data analysis shows that delivery times follow a normal distribution with a mean of 5 days and a standard deviation of 1.2 days. [2 Marks]

i. What is the probability that a package is delivered in less than 4 days.

ii. Find the probability that a package is delivered between 4 and 6 days.

<details class="ans"><summary>Show answer</summary><div>

$$z=\frac{4-5}{1.2}=-0.83\qquad z=\frac{6-5}{1.2}=0.83$$

{{norm: -0.83,0.83 | -0.83=4 days;0=5;0.83=6 days | The shaded area is part (ii) }}

**(i)** $P(X<4)=P(Z<-0.83)=\mathbf{0.2033}$

**(ii)** $P(4<X<6)=0.7967-0.2033=\mathbf{0.5934}$

About 1 in 5 packages comes in less than 4 days, and about 59% come within a day of the average.

</div></details>

**Q40. (June 2026 Set 2, Q3a, 2 marks)** a) If 5% of all computers fail the quality inspection, use the Poisson approximation to find the following probabilities for a sample of 120 computers: [2 Marks]

(i) exactly 5 computers fail the inspection,

(ii) At least 3 computers fail the inspection.

<details class="ans"><summary>Show answer</summary><div>

$\lambda=np=120\times0.05=\mathbf6$. $e^{-6}=0.002479$.

**(i)** $P(5)=\dfrac{e^{-6}6^5}{5!}=\dfrac{0.002479\times7776}{120}=\mathbf{0.1606}$

**(ii)** $P(X\ge3)=1-[P(0)+P(1)+P(2)]=1-e^{-6}\left(1+6+\dfrac{36}2\right)=1-0.002479\times25=1-0.0620=\mathbf{0.9380}$

</div></details>

**Q41. (June 2026 Set 2, Q5b, 2 marks)** b) A popular streaming platform observes that 4% of users skip an advertisement within the first 5 seconds. A random sample of 1000 users are selected. Using the normal approximation to binomial distribution, estimate the probability that the number of users who skip the advertisement is: [2 Marks]

(i) between 30 and 50 (inclusive)

(ii) more than 45 users

<details class="ans"><summary>Show answer</summary><div>

$\mu=np=40$, $\sigma=\sqrt{npq}=\sqrt{1000(0.04)(0.96)}=\sqrt{38.4}=6.197$. $np$ and $nq$ are both above 15 ✓

**(i)** Inclusive → wider: 29.5 to 50.5.

$$z=\frac{29.5-40}{6.197}=-1.69,\quad z=\frac{50.5-40}{6.197}=1.69\ \Rightarrow\ 0.9545-0.0455=\mathbf{0.909}$$

**(ii)** More than 45 means 46, 47, …, so start at 45.5.

$$z=\frac{45.5-40}{6.197}=0.89\ \Rightarrow\ 1-0.8133=\mathbf{0.187}$$

</div></details>

**Q42. (March 2026, Q6, 3 marks)** A company produces light bulbs with a probability of defect, p = 0.05. If 15 bulbs are selected randomly, calculate the probability of getting exactly 2 defective bulbs using the binomial distribution formula. Then, assuming n is large and p is small, use the Poisson distribution as an approximation to find the probability of getting exactly 2 defective bulbs, where λ = np. Compare the results from both distributions. [3M]

<details class="ans"><summary>Show answer</summary><div>

**Binomial:** ${}^{15}C_2(0.05)^2(0.95)^{13}=105\times0.0025\times0.5133=\mathbf{0.1348}$

**Poisson:** $\lambda=15\times0.05=0.75$. $\dfrac{e^{-0.75}(0.75)^2}{2!}=\dfrac{0.4724\times0.5625}2=\mathbf{0.1329}$

**Compare:** the difference is 0.0019 (about 1.4%). Poisson is a good approximation because $p$ is small. With a larger $n$ and a smaller $p$ it becomes even closer.

</div></details>

**Q43. (January 2026, Q3, 5 marks)** The final exam scores for ISM are modeled as normally distributed with mean 73 and standard deviation 8. A teaching assistant makes the following claims:

a) Most students scored below 91.

b) Scoring between 65 and 89 puts you in the central majority.

c) Only 5% of students scored above a certain threshold — that's the cut-off for the Dean's List. Using the model:

(i) Verify the first claim: Find P(X < 91). Is it indeed "most"? [2 marks]

(ii) Quantify the second claim: Find P(65 < X < 89) [2 marks]

(iii) Determine the exact cut-off score for the Dean's List. [1 mark]

<details class="ans"><summary>Show answer</summary><div>

**(i)** $z=\dfrac{91-73}8=2.25$. $P(Z<2.25)=\mathbf{0.9878}$. Yes, 98.8% of the students are below 91.

**(ii)** $z=\dfrac{65-73}8=-1$ and $z=\dfrac{89-73}8=2$. $0.9772-0.1587=\mathbf{0.8185}$. So 82% are in this range: the central majority.

**(iii)** Top 5% → 95% to the left → $z=1.645$.

$$x=73+1.645\times8=\mathbf{86.16}$$

{{norm: 1.645, | -1=65;0=73;1.645=86.16 | The top 5% }}

</div></details>

**Q44. (January 2026, Q6a, 3 marks)** a) At Secure Bank, historical data shows that cheque-processing errors (e.g., amount mismatch, signature miss) occur randomly and independently at an average rate of 1.2 errors per 100 cheques processed. On a typical day, the teller processes 250 cheques. Let X = number of errors observed in a day.

(i) Specify the distribution of X, including its parameter. [1 mark]

(ii) Find the probability that at most 2 errors occur in a day. [1 mark]

(iii) What is the probability of observing more than 4 errors? [1 mark]

<details class="ans"><summary>Show answer</summary><div>

**(i)** $\lambda=\dfrac{1.2}{100}\times250=3$. $X\sim\text{Poisson}(3)$.

**(ii)** $e^{-3}\left(1+3+\dfrac92\right)=0.0498\times8.5=\mathbf{0.4232}$

**(iii)** $1-e^{-3}\left(1+3+4.5+4.5+3.375\right)=1-0.0498\times16.375=1-0.8153=\mathbf{0.1847}$

</div></details>

**Q45. (December 2025, Q5, 5 marks)** The inside diameters of washers produced by an automated manufacturing machine are normally distributed. A random sample of 200 washers yields a mean diameter of 0.500 cm and a standard deviation of 0.005 cm. For proper function in an automotive assembly, each washer must have an inside diameter between 0.492 cm and 0.506 cm. Washers outside this range are classified as defective. Assuming the sample estimates accurately reflect the population parameters, [5 marks]

(a) Compute the proportion of washers expected to be defective.

(b) Interpret the result in the context of process capability (no calculation required).

<details class="ans"><summary>Show answer</summary><div>

**(a)** $z=\dfrac{0.492-0.500}{0.005}=-1.6$, $z=\dfrac{0.506-0.500}{0.005}=1.2$

$P(\text{good})=0.8849-0.0548=0.8301$. $P(\text{defective})=1-0.8301=\mathbf{0.1699}$, about **17%**.

{{norm: -1.6,1.2 | -1.6=0.492;0=0.500;1.2=0.506 | The shaded part is good }}

**(b)** 17% is far too high for a machine. The variation is too large for the allowed range. Also the range is not centred: 0.006 above the mean, but 0.008 below. Reduce the variation (service and calibrate the machine), and move the mean to the middle, 0.499 cm.

</div></details>

**Q46. (July 2024 makeup, Q2, 4 marks)** If mean and standard deviation of a binomial distribution are given as 4 and $(2/\sqrt3)$. Then find

a) The probability distribution function

b) Expectation of $X^2$

c) P(6 < X < 9)

<details class="ans"><summary>Show answer</summary><div>

Variance $=\left(\dfrac2{\sqrt3}\right)^2=\dfrac43$.

**(a)** $np=4$ and $npq=\frac43$. Divide: $q=\frac13$, so $p=\frac23$ and $n=4\div\frac23=\mathbf6$.

$$P(X=x)={}^6C_x\left(\frac23\right)^x\left(\frac13\right)^{6-x},\quad x=0,1,\dots,6$$

**(b)** $E(X^2)=Var(X)+[E(X)]^2=\frac43+16=\mathbf{\frac{52}3=17.33}$

**(c)** $X$ can be at most 6. So $P(6<X<9)=\mathbf0$.

</div></details>

**Q47. (January 2024, Q4a, 4 marks)** Consider a random variable X that follows binomial distribution with n = 250 and p = 0.20. Then find the probabilities that

i) X > 180

ii) X = 150

iii) 150 < X < 180

<details class="ans"><summary>Show answer</summary><div>

$np=50$ and $nq=200$, both above 15, so use the normal curve. $\mu=50$, $\sigma=\sqrt{40}=6.32$.

**(i)** More than 180 → from 180.5: $z=\dfrac{180.5-50}{6.32}=20.6$. $P\approx\mathbf0$

**(ii)** 149.5 to 150.5: $z=15.7$ to $15.9$. $P\approx\mathbf0$

**(iii)** 150 and 180 are not included → 150.5 to 179.5: $z=15.9$ to $20.5$. $P\approx\mathbf0$

**Why all 0:** the mean is 50. A value of 150 is almost 16 standard deviations away.

(The official key uses 179.5 in (i), and 149.5 to 180.5 in (iii). The correct limits are above. The final answers are the same.)

</div></details>

**Q48. (February 2024, Q4a, 4 marks)** Marks of students in a University follow normal distribution with mean 45 and standard deviation 5. Then out of 750 students in the university, how many students will have marks

i) Greater than 45

ii) Between 35 and 50

iii) Less than 45

iv) More than 50

<details class="ans"><summary>Show answer</summary><div>

| | $z$ | Probability | × 750 |
|---|---|---|---|
| (i) $X>45$ | $0$ | $0.5$ | **375** |
| (ii) $35<X<50$ | $-2$ to $1$ | $0.8413-0.0228=0.8185$ | **614** |
| (iii) $X<45$ | $0$ | $0.5$ | **375** |
| (iv) $X>50$ | $1$ | $1-0.8413=0.1587$ | **119** |

</div></details>

### 7. Sampling, CLT and confidence intervals (Topic 7)

**What the words mean**

| Word | Simple meaning |
|---|---|
| **Standard error** | The standard deviation of the sample mean, $\sigma/\sqrt n$. |
| **CLT** | For $n\ge30$, sample means follow a normal curve, whatever the population looks like. |
| **Confidence interval** | A range that probably contains the population mean. |
| **Margin of error** | Half the width of that range. |

**Q49. (June 2025, Q1b, 2 marks)** b) The average height of adult males in a certain city is 70 inches, with a standard deviation of 3 inches. If a random sample of 49 adult males is selected, find the probability that the mean height of the sample is between 69 and 71 inches. [2 Marks]

<details class="ans"><summary>Show answer</summary><div>

$n=49\ge30$, so the CLT applies. SE $=\dfrac3{\sqrt{49}}=\dfrac37=0.4286$.

$$z=\frac{69-70}{0.4286}=-2.33\qquad z=\frac{71-70}{0.4286}=2.33$$

$$P(69<\bar x<71)=0.9901-0.0099=\mathbf{0.9802}$$

{{norm: -2.33,2.33 | -2.33=69;0=70;2.33=71 | Sample means of 49 men }}

</div></details>

**Q50. (June 2025, Q3a, 2 marks)** a) A random sample of 49 workers was taken at the company canteen. The average amount of time the workers in the sample stayed in the canteen was 45 minutes with a standard deviation of 14 minutes. With a 0.99 probability, how large of a sample would have to be taken to provide a margin of error of 2.5 minutes or less?

<details class="ans"><summary>Show answer</summary><div>

99% → $z=2.576$. $\sigma\approx s=14$, $E=2.5$.

$$n=\left(\frac{z\sigma}E\right)^2=\left(\frac{2.576\times14}{2.5}\right)^2=(14.426)^2=208.1$$

**Round up: $n=\mathbf{209}$.** (The 45 minutes and the 49 are not needed.)

</div></details>

**Q51. (July 2024, Q8, 3 marks)** It is observed that average amount of time that a customer spends in a super market is 40 minutes with a standard deviation of 5 minutes. Then find the probability of sampling distribution of mean time lies between 35 and 45 minutes where the sample size is 50.

<details class="ans"><summary>Show answer</summary><div>

SE $=\dfrac5{\sqrt{50}}=0.707$. $z=\dfrac{35-40}{0.707}=-7.07$ and $+7.07$.

$P(-7.07<Z<7.07)\approx\mathbf1$. The mean of 50 customers is almost certain to be between 35 and 45.

</div></details>

**Q52. (July 2024 makeup, Q7, 3 marks)** a) Consider a population which follows binomial distribution. Sampling is done with a sample of size 45 and the sample mean is 10 with standard deviation 2. Can we conclude that the sampling distribution of mean also follows binomial distribution? Support your answer.

b) Consider a population which follows binomial distribution. Sampling is done with a sample of size 25 and the sample mean is 10 with standard deviation 2. Can we conclude that the sampling distribution of mean also follows binomial distribution? Support your answer.

c) Consider a population which normal distribution. Sampling is done with a sample of size 9. Then discuss about the distribution that sampling distribution of mean follows.

<details class="ans"><summary>Show answer</summary><div>

**(a) No.** By the CLT, for $n=45\ge30$ the sample mean is approximately **normal**, not binomial. A numerical check, as in the official key: if it were binomial with $n=45$ and mean 10, then $p=\frac{10}{45}=\frac29$ and the standard deviation would be $\sqrt{45\cdot\frac29\cdot\frac79}=2.79$. The data says 2. They do not match.

**(b) No.** The same check: $p=\frac{10}{25}=\frac25$, standard deviation $\sqrt{25\cdot\frac25\cdot\frac35}=2.45\ne2$. Here $n=25<30$, so we also cannot promise that it is normal.

**(c) Normal.** When the population is normal, the sample mean is normal for **every** sample size, even 9. Its mean is $\mu$ and its standard deviation is $\sigma/\sqrt9=\sigma/3$.

</div></details>

**Q53. (February 2024, Q4b, 4 marks)** Consider samples of size 20 taken from a population. Sampling yields the results with mean 250 and standard deviation 25. Then estimate the population by considering

i) 90% Confidence level

ii) 99% Confidence level

iii) 95% Confidence level

iv) Comment on the effect of confidence level on estimation

<details class="ans"><summary>Show answer</summary><div>

$n=20<30$ and $\sigma$ is unknown, so use **t** with 19 degrees of freedom. SE $=\dfrac{25}{\sqrt{20}}=5.590$.

| Level | $t$ | Margin | Interval |
|---|---|---|---|
| 90% | 1.729 | 9.67 | **240.33 to 259.67** |
| 95% | 2.093 | 11.70 | **238.30 to 261.70** |
| 99% | 2.861 | 15.99 | **234.01 to 265.99** |

**(iv)** Higher confidence → **wider** interval. To be more sure, we must accept a less exact answer.

If the exam gives only the $z$ table, use 1.645, 1.96, 2.576: margins 9.20, 10.96, 14.40. Write that you assume a normal population with $\sigma=25$.

</div></details>

**Q54. (EC-3, 5 September 2026, Set 2 Q3, 4 marks)** In a large university, 40% of students prefer online learning resources. A random sample of 225 students is selected. Determine the probability that the sample proportion of students preferring online resources is between 0.36 and 0.45. [4M]

<details class="ans"><summary>Show answer</summary><div>

$nP=90$ and $nQ=135$, both above 15, so the normal curve is allowed.

SE $=\sqrt{\dfrac{0.4\times0.6}{225}}=0.03266$

$$z=\frac{0.36-0.40}{0.03266}=-1.22\qquad z=\frac{0.45-0.40}{0.03266}=1.53$$

$$P=0.9370-0.1112=\mathbf{0.8258}$$

</div></details>

**Q55. (EC-3, 5 September 2026, Set 1 Q4, 4 marks)** The average monthly electricity consumption of households in a city is 480 kWh with a population standard deviation of 60 kWh. A random sample of 64 households is selected. Find the probability that the sample mean consumption lies between 470 kWh and 495 kWh. [4M]

<details class="ans"><summary>Show answer</summary><div>

SE $=\dfrac{60}{\sqrt{64}}=7.5$

$$z=\frac{470-480}{7.5}=-1.33\qquad z=\frac{495-480}{7.5}=2.00$$

$$P=0.9772-0.0918=\mathbf{0.8854}$$

</div></details>

## 1. Where the marks come from

Marks per topic in each paper. I placed each part under the topic it needs most, so a split may differ by a mark or two.

| Paper | T1 | T2 | T3 | T4 | T5 | T6 | T7 | Total |
|---|---|---|---|---|---|---|---|---|
| June 2026 Set 1 | 3 | 6 | 2 | 8 | 5 | 6 | 0 | 30 |
| June 2026 Set 2 | 5 | 4 | 1 | 8 | 8 | 4 | 0 | 30 |
| March 2026 | 3 | 0 | 3 | 9 | 12 | 3 | 0 | 30 |
| January 2026 makeup | 5 | 2 | 0 | 5 | 10 | 8 | 0 | 30 |
| December 2025 | 5 | 5 | 0 | 5 | 8 | 7 | 0 | 30 |
| June 2025 makeup | 3 | 0 | 0 | 10 | 8 | 5 | 4 | 30 |
| January 2025 | 5 | 0 | 7 | 8 | 5 | 5 | 0 | 30 |
| July 2024 | 3 | 4 | 4 | 4 | 8 | 4 | 3 | 30 |
| July 2024 makeup | 0 | 0 | 3 | 8 | 8 | 8 | 3 | 30 |
| January 2024 | 0 | 7 | 3 | 4 | 8 | 4 | 4 | 30 |
| February 2024 makeup | 3 | 4 | 3 | 4 | 5 | 7 | 4 | 30 |
| July 2023 | 3 | 4 | 4 | 3 | 8 | 8 | 0 | 30 |
| July 2023 makeup | 3 | 4 | 4 | 3 | 8 | 4 | 4 | 30 |
| **Average** | 3.2 | 3.1 | 2.6 | 6.1 | 7.8 | 5.6 | 1.7 | 30 |

**What changed:** since 2025, almost every paper starts with a five-number summary, and has one full Naïve Bayes question (5 to 7 marks). The newest papers also ask for a sentence of meaning: "interpret", "comment", "justify". These are easy marks.

## 2. The question types that keep coming back

| Priority | Type | Seen in | Go to |
|---|---|---|---|
| 🔴 High | Five-number summary, outliers, interpret | June S1 Q1, June S2 Q1, Mar Q1, Jan 2026 Q1, Dec Q1 | Q1 to Q5 |
| 🔴 High | A pdf: valid, probability, mean, variance | June S1 Q4, June S2 Q4, Mar Q4, June 2025 Q6 | Q25, Q26, Q28, Q34 |
| 🔴 High | Naïve Bayes: table, rows or text | June S1 Q5, June S2 Q6, Mar Q3, Dec Q2, June 2025 Q2 | Q18 to Q22, Q24 |
| 🔴 High | Bayes: which cause? | June S1 Q6, June S2 Q5, Jan 2026 Q2, Mar Q2 | Q13, Q16, Q17, Q23 |
| 🔴 High | Binomial or Poisson | in all of the last seven papers | Q38, Q40, Q42, Q44 |
| 🔴 High | Joint pmf or pdf: marginals, independence | June S2 Q3, Mar Q5, Jan 2026 Q4, Dec Q4 | Q27, Q29, Q30, Q33, Q35 to Q37 |
| 🔴 High | Normal probability, or a cut-off | June S1 Q6, Jan 2026 Q3, Dec Q5 | Q39, Q43, Q45, Q48 |
| 🟡 Medium | Venn diagram with 2 or 3 sets | June S1 Q2, June S2 Q2, Jan 2026 Q6, Dec Q6 | Q7, Q8, Q9 |
| 🟡 Medium | Total probability | June S1 Q1, Mar Q2, Jan 2025 Q3 | Q12, Q13 |
| 🟡 Medium | pmf with $k$, or CDF with $k$ | Dec Q3, Jan 2026 Q5 | Q31, Q32 |
| 🟡 Medium | Normal approximation to binomial | June S2 Q5, July 2024, Jan 2024 | Q41, Q47 |
| 🟡 Medium | Sample mean with $\sqrt n$ | June 2025, July 2024, Jan 2024 | Q49, Q51, Q55 |
| 🟢 Lower | Exclusive or independent (theory) | Jan 2024, July 2024 | Q10, Q11 |
| 🟢 Lower | $P(A\mid A\cup B)$ | 2023 and 2024 papers | Q15 |
| 🟢 Lower | Confidence interval, sample size | Feb 2024, June 2025 | Q50, Q53 |

## 3. Mistakes in the official answer keys

I checked every number again. If you practise with these keys or slides, know this:

| Where | It says | Correct |
|---|---|---|
| January 2025 Q1a (skew) | "slightly positively skewed" | Mean 4.29 < median 4.50, and the long tail is on the low side (0.38). It is slightly **negatively** skewed. |
| January 2024 Q4a | $P(X>180)$ from 179.5, and $P(150<X<180)$ from 149.5 to 180.5 | From **180.5**, and from **150.5 to 179.5**. The final answer is still 0. See Q47. |
| January 2024 Q1b (exclusive or independent) | rolling 1 and rolling 2 on one die are "also independent"; red card and face card are "mutually exclusive" | Both examples are **wrong**. $P(1\cap2)=0\ne\frac1{36}$, so they are dependent. A red king is both red and a face card, so those are not exclusive. See Q10. |
| February 2024 Q3b (marginals) | $f(x)=-e^{-x}$ | $f(x)=e^{-x}$. A density cannot be negative. See Q37. |
| July 2024 Q1 (WBN fences) | $[-50,\ 145]$ | $[-42.5,\ 137.5]$. The conclusion is the same. See Q6. |
| July 2024 Q4 (captains) | total $P(F)=0.17$ | $0.06+0.30+0.15=\mathbf{0.51}$. The final answers in the key (0.1176, 0.5882, 0.2941) are right. |
| June 2026 Set 2, Q2 (question) | 500 customers, all responded | $220+180-80=320$. The numbers do not agree. See Q8. |
| December 2025 Q6 (question) | "independent" alerts | The given probabilities are not those of independent events. See Q9. |
| Session 5, pmf $kx$ for $x=1,\dots,5$ | $P(\text{prime})=11/15$ | Primes are 2, 3, 5: $10/15=\frac23$. |
| Session 5, $K(2x+3y)$ | "show that they are independent" | They are **not** independent. |
| Session 6, clouds, 62% of 40, at most 20 | 0.808 | $z=-1.40$ gives **0.0808**. |
| Session 6, computer crashes once in 4 months | uses $\lambda=4$ | $\lambda=1$ for 4 months, so $P(0)=0.368$. |
| Session 7, drug, $P=0.6$, $n=120$ | writes $0.5\times0.5$ in the root | $0.6\times0.4$. This gives $z=-2.24$ and 0.9875, which is the slide's final answer. |

## 4. Word problems: how to turn a paragraph into numbers

The hard part is often the first minute. Read once, then fill this table before any formula.

| Look for | Write |
|---|---|
| "of those who", "given", "if" | a conditional, $P(\cdot\mid\cdot)$ |
| groups that add to 100%, then a rate for each | total probability, or Bayes |
| "It was found to be … what is the chance that it came from …" | Bayes |
| fixed number tested, one probability | binomial: $n$, $p$ |
| "per hour", "per metre", "on average" | Poisson: change $\lambda$ to your interval |
| "normally distributed", $\mu$, $\sigma$ | $z$ |
| "the **mean** of a sample of $n$" | $z$ with $\sigma/\sqrt n$ |

### Example 1: a paragraph that becomes Bayes

> *A hospital gets blood from three labs. Lab A sends half of the samples, Lab B 30%, and Lab C the rest. 1% of the samples from A are damaged, 2% from B and 4% from C. A nurse finds a damaged sample. Which lab probably sent it?*

**Step 1: Groups.** A 0.5, B 0.3, "the rest" → C $=1-0.8=0.2$.

**Step 2: Rates.** 0.01, 0.02, 0.04.

**Step 3: What is asked?** The result is known (damaged) and the cause is asked → **Bayes**.

**Step 4: Table.**

| Lab | Share | Rate | Multiply | ÷ 0.019 |
|---|---|---|---|---|
| A | 0.5 | 0.01 | 0.005 | 0.263 |
| B | 0.3 | 0.02 | 0.006 | 0.316 |
| C | 0.2 | 0.04 | 0.008 | **0.421** |
| | | **Sum** | **0.019** | 1.000 |

**Answer:** probably Lab C (42%), although it sends the fewest samples.

### Example 2: which distribution?

> *A help desk gets 90 calls in an hour. What is the probability of no call in the next 2 minutes?*

**Step 1:** no $n$ and no $p$. There is a **rate** → Poisson.

**Step 2: Change the interval.** 90 per 60 minutes $=1.5$ per minute. For 2 minutes, $\lambda=3$.

**Step 3:** $P(0)=e^{-3}=\mathbf{0.0498}$.

### Example 3: one person, or the mean?

> *Bags of rice weigh 10 kg on average, with standard deviation 0.2 kg. (a) One bag is weighed. (b) 25 bags are weighed and the average is taken. Find the probability that the result is below 9.9 kg. Weights are normal.*

**(a) One bag** → divide by $\sigma$: $z=\dfrac{9.9-10}{0.2}=-0.5$. $P=\mathbf{0.3085}$.

**(b) The average** → divide by $\sigma/\sqrt n=0.2/5=0.04$: $z=\dfrac{-0.1}{0.04}=-2.5$. $P=\mathbf{0.0062}$.

One light bag is normal. A light average of 25 bags is a warning.

## 5. A study order

| Day | Study | Then do |
|---|---|---|
| 1 | [Topic 1](topic1.html) and [Topic 2](topic2.html) | Q1 to Q5, Q7, Q8 |
| 2 | [Topic 3](topic3.html) and [Topic 4](topic4.html), Bayes | Q12 to Q17 |
| 3 | [Topic 4](topic4.html), Naïve Bayes | Q18 to Q22 |
| 4 | [Topic 5](topic5.html) | Q25 to Q30, Q33 |
| 5 | [Topic 6](topic6.html) | Q38 to Q45 |
| 6 | [Topic 7](topic7.html), then [Formulas](formulas.html) from memory | Q49, Q50, Q53, and June 2026 Set 1 in 2 hours |
| 7 | Weak points | June 2026 Set 2 in 2 hours |

## 6. How to collect marks

- **Write the formula first.** It gets method marks even if the number is wrong.
- **Name the distribution** and its numbers: "Binomial, $n=40$, $p=0.03$".
- **State your assumption:** the $(n+1)$ method for quartiles, Laplace smoothing, $\sigma\approx s$.
- **Keep 4 decimals while working.** Round only at the end.
- **Quick checks:** a probability is between 0 and 1. Posteriors add to 1. A joint table adds to 1. A variance is never negative.
- **Draw it:** a Venn diagram, a tree or a shaded bell curve. It takes 20 seconds and shows the method.
- **For "interpret" and "comment",** use three pieces: the number in words, what it means for the business, and one action.
- **Do the short ones first:** Bayes, binomial, normal. They take 5 to 8 minutes each.

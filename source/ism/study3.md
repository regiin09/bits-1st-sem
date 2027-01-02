# ISM Topic 3: Conditional and Total Probability

These notes start from the exam question. You need Topic 2's words: "and", "or", "not".

**In one line:** "given" makes the world smaller. A tree adds up all the ways something can happen.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Total probability from a paragraph or a table | Section 4 | June 2026 Set 1 and Set 2, March 2026, Jan 2025 |
| 🔴 High | $P(A\mid B)$ from numbers or a table | Section 1 | June 2026 Set 2, 2024-25 makeup, Jan 2025 |
| 🟡 Medium | $P(A\mid A\cup B)$ and $P(A\cap B\mid A\cup B)$ | Section 2 | Jan 2024, Feb 2024, July 2023, July 2024 |
| 🟡 Medium | Independent events, with and without replacement | Section 3 | July 2024 makeup, slides |

**Short of time?** Section 4. Total probability is also the first half of every Bayes question in Topic 4.

## 1. Conditional probability

> **The question, as printed:** A retail bank classifies its customers based on their income levels into three categories: Low Income, Middle Income, and High Income. The table below shows the number of customers who have defaulted or not defaulted on their loans. i) What is the probability that a person will not default on the loan given they belong to the Middle Income group? ii) What is the probability that a person belongs to the Middle Income group given they have not defaulted on the loan? (2024-25 makeup, Q3a, 3 marks)
>
> **What to do:** find the word **given**. Keep only that row or column. Divide inside it.

$$\boxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}$$

Read $P(A\mid B)$ as "$A$ **given** $B$". $B$ has already happened, so $B$ is the new total. That is why we divide by $P(B)$.

| Default | Low | **Middle** | High | Total |
|---|---|---|---|---|
| No | 8000 | **15000** | 7000 | 30000 |
| Yes | 2000 | **5000** | 1000 | 8000 |
| Total | 10000 | **20000** | 8000 | 38000 |

| Question | New total | Answer |
|---|---|---|
| $P(\text{No}\mid\text{Middle})$ | the Middle **column**, 20000 | $15000/20000=\mathbf{0.75}$ |
| $P(\text{Middle}\mid\text{No})$ | the No **row**, 30000 | $15000/30000=\mathbf{0.50}$ |

The same cell (15000), but two different totals. So $P(A\mid B)\ne P(B\mid A)$.

**How to spot it in words:** "given that", "if", "among those who", "of the students who passed". What comes after these words goes to the **bottom** of the fraction.

**Turned around, it is the multiplication rule:**

$$P(A\cap B)=P(B)\,P(A\mid B)=P(A)\,P(B\mid A)$$

**Two rules that save time:** $P(A^c\mid B)=1-P(A\mid B)$, and $P(A\cap B^c)=P(A)-P(A\cap B)$.

**Common mistake:** "75% of the employees who keep quiet call in sick" is **not** $P(\text{both})$. It is $P(\text{sick}\mid\text{quiet})=0.75$.

**Quick check 1.** $P(A)=0.5,\ P(B)=0.4,\ P(A\cap B)=0.1$. Find $P(A\mid B)$, $P(B\mid A)$ and $P(A^c\mid B)$.

## 2. "Given A or B"

> **The question, as printed:** If two events, A and B, are such that P(A) = 0.3, P(B) = 0.5, and $P(A\cap B)=0.15$, find the Following: i) $P(A\mid A\cup B)$ ii) $P(A\mid A\cap B)$ iii) $P(A\cap B\mid A\cup B)$ (July 2023 Set A, Q2a, 4 marks)
>
> **What to do:** find $P(A\cup B)$ once. Then the top is only the part of the first event that lies inside the second.

$P(A\cup B)=0.3+0.5-0.15=0.65$

| Asked | Think | Answer |
|---|---|---|
| $P(A\mid A\cup B)$ | all of $A$ is inside $A\cup B$ | $0.30/0.65=\mathbf{0.4615}$ |
| $P(A\mid A\cap B)$ | if both happened, $A$ happened | $\mathbf{1}$ |
| $P(A\cap B\mid A\cup B)$ | the overlap is inside | $0.15/0.65=\mathbf{0.2308}$ |
| $P(A^c\mid A\cup B)$ | 1 − the first one, or only $B$ | $0.35/0.65=\mathbf{0.5385}$ |
| $P(A^c\mid A\cap B)$ | impossible | $\mathbf{0}$ |

**If $A$ and $B$ are mutually exclusive,** $P(A\cap B)=0$, and we cannot divide by 0. Then $P(A\mid A\cap B)$ **does not exist** (February 2024 asked exactly this).

**Trick:** draw two circles. Shade the event after the bar. How much of the shaded part is the first event?

**Quick check 2.** $A$ and $B$ are mutually exclusive, 0.45 and 0.20. Find $P(B\mid A\cup B)$ and $P(A^c\mid A\cup B)$.

## 3. Independent events and drawing without replacement

> **The question will look like this:** A jar has 5 red, 6 blue and 2 white marbles. Two are drawn. Find the probability that both are red (a) with, (b) without replacement.
>
> **What to do:** with replacement, the second fraction is the same. Without it, the top and the bottom both drop by 1.

| | First red | Second red | Both |
|---|---|---|---|
| **With** replacement (independent) | $5/13$ | $5/13$ | $25/169=\mathbf{0.148}$ |
| **Without** (dependent) | $5/13$ | $4/12$ | $20/156=5/39=\mathbf{0.128}$ |

**Independent:** knowing $B$ does not change $A$.

$$P(A\mid B)=P(A)\quad\Longleftrightarrow\quad P(A\cap B)=P(A)\,P(B)$$

**At least one = 1 − none.** Three students pass with probability $\frac14,\frac12,\frac13$, independently.

- All pass: $\frac14\cdot\frac12\cdot\frac13=\frac1{24}$
- None pass: $\frac34\cdot\frac12\cdot\frac23=\frac14$
- **At least one:** $1-\frac14=\mathbf{\frac34}$

**A chain of three:** $P(A\cap B\cap C)=P(A)\,P(B\mid A)\,P(C\mid A\cap B)$.

**Quick check 3.** Two cards are drawn without replacement. Find the probability that both are queens.

## 4. Total probability

> **The question in short:** Product A makes up 70% of sales and Product B 30%. 12% of A and 22% of B are defective. Find the probability that a random product is defective. (June 2026 Set 2) [Read it exactly as printed: Q17](guide.html#q17)
>
> **What to do:** draw a tree. Multiply along each branch. Add the ends you want.

$$\boxed{P(D)=\sum_iP(A_i)\,P(D\mid A_i)}$$

$A_1,A_2,\dots$ are the groups. They must not overlap and must cover everything, so their probabilities add to 1.

{{tree: Product A,0.70,0.12,0.7 × 0.12 = 0.084 ; Product B,0.30,0.22,0.3 × 0.22 = 0.066 | bad }}

$$P(D)=0.084+0.066=\mathbf{0.15}$$

So 15% of all products are defective. **Check:** the answer must lie between 0.12 and 0.22, because it is a weighted average. ✓

**The same thing hidden in a story (June 2026 Set 1, Q1b).** *A completes the challenge with 50%. If A fails, B wins with 0.85. If A completes it, B wins with 0.25. Find P(B wins).*

| Group | $P(\text{group})$ | $P(B\text{ wins}\mid\text{group})$ | Multiply |
|---|---|---|---|
| A completes | 0.5 | 0.25 | 0.125 |
| A fails | 0.5 | 0.85 | 0.425 |
| | | **Add** | **0.55** |

**How to spot it:** you see groups with percentages that add to 100%, and then a different rate for each group. The question asks for the overall rate.

**Common mistake:** taking the plain average, $(0.12+0.22)/2=0.17$. The groups are not the same size.

**Quick check 4.** Desktop 50%, tablet 20%, mobile 30% of visits. Click rates 0.04, 0.06, 0.10. Find the overall click rate.

## 5. Two kinds of groups at once

> **The question in short:** Three age groups and three income groups, independent, with nine buying probabilities in a table. Find the overall probability of buying. (March 2026, 3 marks) [Read it exactly as printed: Q13](guide.html#q13)
>
> **What to do:** make a 3 × 3 table. Each cell = $P(\text{age})\times P(\text{income})\times P(\text{buy})$. Add all nine.

Independent means $P(\text{age}\cap\text{income})=P(\text{age})\,P(\text{income})$.

| | 18–25 (0.3) | 26–35 (0.4) | Above 35 (0.3) |
|---|---|---|---|
| **Low (0.2)** | $0.3(0.2)(0.20)=0.0120$ | $0.4(0.2)(0.25)=0.0200$ | $0.3(0.2)(0.30)=0.0180$ |
| **Medium (0.5)** | $0.3(0.5)(0.25)=0.0375$ | $0.4(0.5)(0.30)=0.0600$ | $0.3(0.5)(0.35)=0.0525$ |
| **High (0.3)** | $0.3(0.3)(0.30)=0.0270$ | $0.4(0.3)(0.35)=0.0420$ | $0.3(0.3)(0.40)=0.0360$ |

**Sum of all nine: $P(\text{buy})=\mathbf{0.305}$.**

Part (b) asks for $P(\text{above 35 and high}\mid\text{buy})=0.036/0.305=\mathbf{0.118}$. That is Bayes, the next topic.

**Quick check 5.** In that table, what is $P(\text{buy}\mid\text{Low income})$?

## Practice problems

1. **(January 2025, Q3b)** b) An individual has 3 different email accounts. Most of her messages, in fact 70%, come into account #1, whereas 20% come into account #2 and the remaining 10% into account #3. Of the messages into account #1, only 1% are spam, whereas the corresponding percentages for accounts #2 and #3 are 2% and 5%, respectively.

    What is the probability that a randomly selected message is spam? [2M]

2. **(January 2025, Q2, 5 marks)** A study on ethics in the workplace by the Ethics Resource Center and Kronos, Inc., revealed that 35% of employees admit to keeping quiet when they see co-worker misconduct. Suppose 75% of employees who admit to keeping quiet when they see co-worker misconduct call in sick when they are well. In addition, suppose that 40% of the employees who call in sick when they are well admit to keeping quiet when they see co-worker misconduct. If an employee is randomly selected, determine the following probabilities:

    a. The employee calls in sick when well and admits to keeping quiet when seeing co-worker misconduct.

    b. The employee admits to keeping quiet when seeing co-worker misconduct or calls in sick when well.

    c. Given that the employee calls in sick when well, he or she does not keep quiet when seeing co-worker misconduct.

    d. The employee neither keeps quiet when seeing co-worker misconduct nor calls in sick when well.

    e. The employee admits to keeping quiet when seeing co-worker misconduct and does not call in sick when well. [5 Marks]

3. **(January 2024, Q2a)** Let A and B are two independent events such that P(A) = 0.30, P(B) = 0.25. Then find

    i) $P(B\mid A\cup B)$

    ii) $P(A\mid A\cap B)$

    iii) $P(A^c\mid A\cup B)$

    iv) $P(A^c\mid A\cap B)$

4. **(July 2024, Q3, 4 marks)** Consider the following probabilities of three events A,B and C:

    $P(A)=0.50$, $P(B)=0.55$, $P(C)=0.45$, $P(A\cap B)=0.20$, $P(B\cap C)=0.20$, $P(A\cap C)=0.15$ and $P(A\cap B\cap C)=0.05$

    Find the following

    a) $P(A\mid A\cup B)$

    b) $P(B\mid A\cap B)$

    c) $P(A\cap B\mid A\cup B)$

    d) $P(A\cup B\mid A\cap B\cap C)$

5. **(July 2024 makeup, Q1)** Let A and B are two independent events with probabilities 0.25 and 0.20 respectively. Then find the following

    a) $P(A\cup B)$

    b) $P(A\cap B)$

    c) $P(A/B)$

    d) $P(B/A)$

    e) $P(A^c/B)$

    f) $P(A^c\cap B^c)$ (where $A^c$ indicates the compliment of event A)

6. (Slides) Forests A, B, C cover 50%, 30%, 20% of the land. Poisonous plants: 20%, 40%, 70%. Find $P(\text{poisonous})$.

7. (Slides) $P(\text{rain})=0.45$. A job is on time with 0.42 if it rains and 0.90 if not. Find $P(\text{on time})$.

8. (Slides) $P(A)=\frac13,\ P(B)=\frac12,\ P(A\cap B)=\frac14$. Find $P(A\mid B)$, $P(B\mid A)$ and $P(A'\mid B')$.

9. (Slides) 45 of 100 flights leave from airport A, 20 of 100 are late, 9 are both. Are "airport A" and "late" independent?

10. **(June 2026 Set 2, Q2, 5 marks)** A digital marketing company is evaluating the effectiveness of two customer engagement channels: Email Campaigns (E) and Social Media Campaigns (S). During a promotional event, data was collected from 500 customers. The analysis revealed the following:

    • 220 customers responded to the Email Campaign (E)<br>
    • 180 customers responded to the Social Media Campaign (S)<br>
    • 80 customers responded to both campaigns<br>
    • Every customer responded to at least one of the two campaigns.<br>

    Answer the following:

    a) Determine the probability that a randomly selected customer responded to both Email and Social Media campaigns. [1 Mark]

    b) Determine the probability that a customer responded only to the Social Media campaign. [1 Mark]

    c) Determine the probability that a customer responded to the Email campaign given that the customer responded to the Social Media campaign. [1 Mark]

    d) Determine the probability that a customer responded to exactly one campaign. [1 Mark]

    e) A marketing analyst claims that customer engagement is primarily driven by a single communication channel rather than a combination of channels. Based on your calculations, comment on the validity of this claim and discuss the implications for future marketing strategy. [1 Mark]

11. (Slides) 40% use regular fuel (30% fill the tank), 35% plus (60%), 25% premium (50%). Find $P(\text{fill})$.

## Answers

**Quick checks**

1. $0.1/0.4=0.25$. $0.1/0.5=0.2$. $1-0.25=0.75$.
2. $P(A\cup B)=0.65$. $0.20/0.65=0.3077$. $P(A^c\mid A\cup B)$ is the same, $0.3077$, because outside $A$ only $B$ is left.
3. $\frac4{52}\times\frac3{51}=\frac{12}{2652}=0.0045$.
4. $0.020+0.012+0.030=0.062$.
5. $(0.012+0.020+0.018)/0.2=0.25$.

**Practice problems**

1. $0.007+0.004+0.005=0.016$.
2. Both $=0.35(0.75)=0.2625$. $P(\text{sick})=0.2625/0.40=0.65625$. Union $=0.35+0.65625-0.2625=0.74375$. Neither $=0.25625$. [All parts, step by step: Q14](guide.html#q14)
3. $P(A\cap B)=0.30(0.25)=0.075$. Union $=0.475$. (i) $0.25/0.475=0.526$. (ii) $1$. (iii) $(0.475-0.30)/0.475=0.368$. (iv) $0$, because if $A\cap B$ happened then $A$ happened.
4. Union $0.85$. $0.50/0.85=0.588$. $0.20/0.85=0.235$. [All parts, step by step: Q15](guide.html#q15)
5. (a) $0.25+0.20-0.05=0.40$. (b) $0.25(0.20)=0.05$. (c) $0.25$. (d) $0.20$. (e) $0.75$. (f) $0.75(0.80)=0.60$.
6. $0.10+0.12+0.14=0.36$.
7. $0.189+0.495=0.684$.
8. $\frac12$. $\frac34$. Union $=\frac7{12}$, so $P(A'\cap B')=\frac5{12}$, and $\frac5{12}\div\frac12=\frac56$.
9. $0.45\times0.20=0.09$ and $P(\text{both})=0.09$. Equal, so yes.
10. $80/180=0.444$. [All parts, step by step: Q8](guide.html#q8)
11. $0.12+0.21+0.125=0.455$.

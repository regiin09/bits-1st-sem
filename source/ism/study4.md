# ISM Topic 4: Bayes' Theorem and Naïve Bayes

These notes start from the exam question. You need Topic 3's tree and total probability.

**In one line:** we saw the result, so which cause was it? Multiply prior × likelihood for each cause, then divide by the total.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Naïve Bayes with a table: predict Yes or No | Sections 3, 4 | June 2026 Set 1 and Set 2, March 2026, Jan 2025, July 2024 makeup |
| 🔴 High | Bayes: which machine, fraud, disease | Section 1 | June 2026 Set 1 and Set 2, March 2026, Jan 2026, and almost every older paper |
| 🔴 High | Naïve Bayes with words and Laplace smoothing | Section 5 | Dec 2025, June 2025, EC-3 Sept 2026 |
| 🟢 Lower | Meaning of prior, likelihood, posterior, MAP | Section 2 | slides, quizzes |

**Short of time?** Sections 1 and 3. Bayes and Naïve Bayes together gave **8 of 30 marks** in June 2026 Set 1.

## 1. Bayes' theorem

> **The question in short:** 2% of transactions are fraudulent. The system flags 90% of fraud, and wrongly flags 5% of genuine ones. A transaction is flagged. What is the probability that it is really fraud? (June 2026 Set 1, 3 marks) [Read it exactly as printed: Q16](guide.html#q16)
>
> **What to do:** make a table with one row for each cause: prior, likelihood, multiply. Add. Divide.

$$\boxed{P(\text{cause}\mid\text{result})=\frac{P(\text{cause})\times P(\text{result}\mid\text{cause})}{\text{sum of the same thing for all causes}}}$$

{{tree: Fraud,0.02,0.90,0.0180 ; Genuine,0.98,0.05,0.0490 | flagged }}

| Cause | Prior | Likelihood | Prior × likelihood | ÷ total |
|---|---|---|---|---|
| Fraud | 0.02 | 0.90 | 0.0180 | $0.018/0.067=\mathbf{0.269}$ |
| Genuine | 0.98 | 0.05 | 0.0490 | $0.049/0.067=0.731$ |
| | | **Total** | **0.0670** | 1.000 ✓ |

**Answer:** only **26.9%** of the flagged transactions are really fraud.

**Why so low, if the system is 90% correct?** Think of 1000 transactions: 20 are fraud, and 18 of them are flagged. 980 are genuine, and 49 of them are flagged by mistake. So 67 flags, and only 18 are real. Genuine ones are so many that their few mistakes win.

**Why do we multiply the prior? (the cancel trick)** Use the product question: A is 70% of sales and 12% of A is defective, B is 30% and 22% of B is defective. [Q17](guide.html#q17)

$$\underbrace{\frac{\text{all A}}{\text{all products}}}_{\text{prior }0.70}\times\underbrace{\frac{\text{defective A}}{\text{all A}}}_{\text{likelihood }0.12}$$

$$=\frac{\text{defective A}}{\text{all products}}=0.084$$

"All A" cancels. Check with 1000 products:

| Product | How many | Defective | Out of all 1000 |
|---|---|---|---|
| A | 700 | 12% of 700 = 84 | $84/1000=0.084$ |
| B | 300 | 22% of 300 = 66 | $66/1000=0.066$ |
| | | **150** | $\mathbf{0.15}$ |

- **Add:** now both are out of **all products**, so we can add them. 12% and 22% alone cannot be added, because one is out of A and the other is out of B.
- **Divide:** from B, if defective $=66/150=0.066/0.15=\mathbf{0.44}$.

**What to write for "implications":** *"A flag is a reason to check, not proof. Blocking at once would upset about 73% of the flagged customers. Send an OTP or call first."*

**How to spot Bayes in words:** the question gives $P(\text{result}\mid\text{cause})$ and asks the **reverse**. "It is found to be defective. What is the probability that it came from machine C?"

**Proof (4 lines, if asked):**

1. $P(E_i\mid A)=\dfrac{P(E_i\cap A)}{P(A)}$ (definition).
2. $P(E_i\cap A)=P(E_i)\,P(A\mid E_i)$ (multiplication rule).
3. $P(A)=\sum_jP(E_j)\,P(A\mid E_j)$ (total probability).
4. Put 2 and 3 into 1.

**Common mistake:** writing 90% as the answer. 90% is $P(\text{flag}\mid\text{fraud})$. The question asks $P(\text{fraud}\mid\text{flag})$.

**Quick check 1.** Product A is 70% of sales with 12% defective, B is 30% with 22%. A defective unit is found. Probability that it is B?

## 2. The names

> **The question will look like this:** What are the prior, the likelihood and the posterior? What is MAP?
>
> **What to do:** one line for each, with the fraud numbers as the example.

| Name | Sign | Meaning | In the fraud example |
|---|---|---|---|
| **Prior** | $P(H)$ | belief **before** the evidence | 0.02 |
| **Likelihood** | $P(E\mid H)$ | how well the cause explains the evidence | 0.90 |
| **Evidence** | $P(E)$ | total chance of the evidence | 0.067 |
| **Posterior** | $P(H\mid E)$ | belief **after** the evidence | 0.269 |

$$\text{posterior}=\frac{\text{likelihood}\times\text{prior}}{\text{evidence}}$$

- **MAP** (maximum a posteriori): choose the class with the largest prior × likelihood.
- **ML** (maximum likelihood): choose the class with the largest likelihood. It is the same as MAP when all priors are equal.

**Trick:** **pri**or = **pri**mary, first. **Post**erior = **post**, after.

**Quick check 2.** Priors 0.6 and 0.4. Likelihoods 0.2 and 0.5. What do MAP and ML choose?

## 3. Naïve Bayes from a counts table

> **The question in short:** Predict whether a Middle age, High income customer will buy, using the Naïve Bayes assumption. (June 2026 Set 1, 5 marks) [Read it exactly as printed: Q18](guide.html#q18)
>
> **What to do:** for each class: prior × P(feature 1 | class) × P(feature 2 | class). The bigger one wins.

$$\boxed{\text{score(class)}=P(\text{class})\times P(x_1\mid\text{class})\times P(x_2\mid\text{class})\times\cdots}$$

**Naïve** means we pretend the features do not influence each other once the class is known: **conditional independence**. Then we only multiply.

| Age | Income | Buy = Yes | Buy = No |
|---|---|---|---|
| Young | Low | 5 | 15 |
| Young | High | 20 | 5 |
| Middle | Low | 10 | 10 |
| Middle | High | 30 | 10 |
| Senior | Low | 3 | 12 |
| Senior | High | 12 | 8 |
| | **Total** | **80** | **60** |

**Step 1: Priors.** $P(Y)=80/140=0.571$, $P(N)=60/140=0.429$.

**Step 2: Likelihoods.** Add the rows you need, inside one class at a time.

| | Yes (out of 80) | No (out of 60) |
|---|---|---|
| Middle | $10+30=40\to0.500$ | $10+10=20\to0.333$ |
| High | $20+30+12=62\to0.775$ | $5+10+8=23\to0.383$ |

**Step 3: Scores.**

- Yes: $0.571\times0.500\times0.775=\mathbf{0.2214}$
- No: $0.429\times0.333\times0.383=\mathbf{0.0548}$

**Step 4: Posteriors.** Divide by the sum, $0.2214+0.0548=0.2762$:

- $P(\text{Yes}\mid\text{Middle, High})=0.2214/0.2762=\mathbf{0.802}$
- $P(\text{No}\mid\text{Middle, High})=\mathbf{0.198}$

**Step 5: Decide.** Yes. The customer will probably buy (80%), so send the offer to this group.

**Why do we multiply the prior here? (the same cancel trick)** Take Yes and Middle from the table above:

$$\underbrace{\frac{\text{all Yes}}{\text{all people}}}_{\text{prior }80/140}\times\underbrace{\frac{\text{Middle and Yes}}{\text{all Yes}}}_{\text{likelihood }40/80}$$

$$=\frac{\text{Middle and Yes}}{\text{all people}}=\frac{40}{140}$$

"All Yes" (80) cancels. So prior × likelihood gives the real share of people who are Middle **and** Yes.

**Then the second clue:** multiply by High, $62/80=0.775$. This is the naïve step. We pretend that 77.5% of those 40 people also have High income: $40\times0.775=31$ people. So the Yes score is $31/140=\mathbf{0.2214}$, the same as in Step 3.

**Common mistake:** using the "Middle, High" row directly, $30/40=0.75$. That is not Naïve Bayes. The question wants the two features **separately**.

**Quick check 3.** For a Young, Low income customer, find the two scores and the prediction.

## 4. Naïve Bayes from a list of rows, with Laplace smoothing

> **The question in short:** Five training rows with features $F_1,F_2,F_3\in\{a,b,c\}$. Use Laplace smoothing with constant 1. Classify $F_1=a,F_2=c,F_3=b$. (March 2026, 7 marks) [Read it exactly as printed: Q20](guide.html#q20)
>
> **What to do:** count inside each class. Add 1 on top, and add the number of possible values below.

**Why smooth?** If a value never appears with a class, its probability is 0, and one 0 makes the whole product 0. Adding 1 to each count removes the zeros.

$$\boxed{P(x\mid\text{class})=\frac{\text{count}+1}{\text{class total}+k}}\qquad k=\text{number of different values}$$

| $F_1$ | $F_2$ | $F_3$ | Class |
|---|---|---|---|
| a | c | a | + |
| c | a | c | + |
| a | a | c | − |
| b | c | a | − |
| c | c | b | − |

**Priors:** $P(+)=2/5=0.4$, $P(-)=3/5=0.6$. **Values:** a, b, c, so $k=3$.

| | Class + (2 rows, so 2 + 3 = 5) | Class − (3 rows, so 3 + 3 = 6) |
|---|---|---|
| $F_1=a$ | $(1+1)/5=2/5$ | $(1+1)/6=2/6$ |
| $F_2=c$ | $(1+1)/5=2/5$ | $(2+1)/6=3/6$ |
| $F_3=b$ | $(\mathbf0+1)/5=1/5$ | $(1+1)/6=2/6$ |

- Score(+) $=0.4\times\frac25\times\frac25\times\frac15=\mathbf{0.0128}$
- Score(−) $=0.6\times\frac26\times\frac36\times\frac26=\mathbf{0.0333}$

Posterior(−) $=0.0333/(0.0128+0.0333)=0.72$. **Prediction: class −.**

Without smoothing, $P(F_3=b\mid+)=0$ and the whole + score would be 0.

**Common mistake:** adding 1 to the count but forgetting to add $k$ below.

**Quick check 4.** A colour feature has 4 possible values. "Red" appears 0 times in a class of 6 rows. Smoothed probability?

## 5. Naïve Bayes for text

> **The question in short:** Classify "assignment urgent" as Urgent or Not Urgent, with Laplace smoothing. (December 2025, 5 marks) [Read it exactly as printed: Q21](guide.html#q21)
>
> **What to do:** count words, not messages. $k$ becomes $V$, the number of **different** words in all the training messages.

$$P(\text{word}\mid\text{class})=\frac{\text{count of the word in the class}+1}{\text{all words in the class}+V}$$

| Message | Label |
|---|---|
| assignment due tomorrow please help | Urgent |
| lunch plans today? | Not Urgent |
| exam rescheduled urgent attention | Urgent |
| thanks for the notes | Not Urgent |

**Step 1: Count.** Urgent has $5+4=9$ words. Not Urgent has $3+4=7$ words. All words are different, so $V=16$. Priors: $2/4=0.5$ each.

**Step 2: Likelihoods.**

| Word | Urgent (9 + 16 = 25) | Not Urgent (7 + 16 = 23) |
|---|---|---|
| assignment | $(1+1)/25=0.08$ | $(0+1)/23=0.0435$ |
| urgent | $(1+1)/25=0.08$ | $(0+1)/23=0.0435$ |

**Step 3: Scores.** Urgent: $0.5(0.08)(0.08)=\mathbf{0.0032}$. Not: $0.5(0.0435)(0.0435)=\mathbf{0.000945}$.

**Answer: Urgent.** Posterior $0.0032/0.004145=0.77$.

**If a word repeats** in the new message, multiply it again: "money money" → $P(\text{money})^2$.

**Common mistake:** counting the vocabulary with repeats. "The the game" has $V=2$, not 3.

**Quick check 5.** A class has 11 words and $V=14$. "game" appears 2 times. Smoothed probability?

## 6. Why Naïve Bayes needs little data

> **The question will look like this:** Why is the conditional independence assumption useful?
>
> **What to do:** compare the number of probabilities to learn.

For $n$ yes/no features and 2 classes:

| | Number of probabilities | $n=10$ |
|---|---|---|
| Without the assumption | $2^{n+1}-1$ | 2047 |
| With the assumption | $2n+1$ | 21 |

**Good:** fast, needs little data, strong for text and spam. **Weak:** real features often depend on each other ("free" and "gift"), so its probabilities can be too confident.

**Quick check 6.** How many probabilities are needed for $n=5$, with and without the assumption?

## Practice problems

1. **(January 2026, Q2)** The probabilities that an academician, a businessman, or a politician is appointed Vice-Chancellor of a university are 0.5, 0.3 and 0.2 respectively. The probabilities that research work is promoted given the appointment of each are:

    Academician: 0.8, Businessman: 0.6, Politician: 0.4. It is observed that research work has been promoted. Find the probability that the Vice-Chancellor is an academician. [5 marks]

2. **(January 2025, Q6a)** a) Incidence of a rare disease. Only 1 in 1000 adults is afflicted with a rare disease for which a diagnostic test has been developed. The test is such that when an individual actually has the disease, a positive result will occur 99% of the time, whereas an individual without the disease will show a positive test result only 2% of the time. If a randomly selected individual is tested and the result is positive, what is the probability that the individual has the disease? [3 Marks]

3. **(2024-25 makeup, Q2b)** b) One-fourth of the residents of the Ram Nagar Estates leave their garage doors open when they are away from home. The local chief of police estimates that 5 percent of the garages with open doors will have something stolen, but only 1 percent of those closed will have something stolen. If a garage is robbed, what is the probability the doors were left open. [3 Marks]

4. **(June 2026 Set 2, Q6, 5 marks)** A mobile app company wants to understand how different types of notifications influence user engagement. The company collected data from previous users, recording the notification type they received and whether they continued using the app afterward.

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

5. **(January 2025, Q5)** If the weather is Snowy, then the player will play or not? [5 Marks]

    | Weather | Player play | Weather | Player play |
    |---|---|---|---|
    | Sunny | Yes | Cloudy | Yes |
    | Rainy | No | Sunny | Yes |
    | Cloudy | Yes | Snowy | No |
    | Sunny | No | Cloudy | Yes |
    | Sunny | Yes | Rainy | No |
    | Snowy | No | Snowy | No |
    | Rainy | No | Snowy | Yes |

6. **(June 2025, Q2, 5 marks)** You are given a very small dataset of text messages, and your task is to determine whether a new message is spam or not spam (ham) using Naive Bayes.

    | Message | Label |
    |---|---|
    | Win money | Spam |
    | Free prize | Spam |
    | See you soon | Ham |
    | Call me now | Ham |

    Test the new message "Win free money" by using the Naive Bayes to classify as Spam or Ham. [5 Marks]

7. **(July 2024, Q4)** Hardik Pandya, Rishabh Pant and Surya Kumar Yadav are in the race of leading Indian cricket team in the next world cup with probabilities 0.2, 0.5 and 0.3 respectively. The probabilities of getting an increase in the match fee by Hardik, Rishabh and Surya are 0.3, 0.6 and 0.5 respectively if they become the Captain.

    If there is an increase in match fee then find the probability

    a) that it is because of Hardhik

    b) that it is because of Rishabh

    c) that it is because of Surya Kumar

8. **(January 2024, Q2b)** In a manufacturing company Machine 1 produces 40% of the items and Machine 2 and Machine 3 produces 25% and 35% of the items respectively. But from the past records it is found that 15%, 20% and 25% of the items they produce are defective. Then find

    i) Total percentage of defective produced

    ii) If a defective item is selected randomly, then find the probability that it is produced by Machine 1

    iii) If a defective item is selected randomly, then find the probability that it is not produced by Machine 2

9. **(EC-3, 5 September 2026, Set 2 Q1)** A text classifier categorizes messages into Technical (T) and Non-Technical (N).

    Training statistics:

    | Word | T | N |
    |---|---|---|
    | Data | 20 | 4 |
    | Model | 15 | 2 |
    | Meeting | 3 | 18 |

    Total Technical documents = 40

    Total Non-Technical documents = 20

    For a new message containing the words: Data, Model and Meeting, use the Naïve Bayes approach to decide whether the message is Technical or Non-Technical. [4M]

10. **(EC-3, 5 September 2026, Set 1 Q2)** The probabilities that an insurance claim originates from Regions A, B, and C are 0.40, 0.35, and 0.25 respectively. The probabilities that a claim is fraudulent are given below:

    | Region | Probability of Fraudulent Claim |
    |---|---|
    | A | 0.05 |
    | B | 0.08 |
    | C | 0.12 |

    If a randomly selected claim is found to be fraudulent, find the probability that it originated from Region C. [3M]

11. (Slides) Play tennis: 9 Yes, 5 No. Sunny 3 of 9 and 2 of 5. Hot 2 of 9 and 2 of 5. Normal humidity 6 of 9 and 1 of 5. Not windy 6 of 9 and 2 of 5. Predict.

## Answers

**Quick checks**

1. $0.7(0.12)=0.084$, $0.3(0.22)=0.066$, total $0.15$. $0.066/0.15=0.44$.
2. MAP: $0.12$ against $0.20$, the second. ML: $0.2$ against $0.5$, also the second.
3. Young: Yes $25/80$, No $20/60$. Low: Yes $18/80$, No $37/60$. Yes: $0.571(0.3125)(0.225)=0.0402$. No: $0.429(0.333)(0.617)=0.0881$. Predict No.
4. $(0+1)/(6+4)=0.1$.
5. $(2+1)/(11+14)=3/25=0.12$.
6. With: $2(5)+1=11$. Without: $2^6-1=63$.

**Practice problems**

1. $0.40,\ 0.18,\ 0.08$, total $0.66$. $0.40/0.66=0.606$.
2. $0.001(0.99)=0.00099$, $0.999(0.02)=0.01998$, total $0.02097$. $0.0472$, about 4.7%. The disease is so rare that most positives are healthy people.
3. $0.25(0.05)=0.0125$, $0.75(0.01)=0.0075$. $0.0125/0.02=0.625$.
4. 13 rows: 7 Yes, 6 No. $P(\text{Social}\mid Y)=1/7$, $P(\text{Social}\mid N)=2/6$. Scores $\frac7{13}\cdot\frac17=0.0769$ and $\frac6{13}\cdot\frac26=0.1538$. Posteriors $1/3$ and $2/3$. Predict No. [All parts, step by step: Q19](guide.html#q19)
5. $P(\text{Yes}\mid\text{Snowy})=\dfrac{(1/7)(7/14)}{4/14}=0.25$. Probably will not play.
6. Spam 4 words, Ham 6 words, $V=10$. Spam: $0.5(2/14)^3=0.00146$. Ham: $0.5(1/16)^3=0.00012$. Spam. [All parts, step by step: Q22](guide.html#q22)
7. $0.06,\ 0.30,\ 0.15$, total $0.51$. Hardik $0.1176$, Rishabh $0.5882$, Surya $0.2941$.
8. $0.06+0.05+0.0875=0.1975$. $0.06/0.1975=0.304$. $1-0.05/0.1975=0.747$.
9. Priors $40/60$, $20/60$. Technical: $0.667(0.5)(0.375)(0.075)=0.0094$. Non-Technical: $0.333(0.2)(0.1)(0.9)=0.0060$. Technical (posterior 0.61).
10. $0.020,\ 0.028,\ 0.030$, total $0.078$. $0.030/0.078=0.385$.
11. Yes: $\frac9{14}\cdot\frac39\cdot\frac29\cdot\frac69\cdot\frac69=0.0212$. No: $\frac5{14}\cdot\frac25\cdot\frac25\cdot\frac15\cdot\frac25=0.0046$. Yes (posterior 0.82).

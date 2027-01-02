# ISM Topic 1: Basics of Statistics

These notes start from the exam question. You need nothing before this page except a calculator.

**In one line:** find the centre of the data, find how spread out it is, and spot the values that do not belong.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🔴 High | Five-number summary, then say what it means | Section 3 | June 2026 Set 1 and Set 2, March 2026, Jan 2026, June 2025, Jan 2025 |
| 🔴 High | Outliers with the 1.5 × IQR rule | Section 4 | June 2026 Set 2, Jan 2026, Dec 2025 |
| 🟡 Medium | Mean, median, and which way the data leans (skew) | Sections 1, 2 | March 2026, June 2025 |
| 🟡 Medium | Standard deviation of a sample | Section 5 | Dec 2025, Jan 2025 |
| 🟢 Lower | Read a summary table (mean, S.D, 25%, 50%, 75%) | Section 6 | July 2024 |
| 🟢 Lower | Types of data and scales | Section 7 | slides, quizzes |

**Short of time?** Learn Sections 3 and 4. Almost every paper starts with this question, for 3 to 5 easy marks.

## 1. Mean, median, mode

> **The question will look like this:** Time to get ready on 10 days: 39, 29, 43, 52, 39, 44, 40, 31, 44, 35. Find the mean and the median.
>
> **What to do:** mean = add all, divide by how many. Median = **sort first**, then take the middle.

**Sorted:** 29, 31, 35, 39, **39, 40**, 43, 44, 44, 52. So $n=10$.

| Measure | How | Answer |
|---|---|---|
| **Mean** $\bar x$ | $396/10$ | $\mathbf{39.6}$ |
| **Median** | $n$ is even: average the 5th and 6th values, $(39+40)/2$ | $\mathbf{39.5}$ |
| **Mode** | the value that appears most: 39 and 44, twice each | two modes |

If $n$ is odd, the median is the single middle value.

**From a frequency table:** $\bar x=\dfrac{\sum fx}{\sum f}$. TV hours 1, 2, 3 for 104, 130, 98 children: $(104+260+294)/332=1.98$ hours.

**Why the mean is "affected by extreme scores".** Five salaries in thousands: 30, 32, 35, 38, 40. Mean 35, median 35. Now the last one becomes 400:

| | Mean | Median |
|---|---|---|
| Before | 35 | 35 |
| After | **107** | **35** |

The mean adds every value, so one huge value drags it. The median only looks at the middle position.

| Use | When |
|---|---|
| Mean | numbers, no extreme values |
| Median | skewed data or outliers (salaries, house prices), ordered categories |
| Mode | names and categories (most common blood group) |

**Common mistake:** finding the median without sorting.

**Quick check 1.** Find the mean and median of 4, 8, 6, 5, 3, 7, 9.

## 2. Skewness: which way does the data lean?

> **The question in short:** Determine whether the distribution is right-skewed or left-skewed using mean and median. [Read it exactly as printed: Q3](guide.html#q3)
>
> **What to do:** compute both and compare. The mean moves toward the long tail.

{{plots}}
{{skew: left | Left (negative) skew }}
{{skew: sym | Symmetric }}
{{skew: right | Right (positive) skew }}
{{/plots}}

| Compare | Shape | Name |
|---|---|---|
| mean > median | long tail on the **right**, a few very large values | **right** or **positive** skew |
| mean = median | both sides equal | symmetric |
| mean < median | long tail on the **left**, a few very small values | **left** or **negative** skew |

**Trick:** the mean chases the tail. Look where the mean went, and that is the name of the skew.

**The rule of thumb:** $\text{Mode}\approx3\,\text{Median}-2\,\text{Mean}$. It is "empirical": seen in many real data sets with a mild skew, not proved. Mean 50 and median 45 give mode $\approx135-100=35$.

**Quick check 2.** Mean 23, median 22. Which skew, and roughly what mode?

## 3. Five-number summary

> **The question in short:** Waiting times 2.15, 4.50, 1.20, 6.00, 3.45, 5.10, 2.50, 4.20, 1.50, 6.50. Determine Minimum, Q1, Median, Q3, Maximum, and interpret. (June 2026 Set 2, 3 marks) [Read it exactly as printed: Q2](guide.html#q2)
>
> **What to do:** sort, find each **position**, then read the value at that position.

$$\boxed{\text{position of }Q_k=\frac{k(n+1)}4}$$

$Q_1$ is the value with 25% of the data below it. $Q_2$ is the median (50%). $Q_3$ has 75% below it.

**Step 1: Sort, and write the position numbers.** $n=10$.

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Value | 1.20 | 1.50 | 2.15 | 2.50 | 3.45 | 4.20 | 4.50 | 5.10 | 6.00 | 6.50 |

**Step 2: $Q_1$.** Position $11/4=2.75$. This is 0.75 of the way from the 2nd to the 3rd value.

$$Q_1=1.50+0.75(2.15-1.50)=\mathbf{1.9875}$$

**Step 3: Median.** Position $5.5$: $(3.45+4.20)/2=\mathbf{3.825}$.

**Step 4: $Q_3$.** Position $33/4=8.25$. This is 0.25 of the way from the 8th to the 9th.

$$Q_3=5.10+0.25(6.00-5.10)=\mathbf{5.325}$$

**Answer:** Min 1.20, $Q_1$ 1.9875, Median 3.825, $Q_3$ 5.325, Max 6.50.

{{box: 1.2,1.99,3.83,5.33,6.5 | | Box plot of the waiting times (minutes) }}

**The interpretation (this is where the last mark is):**

- **Centre:** half of the risks get a response within about 3.8 minutes.
- **Middle half:** 50% of the responses take between 2.0 and 5.3 minutes.
- **Spread and slowest:** the slowest takes 6.5 minutes, about five times the fastest (1.2). So the speed varies, but nothing is extreme.

**Another method exists.** Some books take $Q_1$ as the median of the lower half. Here it gives 2.15 and 5.10. The official key says other methods are accepted. Use the $(n+1)$ method from the slides and **write its name**.

**Common mistake:** writing the position (2.75) as the answer. The position tells you where to look. The value there is the answer.

**Quick check 3.** For 11, 12, 13, 16, 16, 17, 17, 18, 21 find $Q_1$, the median and $Q_3$.

## 4. IQR and outliers

> **The question in short:** Identify whether any potential outliers exist using the IQR method. (June 2026 Set 2, 2 marks) [Read it exactly as printed: Q2](guide.html#q2)
>
> **What to do:** build two fences. Any value outside a fence is an outlier.

$$\text{IQR}=Q_3-Q_1\qquad\text{lower fence}=Q_1-1.5\,\text{IQR}\qquad\text{upper fence}=Q_3+1.5\,\text{IQR}$$

**Worked example (January 2026).** Daily output 190, 230, 240, 245, 250, 265, 270, 280, 285, 380. Here $Q_1=237.5$ and $Q_3=281.25$.

| Step | Working | Result |
|---|---|---|
| IQR | $281.25-237.5$ | $43.75$ |
| $1.5\times$ IQR | $1.5\times43.75$ | $65.625$ |
| Lower fence | $237.5-65.625$ | $171.875$ |
| Upper fence | $281.25+65.625$ | $346.875$ |
| Check | smallest $190>171.875$ ✓, largest $380>346.875$ ✗ | **380 is an outlier** |

{{box: 190,237.5,257.5,281.25,285 | 380 | The whisker stops at 285, and 380 is drawn alone }}

**What to say about it:** *"380 is far from the other nine days, so it is not a routine change. It may be an extra shift or a recording error, and should be checked before it is used."*

- **Quartile deviation** $=\text{IQR}/2$.
- **Extreme outlier:** beyond $3\times$ IQR instead of $1.5\times$.
- The IQR ignores the smallest and largest quarter, so one extreme value does not change it. The range (max − min) changes a lot.

**Common mistake:** using the median in the fences. The fences start from $Q_1$ and $Q_3$.

**Quick check 4.** $Q_1=20$, $Q_3=30$. Find the fences. Is 47 an outlier?

## 5. Variance and standard deviation

> **The question in short:** Compute the sample standard deviation of 7, 4, 20, 23, 25, 19, 30, 30, 40, 56. (December 2025) [Read it exactly as printed: Q5](guide.html#q5)
>
> **What to do:** mean → distance from the mean → square → add → divide by $n-1$ → square root.

| | Population (everyone) | Sample (the few we measured) |
|---|---|---|
| Mean | $\mu$ (mu) | $\bar x$ (x bar) |
| Variance | $\sigma^2=\dfrac{\sum(x-\mu)^2}N$ | $s^2=\dfrac{\sum(x-\bar x)^2}{\mathbf{n-1}}$ |
| Standard deviation | $\sigma=\sqrt{\sigma^2}$ | $s=\sqrt{s^2}$ |

**Trick:** Greek letters are for the whole group. English letters are for the sample.

**Worked example.** 2, 8, 5, 3, 7, 8, 5, 2, 5. The mean is $45/9=5$.

| $x$ | 2 | 8 | 5 | 3 | 7 | 8 | 5 | 2 | 5 | Sum |
|---|---|---|---|---|---|---|---|---|---|---|
| $x-\bar x$ | −3 | 3 | 0 | −2 | 2 | 3 | 0 | −3 | 0 | **0** |
| square | 9 | 9 | 0 | 4 | 4 | 9 | 0 | 9 | 0 | **44** |

$$s^2=\frac{44}{9-1}=5.5\qquad s=\sqrt{5.5}=\mathbf{2.345}$$

**Why square?** Look at the middle row. The distances always add to 0, so their average says nothing. Squares do not cancel.

**Why $n-1$ and not $n$?**

- The sample mean is made from the same few values, so the values sit closer to $\bar x$ than to the real $\mu$. Dividing by $n$ gives an answer that is too small on average. That is what **underestimate** and **biased** mean. Dividing by $n-1$ corrects it.
- Why exactly 1? We used the data once, to find one number, $\bar x$. If three values have mean 5 and two of them are 4 and 7, the third must be 4. It is not free. Only $n-1$ values are free: the **degrees of freedom**.

**What $s$ tells you:** the usual distance of a value from the mean. Exam mean 60 and $s=10$: a mark of 80 is 2 standard deviations above the mean. That is how the mean and $s$ together rebuild the scale: 40, 50, **60**, 70, 80.

**Coefficient of variation:** $\text{CV}=\dfrac s{\bar x}\times100\%$. It compares groups with different means or units. **Smaller CV = more consistent.**

**Common mistake:** forgetting the square root, or dividing by $n$ when the question says **sample**.

**Quick check 5.** Four scores have $\sum(x-\bar x)^2=24$. Find $s^2$ as a sample, and $\sigma^2$ as a population.

## 6. Reading a summary table

> **The question in short:** A table gives count, mean, S.D, 25%, 50%, 75%, min and max for four columns. Write at least three inferences. (July 2024, 3 marks) [Read it exactly as printed: Q6](guide.html#q6)
>
> **What to do:** do three checks: CV, mean against median, and fences.

July 2024, two of the four columns:

| | HHV | WBN |
|---|---|---|
| Count | 908 | 900 |
| Mean, S.D | 150, 10 | 65, 5 |
| 25%, 50%, 75% | 90, 120, 130 | 25, 65, 70 |
| Min, Max | 30, 160 | 15, 75 |

1. **Consistency (CV).** HHV $10/150=6.7\%$, WBN $5/65=7.7\%$. HHV varies less relative to its mean.
2. **Skew.** HHV: mean 150 > median 120, positive skew. WBN: 65 = 65, symmetric.
3. **Outliers.** HHV fences: $90-60=30$ and $130+60=190$. The minimum 30 is exactly on the fence, so watch it. WBN fences: $25-67.5=-42.5$ and $70+67.5=137.5$. No outliers.
4. **Missing values.** The counts differ (908 and 900), so 8 values are missing in WBN.

**Quick check 6.** Data A: mean 50, $s=5$. Data B: mean 200, $s=10$. Which one is more consistent?

## 7. Types of data and the four scales

> **The question will look like this:** Is temperature in °C interval or ratio? Why?
>
> **What to do:** ask three questions in order: can I sort it? are the gaps equal? does 0 mean "none"?

| Data | Type | Example |
|---|---|---|
| Categorical | names or groups | blood group, party |
| Numerical, **discrete** | **counted** | number of children |
| Numerical, **continuous** | **measured** | height, time |

| Scale | Order? | Equal gaps? | True zero? | Example |
|---|---|---|---|---|
| **N**ominal | no | no | no | eye colour |
| **O**rdinal | yes | no | no | poor, good, excellent |
| **I**nterval | yes | yes | **no** | temperature in °C |
| **R**atio | yes | yes | **yes** | weight, salary, age |

**Trick: "NOIR"** (black in French), from weakest to strongest.

**True zero** means 0 = "nothing there". 0 kg is no weight, so 20 kg is twice 10 kg. But 0 °C is only the freezing point of water, not "no heat". So 40 °C is **not** twice as hot as 20 °C.

**Real limits.** A continuous value is rounded when we write it. A recorded 7 means anything from 6.5 to 7.5. For continuous data, the range is (upper limit of the largest) − (lower limit of the smallest). For counts, it is only max − min.

**Quick check 7.** Name the scale: jersey number, movie stars (1 to 5), year of birth, distance.

## Practice problems

1. **(June 2026 Set 1, Q1a, 3 marks)** a) A telecom company is assessing the performance of its customer support center using the following customer waiting times (in minutes):

    2.1, 3.5, 4.0, 5.2, 6.8, 2.9, 3.0, 4.5, 7.2, 8.0, 1.5, 2.8, 3.7, 4.9, 6.0, 7.5, 2.2, 3.3, 4.1, 5.8

    (i) Calculate the five-number summary for the data. [2 Marks]

    (ii) Interpret the results and discuss what they indicate about: [1 Mark]

    a) Customer service efficiency.

    b) The presence of unusually long waiting times.

2. **(March 2026, Q1, 3 marks)** The daily income (in ₹) of 12 small shop owners is: 200, 220, 240, 260, 280, 300, 320, 350, 400, 600, 900, 1500.

    (a) Calculate Q1, Q3, and the Inter Quartile range. [1.5M]

    (b) Determine whether the distribution is right-skewed or left-skewed using mean and median. [1.5M]

3. **(December 2025, Q1, 5 marks)** The data below represent the total fat (in grams per serving) for a random sample of 10 chicken sandwiches from various fast-food chains:

    7, 4, 20, 23, 25, 19, 30, 30, 40, 56

    a. Compute the mean, median, sample standard deviation and interquartile range (IQR). Using the 1.5 × IQR criterion, identify any potential outliers. [3 marks]

    b. Synthesize your findings from the above to draw statistically sound conclusions regarding the central tendency, dispersion, and variability of total fat content in chicken sandwiches. Comment on the implications for nutritional consistency and quality control in fast-food offerings. [2 marks]

4. **(June 2025, Q1)** Consider marks of the student out of 30:

    28, 12, 10, 22, 18, 18, 17, 15, 16, 15, 14, 15, 16, 17, 18

    Determine the mean and five-number summary. Based on the results obtained, comment on the symmetry of the data. [3 Marks]

5. **(January 2025, Q1b)** b) The SpaceX space program lasted from 2020 until 2024 and included 13 launches. The missions lasted from as little as 7 hours to as long as 301 hours. The duration of each launch is listed below: 9, 195, 241, 301, 216, 260, 7, 244, 192, 147, 10, 295, 142. Find the mean, standard deviation of the launch times. [2 Marks]

6. (Slides) Noise levels: $Q_1=57.8$, $Q_3=70.4$, min 55.3, max 83.0. Any outliers?

7. Population 2, 4, 6, 8. Find $\mu$ and $\sigma^2$. Then take the sample 6, 8 and find $s^2$.

8. A class has mean 40 and median 48. Which skew is it, and is the mean or the median a better centre?

9. True or false: "The standard deviation is the distance from the mean to the farthest point."

10. Same mean, but $s_1=2.3$ and $s_2=4.1$. Two production machines. Which would you buy, and why?

## Answers

**Quick checks**

1. Mean $42/7=6$. Sorted: 3, 4, 5, **6**, 7, 8, 9. Median 6.
2. Mean > median, so a slight right (positive) skew. Mode $\approx3(22)-2(23)=20$.
3. Position of $Q_1$ is $10/4=2.5$: $(12+13)/2=12.5$. Median is the 5th value, 16. Position of $Q_3$ is 7.5: $(17+18)/2=17.5$.
4. IQR $=10$. Fences $20-15=5$ and $30+15=45$. Yes, 47 is above 45.
5. $s^2=24/3=8$. $\sigma^2=24/4=6$.
6. CV: A $=10\%$, B $=5\%$. B is more consistent, even though its $s$ is bigger.
7. Nominal, ordinal, interval, ratio.

**Practice problems**

1. $n=20$. Position of $Q_1$ is 5.25: $2.9+0.25(3.0-2.9)=2.925$. Median $(4.0+4.1)/2=4.05$. Position of $Q_3$ is 15.75: $5.8+0.75(6.0-5.8)=5.95$. Min 1.5, max 8.0. IQR 3.025, fences $-1.61$ and $10.49$. No outliers. [All parts, step by step: Q1](guide.html#q1)
2. Position 3.25: $Q_1=240+0.25(20)=245$. Position 9.75: $Q_3=400+0.75(200)=550$. IQR $=305$. Mean $5570/12=464.17$, median $(300+320)/2=310$. Mean > median: right-skewed. (Upper fence 1007.5, so 1500 is an outlier.) [All parts, step by step: Q3](guide.html#q3)
3. Sorted: 4, 7, 19, 20, 23, 25, 30, 30, 40, 56. Mean $254/10=25.4$. Median 24. $\sum(x-\bar x)^2=2064.4$, $s=\sqrt{2064.4/9}=15.15$. $Q_1=16$, $Q_3=32.5$, IQR 16.5. Fences $-8.75$ and $57.25$. No outliers. [All parts, step by step: Q5](guide.html#q5)
4. Mean $251/15=16.73$. Min 10, $Q_1=15$ (4th), median 16 (8th), $Q_3=18$ (12th), max 28. Mean > median: slight positive skew. IQR 3, fences 10.5 and 22.5, so 10 and 28 are outliers.
5. Mean $2259/13=173.77$. $\sum(x-\bar x)^2=133846.3$, $s=\sqrt{133846.3/12}=105.61$.
6. IQR 12.6, fences $57.8-18.9=38.9$ and $70.4+18.9=89.3$. Both 55.3 and 83.0 are inside. No outliers.
7. $\mu=5$, $\sigma^2=(9+1+1+9)/4=5$. Sample: $\bar x=7$, $s^2=(1+1)/1=2$.
8. Mean < median: left (negative) skew. The median, because a few very low marks pull the mean down.
9. False. It is the usual (standard) distance of the values from the mean.
10. The first machine. The same average with a smaller spread means more consistent output.

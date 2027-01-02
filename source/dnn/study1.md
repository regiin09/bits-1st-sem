# DNN Topic 1: Introduction to Deep Learning

These notes start from the exam question. Nothing is needed before this page.

**In one line:** deep learning is machine learning with neural networks of many layers. The layers learn useful features from raw data by themselves.

## What the exam asks from this topic

| Priority | Question | Where | Seen in |
|---|---|---|---|
| 🟡 Medium | Why deep learning and not traditional ML, for a given company | Section 2 | June 2026 Set 2 Q1a |
| 🟡 Medium | Why are the accuracies low, and what would you build | Section 5 | June 2026 Set 1 Q1a |
| 🟢 Lower | Identify the type of task and the output layer | Section 4 | part of most design questions |
| 🟢 Lower | The four components of a learning system | Section 3 | slides, Module 1 |

**Short of time?** Read sections 2 and 4 only. This topic gave 0 marks on its own in both September 2026 papers. But "which kind of problem is this?" (section 4) starts almost every design question.

## 1. AI, ML and DL

> **The question will look like this:** Explain the difference between AI, ML and DL.
>
> **What to do:** say that each one sits inside the other, then give one example of each.

| Name | Meaning | Example |
|---|---|---|
| **AI** | Any method that makes a machine act intelligently, even fixed rules | a chess program with written rules |
| **ML** | AI that learns from data | a house price model |
| **DL** | ML that uses neural networks with many layers | face recognition |

So **AI ⊃ ML ⊃ DL**. All deep learning is machine learning. Not all machine learning is deep learning.

**Quick check 1.** A spam filter uses 20 rules written by a person. Is it AI, ML or DL?

## 2. Why deep learning, and why now

> **The question in short:** Explain why deep learning would be preferred over traditional ML for large-scale datasets. What advantages does it offer? [Read it exactly as printed: Q2](guide.html#q2)
>
> **What to do:** give four points, and connect each one to the story in the question.

| Point | Traditional ML | Deep learning |
|---|---|---|
| **Features** | A person designs them | Learned automatically |
| **More data** | Improvement stops early | Keeps improving |
| **Patterns** | Simple or hand-made interactions | Complex non-linear patterns |
| **Data type** | Mostly tables | Also images, text and sound |
| **Computer** | A normal CPU | Needs a GPU |
| **Easy to explain?** | Often yes | Hard ("black box") |

**Why now?** Three things came together: big **data**, fast **GPUs**, and better **algorithms** (ReLU, good initialisation, dropout).

### Exam question (June 2026 Set 2, Q1a)

> **The actual question:** Explain why deep learning would be preferred over traditional ML for predicting subscriber churn and platform preference with large-scale OTT subscriber datasets.

**Answer in the story's words:** (1) It learns features from raw watch history, with no hand-made columns. (2) Millions of subscribers: deep networks keep improving with more data. (3) Churn depends on combinations, such as low watch time **and** a price rise. Hidden layers learn them. (4) The same method handles viewing logs, text reviews and pictures.

**When is DL a bad choice?** Small tables (a few hundred rows), when you must explain each decision, or when there is no GPU. Then use logistic regression or random forest.

**Common mistake:** writing "DL is always better". On a small table it often overfits.

**Quick check 2.** A clinic has 150 patients and 8 columns, and the doctor must see the reason for each decision. DL or traditional ML?

## 3. The four components

> **The question will look like this:** Name the four components of a deep learning system for this problem.
>
> **What to do:** Data, Model, Objective function, Learning algorithm. Give the actual one for each.

| Component | Question it answers | Example: digit recognition |
|---|---|---|
| **Data** | What do we learn from? | 60,000 labelled digit images |
| **Model** | What turns input into output? | a network 784-128-64-10 |
| **Objective function** (loss) | How wrong are we? | categorical cross-entropy |
| **Learning algorithm** | How do we improve? | mini-batch gradient descent |

Remember: **Do My Own Learning**.

**The training loop** uses all four: take data → model predicts → loss measures → algorithm changes the weights → repeat.

**Quick check 3.** "We use mean squared error." Which component is this?

## 4. What kind of problem is it?

> **The question in short:** State the nature of the problem and choose the output layer. [Read it exactly as printed: Q28](guide.html#q28)
>
> **What to do:** ask what the answer looks like.

| The answer is… | Type | Output layer | Example |
|---|---|---|---|
| a number | Regression | 1 neuron, no activation | house price |
| yes or no | Binary classification | 1 neuron, sigmoid | churn or not |
| exactly one of $K$ | Multi-class | $K$ neurons, softmax | digit 0 to 9 |
| any number of labels | Multi-label | $K$ neurons, sigmoid on each | film genres |

**Types of learning:**

- **Supervised:** the right answers are given.
- **Unsupervised:** no answers, find groups or patterns.
- **Reinforcement:** act, get rewards, improve.

**Which network?**

| Data | Network |
|---|---|
| table | feedforward network (MLP) |
| image | CNN |
| text, sound, time series | RNN or transformer |
| image and text together | hybrid |

**Common mistake:** choosing softmax for a photo that can have **several** tags. Several labels at once means sigmoid on each.

**Quick check 4.** A news article can be tagged with any of 6 topics, more than one at a time. How many output neurons, and which activation?

## 5. "Why is the accuracy low?" questions

> **The question in short:** Three teams get 60%, 62% and 58% on the same data. Explain why. Can it be better? Recommend a model. [Read it exactly as printed: Q1](guide.html#q1)
>
> **What to do:** talk about the **data** first, then the features, then the models. Then recommend a network with layer names, activations and loss.

**Checklist, "DIFM":** **D**ata quality, class **I**mbalance, **F**eatures, **M**odel limits.

The full answer is in the [guide, Q1](guide.html).

**Why accuracy alone can fool you.** 95 healthy and 5 sick patients. A model that always says "healthy" gets 95% and finds nobody. Use recall and F1.

**Quick check 5.** 1,000 patients, 10 have the disease. A model says "healthy" for all. Accuracy? Recall?

## Practice problems

1. Put these in the right order from big to small: DL, AI, ML.

2. For each, give the type of task, the number of output neurons and the activation: (a) tomorrow's temperature, (b) cat, dog or bird, (c) fraud or not, (d) all objects present in a photo out of 20.

3. A company has 5 million product photos and wants to sort them into 40 categories. Give four reasons to choose deep learning.

4. Name the four components for a network that predicts house prices.

5. A colleague wants a 10-layer network for a table with 300 rows. What do you say?

6. **(June 2026 Set 1, Q1a, 3 marks)** A healthcare technology company is developing an AI-based diagnostic system to classify patient records as **Disease: Positive** or **Disease: Negative**, with the goal of achieving higher predictive accuracy. Three independent teams evaluated different machine learning approaches on the same dataset, yielding the following results:

    | Team | ML Model proposed | Accuracy |
    |---|---|---|
    | A | Naïve Bayes classifier | 60% |
    | B | Random Forest classifier | 62% |
    | C | SVM classifier | 58% |

    Based on the above scenario, answer the following:

    i) Analyze and explain the potential factors contributing to the modest accuracy levels observed across all three models. Consider aspects such as data quality, class imbalance, feature engineering, and model limitations. [1 Mark]

    ii) Critically evaluate whether it is feasible to develop a superior AI model that outperforms all three proposed solutions. Support your answer with appropriate justification. [1 Mark]

    iii) If improvement is achievable, recommend a more effective AI model or architecture, explaining why it would likely yield better diagnostic performance in this medical classification context. [1 Marks]

7. A robot learns to walk by trying, falling and getting a score. Which type of learning?

8. Why is feature learning useful for images?

## Answers

**Quick checks**

1. AI, but not ML or DL. The rules are written by a person, nothing is learned from data.
2. Traditional ML, for example logistic regression or a small decision tree. The data is small and the decision must be explained.
3. The objective function (loss).
4. 6 output neurons with sigmoid on each, because several topics can be true together.
5. Accuracy $990/1000=99\%$. Recall $0/10=0$. The accuracy looks great and the model is useless.

**Practice problems**

1. AI, ML, DL.
2. (a) Regression, 1 neuron, no activation. (b) Multi-class, 3 neurons, softmax. (c) Binary, 1 neuron, sigmoid. (d) Multi-label, 20 neurons, sigmoid on each.
3. Photos are raw pixels, so features must be learned. 5 million examples are enough to train a deep network. Early layers find edges and later layers find objects. The work runs in parallel on GPUs, and a pre-trained CNN can be reused.
4. Data: houses with features and known prices. Model: a feedforward network with 1 linear output. Objective: mean squared error. Learning algorithm: mini-batch gradient descent.
5. It will probably overfit: far more weights than rows. Start with linear or tree models, or a very small network with regularisation, and compare on validation data.
6. The models work in very different ways, so a common ceiling points to what they share: the data. Check missing or noisy values, wrong labels, class imbalance, and whether the features carry information about the disease. [All parts, step by step: Q1](guide.html#q1)
7. Reinforcement learning: actions and rewards.
8. A person cannot write a rule for every shape, light and angle. The network learns edges, then parts, then objects from the pixels.

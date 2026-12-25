/**
 * Greach Impact Academy — Statistics for Data Analysts (Self-Paced 24-Lesson Curriculum)
 * 6 Modules x 4 Lessons (STA_1 .. STA_24) — each module has its OWN visual .xlsx workbook,
 * its OWN live lab dataset/mode, and its OWN 4-step Guided Walkthrough!
 */
(function () {
  'use strict';

  const MODULE_META = {
    mod1: {
      moduleNum: 1,
      shortLabLabel: 'Module 1 EDA Lab',
      badge: 'MODULE 1 LIVE LAB • Data Types (NOIR), Sampling & Exploratory Data Analysis',
      name: 'Module 1 Workbook: Data Foundations & EDA (.xlsx)',
      fileName: 'Stats_M1_Data_Foundations_Workbook.xlsx',
      filePath: 'downloads/Stats_M1_Data_Foundations_Workbook.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultTab: 'desc',
      presetData: '42, 48, 51, 55, 55, 60, 62, 65, 68, 72, 75, 81, 88, 94',
      description: '20-row retail EDA dataset classifying Nominal, Ordinal & Ratio scales + live AVERAGE/MEDIAN/MIN/MAX formulas & bar chart.'
    },
    mod2: {
      moduleNum: 2,
      diagramKey: 'stats_bell_iqr',
      shortLabLabel: 'Module 2 IQR & Outliers Lab',
      badge: 'MODULE 2 LIVE LAB • Mean vs Median, Sample SD, Exact Quartiles & 1.5×IQR Outlier Fences',
      name: 'Module 2 Workbook: Spread, Quartiles & Outliers (.xlsx)',
      fileName: 'Stats_M2_Spread_Outliers_IQR_Workbook.xlsx',
      filePath: 'downloads/Stats_M2_Spread_Outliers_IQR_Workbook.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultTab: 'desc',
      presetData: '18, 22, 24, 25, 28, 30, 32, 35, 38, 42, 850',
      description: 'Skewed retail orders with an extreme ₦850k whale order — live QUARTILE.INC, STDEV.S, 1.5×IQR outlier flagger & chart.'
    },
    mod3: {
      moduleNum: 3,
      diagramKey: 'stats_bell_iqr',
      shortLabLabel: 'Module 3 Normal & Z-Score Lab',
      badge: 'MODULE 3 LIVE LAB • Normal Distribution, 68-95-99.7 Rule & Z-Score Standardization',
      name: 'Module 3 Workbook: Probability & Normal Bell Curve (.xlsx)',
      fileName: 'Stats_M3_Probability_Distributions_Workbook.xlsx',
      filePath: 'downloads/Stats_M3_Probability_Distributions_Workbook.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultTab: 'desc',
      presetData: '52, 58, 61, 64, 67, 69, 70, 71, 73, 76, 79, 82, 88',
      description: 'Interactive Z-Score & NORM.DIST percentile workbook with a live Bell Curve line chart spanning μ ± 3σ.'
    },
    mod4: {
      moduleNum: 4,
      shortLabLabel: 'Module 4 Confidence Interval Lab',
      badge: 'MODULE 4 LIVE LAB • Central Limit Theorem, Standard Error & 95% Confidence Intervals',
      name: 'Module 4 Workbook: Sampling & Confidence Intervals (.xlsx)',
      fileName: 'Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx',
      filePath: 'downloads/Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultTab: 'desc',
      presetData: '38, 40, 41, 41, 42, 42, 43, 44, 45, 46',
      description: 'Live 95% Confidence Interval & Sample Size (n) workbook showing how larger samples shrink Margin of Error + chart.'
    },
    mod5: {
      moduleNum: 5,
      shortLabLabel: 'Module 5 A/B p-Value Lab',
      badge: 'MODULE 5 LIVE LAB • Hypothesis Testing, Z-Statistic & Two-Proportion A/B Test p-Value',
      name: 'Module 5 Workbook: Hypothesis Testing & A/B Test (.xlsx)',
      fileName: 'Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx',
      filePath: 'downloads/Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultTab: 'ab',
      presetData: '2.4, 2.8, 3.1, 3.3, 3.5, 3.5, 3.9, 4.1, 4.4, 4.8',
      description: 'Interactive Control vs Variant A/B experiment workbook computing Lift %, Z-Score, Two-Tailed p-Value & α = 0.05 verdict.'
    },
    mod6: {
      moduleNum: 6,
      shortLabLabel: 'Module 6 Regression Capstone',
      badge: 'MODULE 6 LIVE LAB • Pearson Correlation (r), Linear Regression Forecasting & Capstone Audit',
      name: 'Module 6 Workbook: Correlation & Regression Capstone (.xlsx)',
      fileName: 'Stats_M6_Correlation_Regression_Capstone.xlsx',
      filePath: 'downloads/Stats_M6_Correlation_Regression_Capstone.xlsx',
      extLabel: 'Excel (.xlsx)',
      defaultTab: 'reg',
      presetData: '520, 610, 740, 860, 980, 1140, 890, 1210, 1320, 1490, 1640, 1860',
      description: '12-month Ad Spend vs Revenue regression workbook with live CORREL, RSQ, SLOPE, INTERCEPT, Revenue forecast & Scatter Chart.'
    }
  };

  const MODULE_TOURS = {
    mod1: [
      { id: 's1_in', badge: '1', title: 'Live Dataset Input', whatItIs: 'Comma-separated sample observations (e.g., 14 retail order amounts in ₦ thousands) representing a Ratio-scale numeric variable.', whatToTry: 'Type a new number like ", 120" at the end of the input box and watch Count (n), Mean, and the Histogram update instantly!', howYourself: 'Open Stats_M1_Data_Foundations_Workbook.xlsx and inspect Raw_Retail_M1 to see how each column is tagged Nominal, Ordinal, or Ratio.' },
      { id: 's1_kpi', badge: '2', title: '6 EDA KPI Tiles', whatItIs: 'Instant Exploratory Data Analysis summary: sample count (n), Mean, Median, Mode, Sample Standard Deviation (s), and exact IQR.', whatToTry: 'Compare Mean (65.43) vs Median (63.50) — because they are close, this dataset is fairly balanced!', howYourself: 'Use =COUNTA(), =AVERAGE(), =MEDIAN(), =MIN(), and =MAX() before building any chart.' },
      { id: 's1_hist', badge: '3', title: '5-Bin Histogram', whatItIs: 'Groups raw numbers into 5 equal-width buckets so you can visually spot skewness, gaps, or unusual clusters.', whatToTry: 'Click the "Exam Scores" preset button and watch the distribution bars shift smoothly.', howYourself: 'In Excel, select your numeric column -> Insert -> Statistic Chart -> Histogram.' }
    ],
    mod2: [
      { id: 's2_out', badge: '1', title: 'Whale Outlier Test (850!)', whatItIs: 'Module 2 loads a skewed retail dataset where 10 normal orders are ₦18k–₦42k and ONE corporate order is ₦850k!', whatToTry: 'Look at Mean (104.00) vs Median (30.00) — ONE outlier tripled the Mean! Now delete ", 850" and watch the Mean drop right back to 29.40!', howYourself: 'Report Median + IQR whenever Mean is more than 15% higher than Median (Lesson 5 & 7).' },
      { id: 's2_iqr', badge: '2', title: 'Exact QUARTILE.INC & Fences', whatItIs: 'Uses linear interpolation matching Excel QUARTILE.INC and Python NumPy to compute Q1, Q3, IQR, and 1.5×IQR Outlier Fences.', whatToTry: 'Check the Outlier Fences bar right below the KPIs — it mathematically flags 850 as an outlier outside [3.75, 57.75]!', howYourself: 'Open Stats_M2_Spread_Outliers_IQR_Workbook.xlsx to see =QUARTILE.INC(C6:C16,1) & =IF(OR(C6<Lower,C6>Upper),"OUTLIER","Normal").' },
      { id: 's2_sd', badge: '3', title: 'Sample Std Dev (n − 1)', whatItIs: 'Measures average spread around the mean using Bessel\'s correction (n − 1) so sample estimates stay unbiased.', whatToTry: 'Compare SD with 850 included (247.49) vs removed (7.49) — SD is also sensitive to outliers!', howYourself: 'Always use =STDEV.S() in Excel (never STDEV.P) when analyzing a sample.' }
    ],
    mod3: [
      { id: 's3_bell', badge: '1', title: 'Symmetric Bell Distribution', whatItIs: 'Module 3 pre-loads bell-shaped test scores centered around Mean = 70 with Standard Deviation ≈ 10.', whatToTry: 'Inspect the 5-bin histogram — notice how the tallest bar sits right in the middle and tapers symmetrically on both sides!', howYourself: 'Open Stats_M3_Probability_Distributions_Workbook.xlsx to explore the live Bell Curve chart and NORM.DIST().' },
      { id: 's3_z', badge: '2', title: 'Z-Score Standardization', whatItIs: 'Z = (x − Mean) / SD converts any raw number into "how many standard deviations above or below average" it sits.', whatToTry: 'On our Mean=70, SD=10 data, a score of 90 has Z = (90−70)/10 = +2.0 (top ~2.5% of all scores!).', howYourself: 'Use =STANDARDIZE(x, Mean, SD) or =(x - Mean)/SD in Excel.' }
    ],
    mod4: [
      { id: 's4_ci', badge: '1', title: 'Standard Error & 95% CI', whatItIs: 'Shows the range where the true population average likely sits: Sample Mean ± 1.96 × (s / √n).', whatToTry: 'Look at the Module 4 Confidence Interval readout right inside the lab — add more values near 42 to watch Standard Error shrink!', howYourself: 'Open Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx and change Sample Size (n) from 25 to 400 to watch Margin of Error cut by 4×!' },
      { id: 's4_exec', badge: '2', title: 'Executive Decision Summary', whatItIs: 'Translates raw statistical bounds into a clear sentence any CEO immediately trusts.', whatToTry: 'Notice how the lab prints the exact 95% CI sentence ready to paste into a slide deck.', howYourself: 'Always report "95% confident true average is between X and Y" rather than raw SD alone.' }
    ],
    mod5: [
      { id: 's5_ab', badge: '1', title: 'Control (A) vs Variant (B)', whatItIs: 'Compares conversion rates between your current webpage/campaign (Control A) and a new version (Variant B).', whatToTry: 'Try changing Variant Conversions (c₂) from 72 down to 55 — watch the p-Value jump above 0.05 and the verdict switch from Green to Amber!', howYourself: 'Open Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx to see the exact pooled Z-test formula in Excel.' },
      { id: 's5_p', badge: '2', title: 'Two-Tailed p-Value & α = 0.05', whatItIs: 'p-Value measures how likely you would see this difference purely by random luck if A and B were actually identical.', whatToTry: 'Whenever p < 0.05, evidence is strong enough to Reject H₀ and roll out Variant B with 95% confidence!', howYourself: 'In Excel use =2*(1-NORM.S.DIST(ABS(Z),TRUE)) to compute exact two-tailed p-values.' }
    ],
    mod6: [
      { id: 's6_reg', badge: '1', title: 'Ad Spend → Revenue Forecast', whatItIs: 'Uses Simple Linear Regression (Ŷ = β0 + β1 × X) to predict next month\'s revenue from any marketing budget.', whatToTry: 'Change the "Test Ad Spend (₦k)" input in the Module 6 Regression Lab (e.g., 500 -> 750) and watch Predicted Revenue update instantly!', howYourself: 'Open Stats_M6_Correlation_Regression_Capstone.xlsx to inspect =CORREL(), =RSQ(), =SLOPE(), and =INTERCEPT().' },
      { id: 's6_r2', badge: '2', title: 'Pearson r & R-Squared (R²)', whatItIs: 'r measures direction & strength (−1 to +1); R² tells you what % of revenue movement is explained by Ad Spend.', whatToTry: 'Verify R² = 99.6% on our Ad Spend dataset — meaning almost all revenue variation tracks Ad Spend linearly.', howYourself: 'Remember Lesson 21: high correlation is a strong signal, but always check confounding factors before claiming causation!' }
    ]
  };

  function makeLesson(id, title, duration, concept, whyItMatters, glossary, steps, formula, breakdown, proTip, commonMistake, practiceTask, quiz) {
    return { id, title, duration, concept, whyItMatters, glossary, steps, formula, breakdown, proTip, commonMistake, practiceTask, quiz };
  }

  const CURRICULUM = [
    {
      module: 'Module 1: Statistical Thinking & Data Types',
      tag: 'MODULE 1 • FOUNDATIONS',
      modKey: 'mod1',
      lessons: [
        makeLesson(
          'STA_1', '1. Why Statistics Powers Data Analytics', '14 min self-paced',
          'Without statistics, data analytics is just guessing with pretty colors. Statistics gives you a proven mathematical method to turn raw, noisy business spreadsheets into decisions you can defend in front of any executive.\n\nStatistics splits into two everyday jobs:\n• Descriptive Statistics summarizes what ALREADY happened (e.g., "Our average Lagos order last month was ₦65,430 across 20 transactions").\n• Inferential Statistics uses a smaller random sample to test hypotheses or make predictions about a huge population (e.g., "Based on 1,200 test visitors, our new checkout page will raise company conversion rate").',
          'Managers rarely care about one single receipt — they want to know if a trend is real or just random noise. Statistics is how you separate real business breakthroughs from lucky coincidences.',
          [
            { term: 'Descriptive Statistics', meaning: 'Numbers and charts that summarize the exact dataset in front of you (Mean, Median, Count, Histogram).' },
            { term: 'Inferential Statistics', meaning: 'Using a smaller random sample to draw reliable conclusions or predictions about a much larger population.' },
            { term: 'Population (N) vs Sample (n)', meaning: 'Population = every customer in Nigeria; Sample = the 500 customers you actually surveyed or measured.' }
          ],
          [
            { title: 'Download Module 1 Workbook (.xlsx)', detail: 'Click "Download Module 1 Excel (.xlsx)" above and open Stats_M1_Data_Foundations_Workbook.xlsx in Excel.', result: 'You see M1_EDA_Dashboard with live COUNTA, AVERAGE, MEDIAN, MIN, MAX formulas linked to 20 retail orders.' },
            { title: 'Label each question as Descriptive or Inferential', detail: 'Look at M1_EDA_Dashboard: "What was the average order value of these 20 sales?" is Descriptive. "Will all 50,000 Lagos shoppers average above ₦60,000?" is Inferential.', result: 'You immediately know whether you need a summary table or a hypothesis test.' },
            { title: 'Test the live Statistics Lab ("View How It Looks")', detail: 'Click the "View How It Looks (Module 1 EDA Lab)" button at the top and add ", 120" to the dataset box.', result: 'All 6 KPI cards and the 5-bin histogram recalculate live in real time.' }
          ],
          'Population (N) ---> Random Sample (n) ---> Descriptive EDA ---> Inferential Decision',
          ['Descriptive stats describe your current sample.', 'Inferential stats estimate what is true for the wider population using probability & confidence intervals.'],
          'Always run Descriptive Statistics FIRST before jumping into fancy predictions or regression models.',
          'Treating a tiny 10-customer sample as proof about an entire country without measuring sampling uncertainty.',
          'Open Module 1 Lab, inspect the 14 default values, and check whether Mean (65.43) and Median (63.50) tell a consistent story.',
          { q: 'Which branch of statistics draws conclusions about a large population using a smaller sample?', options: ['Inferential Statistics', 'Descriptive Formatting', 'Data Entry', 'Pivot Tables'], correctIndex: 0, explanation: 'Inferential statistics uses sample evidence to generalize about a wider population.' }
        ),
        makeLesson(
          'STA_2', '2. Scales of Measurement (NOIR: Nominal, Ordinal, Interval, Ratio)', '15 min self-paced',
          'Not every column in Excel can be averaged! Try calculating the average of "Lagos, Abuja, Enugu" — impossible! Knowing the 4 Scales of Measurement (remember the acronym N-O-I-R) guarantees you ALWAYS pick the right formula and chart:\n\n• Nominal: Pure labels/categories with no order (City, Payment Method, Product Category) -> Count or Mode only.\n• Ordinal: Ranked categories where order matters, but exact spacing is unknown (1–5 Star Rating, Bronze/Silver/Gold) -> Median & Mode.\n• Interval: Equal numeric spacing, NO true zero (Temperature in °C, Calendar Year) -> Mean & SD.\n• Ratio: Equal numeric spacing WITH a real zero (Revenue ₦, Age, Distance, Clicks) -> Every math operation works (₦100k is truly 2× ₦50k)!',
          'Choosing the wrong statistical test for a column type is one of the fastest ways to look inexperienced in an analytics interview.',
          [
            { term: 'Nominal Scale', meaning: 'Named categories with zero numeric order (e.g., Lagos, Abuja, Enugu).' },
            { term: 'Ordinal Scale', meaning: 'Ordered ranks (e.g., Poor < Fair < Good < Excellent, or 1–5 stars).' },
            { term: 'Ratio Scale', meaning: 'True numbers with a meaningful zero where ratios make sense (₦0 means zero money; ₦20k is double ₦10k).' }
          ],
          [
            { title: 'Audit all 6 columns on Raw_Retail_M1', detail: 'Open Stats_M1_Data_Foundations_Workbook.xlsx -> click the Raw_Retail_M1 tab and inspect Row 1 headers.', result: 'City, Segment, Channel are Nominal; Rating_1to5 is Ordinal; Order_NGN is Ratio.' },
            { title: 'Match each scale to its safe Excel formula', detail: 'Use COUNTIF for Nominal (City counts), MEDIAN for Ordinal (Star ratings), and AVERAGE/MEDIAN/SUM for Ratio (Order_NGN).', result: 'Zero meaningless formulas like trying to average Customer IDs!' },
            { title: 'Match each scale to its best chart', detail: 'Use Bar Charts for Nominal/Ordinal categories and Histograms or Scatter Plots for Ratio numbers.', result: 'Your visuals always match the mathematical nature of your data.' }
          ],
          'Nominal (Labels) -> Ordinal (Ranks) -> Interval (No True 0) -> Ratio (True 0: Revenue ₦)',
          ['Nominal = categories only (COUNTIF / Mode).', 'Ordinal = ranked order (Median / Bar Chart).', 'Ratio = full math (Mean, Median, SD, Ratios, Histograms).'],
          'Remember the quick True-Zero test: ask "Does zero mean NONE of this thing?" ₦0 means zero money (Ratio!). 0°C does NOT mean zero heat (Interval!).',
          'Averaging postal codes, ID numbers, or coded categories (1=Lagos, 2=Abuja -> "Average City = 1.4")!',
          'Open Raw_Retail_M1 in the Module 1 workbook and write a COUNTIF formula counting how many orders came from "Lagos" (Nominal column).',
          { q: 'Customer revenue in Naira (₦) is an example of which measurement scale?', options: ['Ratio Scale', 'Nominal Scale', 'Ordinal Scale', 'Binary Scale'], correctIndex: 0, explanation: 'Revenue has a meaningful true zero and equal intervals, making it a Ratio variable.' }
        ),
        makeLesson(
          'STA_3', '3. Population vs. Sample & Preventing Hidden Bias', '14 min self-paced',
          'Even the smartest math in the world produces garbage if your sample is biased! Imagine asking ONLY customers who left 5-star reviews whether they like your app — you will report "100% customer satisfaction" while silently losing half your angry customers.\n\nClean sampling means giving every member of your target population a fair, random chance of being included (Random Sampling or Stratified Sampling across regions like Lagos, Abuja, and Enugu).',
          'Spotting Selection Bias and Survivorship Bias before presenting numbers saves companies millions of Naira in bad marketing bets.',
          [
            { term: 'Selection Bias', meaning: 'When certain groups are systematically left out of your sample (e.g., surveying only active users and ignoring churned users).' },
            { term: 'Survivorship Bias', meaning: 'Studying only the "winners" who survived while forgetting all the failed cases that disappeared.' },
            { term: 'Sampling Error', meaning: 'The natural small difference between a random sample average (x̄) and the true population average (μ).' }
          ],
          [
            { title: 'Ask "Who is MISSING from this spreadsheet?"', detail: 'Before running =AVERAGE(), check if cancelled orders, failed payments, or rural branches were accidentally excluded.', result: 'You catch hidden Selection Bias before leadership makes decisions on incomplete data.' },
            { title: 'Create a random sample in Excel', detail: 'Add a helper column beside your data, type =RAND(), sort smallest to largest, and pick the top N rows.', result: 'Every record gets an equal, unbiased chance of selection.' },
            { title: 'Use Stratified Sampling for regional balance', detail: 'If Lagos is 50% of your customers, Abuja 30%, and Enugu 20%, sample in those exact proportions.', result: 'Small regions stay fairly represented in your study.' }
          ],
          'Sampling Error = Sample Statistic (x̄) − Population Parameter (μ)',
          ['Random Sampling minimizes bias; larger sample size (n) reduces random Sampling Error.', 'No amount of extra biased rows fixes Selection Bias!'],
          'A clean random sample of 400 customers beats a biased sample of 40,000 volunteers every single time.',
          'Surveying customers exclusively on Instagram and claiming the results represent all Nigerian adults of every age.',
          'Check Raw_Retail_M1 in Module 1 Workbook: count how many orders come from each City and note which cities have fewer observations.',
          { q: 'Surveying only customers who left 5-star reviews introduces what issue?', options: ['Selection Bias', 'Normal Distribution', 'Zero Variance', 'Randomization'], correctIndex: 0, explanation: 'Only sampling one pleased subgroup skews results and creates severe selection bias.' }
        ),
        makeLesson(
          'STA_4', '4. Your Repeatable 4-Step EDA Checklist', '15 min self-paced',
          'Whenever someone hands you a brand-new CSV or Excel file, never jump straight to building charts or models. Follow the 4-Step Exploratory Data Analysis (EDA) checklist used by senior analysts everywhere:\n\n1. Inspect Shape & Types: How many rows? Which columns are Nominal, Ordinal, or Ratio?\n2. Check Missing & Duplicate Rows: Use =COUNTBLANK() and Remove Duplicates.\n3. Check Spread & Outliers: Compare Mean vs Median and scan Min/Max.\n4. Visualize the Shape: Plot a quick Histogram to see if the data is symmetric or skewed.',
          '5 minutes of EDA catches 90% of embarrassing typos (like an age entered as 999 or a missing zero on a ₦500,000 invoice) before your boss ever sees it.',
          [
            { term: 'EDA (Exploratory Data Analysis)', meaning: 'Your initial detective inspection of a dataset to uncover errors, missing values, skewness, and outliers before formal analysis.' },
            { term: 'Histogram', meaning: 'A bar-like frequency chart that groups continuous numbers into bins so you can see the overall shape of the data.' }
          ],
          [
            { title: 'Step 1: Count rows & blanks in Excel', detail: 'Run =COUNTA(A2:A21) for total records and =COUNTBLANK(E2:E21) for missing revenue entries.', result: 'You confirm 100% data completeness before averaging.' },
            { title: 'Step 2: Compare Mean, Median, Min & Max side by side', detail: 'Inspect M1_EDA_Dashboard in Stats_M1_Data_Foundations_Workbook.xlsx — compare Mean vs Median and check if Max is wildly above Median.', result: 'Immediate gut-check for skew or typos.' },
            { title: 'Step 3: Plot a quick distribution visual', detail: 'Switch to "View How It Looks (Module 1 EDA Lab)" above and inspect the 5-bin histogram across Sales Revenue, Exam Scores, and Skewed Retail presets.', result: 'You can visually recognize symmetric vs skewed datasets in seconds.' }
          ],
          'EDA Workflow: 1. Inspect Types -> 2. Clean Blanks/Dupes -> 3. Compare Mean vs Median -> 4. Plot Histogram',
          ['Never trust a single AVERAGE() without checking COUNTBLANK, MIN, MAX, and MEDIAN first.'],
          'Keep a mini 6-row EDA template (Count, Blanks, Mean, Median, Min, Max) at the top of every analysis workbook you start.',
          'Running regression or executive dashboards on raw CSV downloads without checking for duplicate orders or text-formatted numbers.',
          'Open "View How It Looks (Module 1 EDA Lab)" and click through all 4 dataset preset buttons, noting how the histogram shape changes on each.',
          { q: 'When should Exploratory Data Analysis (EDA) be performed?', options: ['Before building predictive models or running hypothesis tests', 'Only after publishing the report', 'Never on clean data', 'Only on text files'], correctIndex: 0, explanation: 'EDA uncovers anomalies, skewness, and data quality issues before formal modeling.' }
        )
      ]
    },
    {
      module: 'Module 2: Descriptive Statistics & Dispersion',
      tag: 'MODULE 2 • DESCRIPTIVE STATS',
      modKey: 'mod2',
      lessons: [
        makeLesson(
          'STA_5', '5. Mean vs. Median vs. Mode (Stopping Misleading Averages)', '16 min self-paced',
          'Suppose 10 everyday retail shoppers spend between ₦18,000 and ₦42,000 at your store — and then ONE corporate whale places a single ₦850,000 bulk order! If you report ONLY the arithmetic Mean (=AVERAGE), Excel tells management your "average order" is ₦104,000 — nearly TRIPLE what a normal shopper actually spends!\n\nThat is why great analysts ALWAYS pair Mean with Median:\n• Mean (Average): Add all values and divide by count. Great for symmetric data, easily hijacked by extreme outliers.\n• Median (Middle Value): Sort from smallest to largest and pick the middle. 100% immune to whale outliers!\n• Mode (Most Frequent): The value appearing most often (great for popular product sizes or price tiers).',
          'Reporting Mean alone on skewed income, salary, or retail data leads management to set unrealistic sales targets and misprice products.',
          [
            { term: 'Mean (x̄)', meaning: 'Sum of all numbers divided by count. Gets pulled sharply toward extreme high or low outliers.' },
            { term: 'Median', meaning: 'The exact 50th-percentile middle value when sorted. Shows the "typical" customer even when outliers exist.' },
            { term: 'Mode', meaning: 'The most frequently occurring value in a dataset.' }
          ],
          [
            { title: 'Download & open Module 2 Workbook (.xlsx)', detail: 'Click "Download Module 2 Excel (.xlsx)" and open M2_Outliers_IQR_Lab in Microsoft Excel.', result: 'You see 10 normal orders (18k–42k) plus Order 11 = 850k.' },
            { title: 'Compare Mean (G6) vs Median (G7) live', detail: 'Notice Mean = 104.00 while Median = 30.00! Now temporarily change cell C16 from 850 to 40.', result: 'Mean plunges from 104.00 to 30.18, while Median barely moves from 30.00 to 29.00 — proving Median\'s outlier resistance!' },
            { title: 'Test it right here in Module 2 Lab', detail: 'Click "View How It Looks (Module 2 IQR & Outliers Lab)" — the skewed 850 dataset is pre-loaded so you can test adding/removing 850 live!', result: 'You see Mean, Median, SD, and the Outlier Fence warning update instantly.' }
          ],
          '=AVERAGE(C6:C16)   |   =MEDIAN(C6:C16)   |   =MODE.SNGL(C6:C16)',
          ['If Mean and Median are within ~10% of each other, the data is fairly symmetric.', 'If Mean is much larger than Median, your data is right-skewed — highlight Median in your executive brief!'],
          'In executive reports on revenue, salaries, or delivery time, write: "Median order was ₦30,000 (Mean ₦104,000 due to 1 bulk corporate order)."',
          'Using =AVERAGE() blindly on skewed customer spend without checking =MEDIAN() beside it.',
          'Switch to Module 2 Lab, delete ", 850" from the input box, observe how much Mean vs Median changes, then click "Skewed Retail + Outlier" to restore it.',
          { q: 'Which measure of central tendency is most resistant to extreme outliers?', options: ['Median', 'Mean', 'Range', 'Sum'], correctIndex: 0, explanation: 'The median depends on middle rank position rather than extreme outlier magnitudes.' }
        ),
        makeLesson(
          'STA_6', '6. Variance & Standard Deviation (Measuring Volatility & Risk)', '16 min self-paced',
          'Two delivery drivers both have an average delivery time of 30 minutes. Driver A delivers every order in 28 to 32 minutes. Driver B delivers half in 10 minutes and half in 50 minutes (making customers furious!). Both have the exact same Mean (30 min) — so how do you measure consistency?\n\nStandard Deviation (s) measures how tightly values cluster around the Mean. Low SD = predictable, reliable performance. High SD = wild swings and high risk! When analyzing a sample (almost always in business), we divide by (n − 1) instead of n — called Bessel\'s Correction — so we don\'t underestimate real-world spread.',
          'Investors measure portfolio risk with Standard Deviation, operations managers track delivery consistency with SD, and quality teams catch defective batches using SD.',
          [
            { term: 'Variance (s²)', meaning: 'Average squared distance from the Mean (in squared units like ₦²).' },
            { term: 'Standard Deviation (s)', meaning: 'Square root of Variance — puts spread right back into normal readable units (e.g., ±₦7,500 or ±4 minutes).' },
            { term: 'Bessel\'s Correction (n − 1)', meaning: 'Dividing sample variance by n − 1 instead of n so small samples produce an unbiased estimate of true population spread.' }
          ],
          [
            { title: 'Compute Sample SD in Excel using STDEV.S()', detail: 'In Module 2 Workbook cell G8, inspect =STDEV.S(C6:C16). Notice it uses .S (Sample), NOT .P (Population)!', result: 'With the 850k outlier, SD = 247.49k — screaming that spread is massive.' },
            { title: 'Test removing the outlier to compare SD', detail: 'In Module 2 Live Lab, remove ", 850" from the input box and read the Std Dev (s) tile.', result: 'Std Dev drops from 247.49 down to 7.49 — showing the 10 normal retail orders are actually very consistent!' },
            { title: 'Pair Mean ± SD in reporting', detail: 'For symmetric data, report "Mean ₦29.4k ± ₦7.5k SD" so managers understand both the center and typical variation.', result: 'Decision-makers immediately know how predictable the metric is.' }
          ],
          'Sample Variance: s² = Σ(x − x̄)² / (n − 1)   |   Excel: =STDEV.S(C6:C16)',
          ['(x − x̄)² squares deviations so positives and negatives don\'t cancel out to zero.', 'Taking √s² returns Standard Deviation back to original units (₦, minutes, points).'],
          'Always use =STDEV.S() in Excel (or statistics.stdev() in Python) for business samples.',
          'Using =STDEV.P() on a 20-row sample, which divides by n instead of n − 1 and understates true risk.',
          'In Module 2 Lab, enter "30, 30, 30, 30, 30" to verify SD = 0.00 (zero spread), then enter "10, 10, 30, 50, 50" to see Mean stay 30 while SD jumps to 20.00!',
          { q: 'Why do we divide by (n − 1) for sample variance instead of n?', options: ['Bessel correction to produce an unbiased estimate of population variance', 'To make numbers smaller', 'Because Excel requires it', 'To remove negative numbers'], correctIndex: 0, explanation: 'Dividing by n − 1 corrects systematic underestimation when estimating population variance from a sample.' }
        ),
        makeLesson(
          'STA_7', '7. Quartiles, Percentiles & Mathematical Outlier Fences (IQR)', '18 min self-paced',
          'How do you decide mathematically — without guessing — whether an unusually big order is an "outlier"? Statisticians cut sorted data into 4 equal quarters:\n• Q1 (25th percentile): 25% of orders sit below this value.\n• Q2 (50th percentile): The Median!\n• Q3 (75th percentile): 75% of orders sit below this value.\n• IQR (Interquartile Range) = Q3 − Q1: The exact span of the middle 50% of your data!\n\nNow apply Tukey\'s 1.5×IQR Rule: any value below (Q1 − 1.5×IQR) or above (Q3 + 1.5×IQR) is mathematically flagged as an Outlier!',
          'Using exact IQR fences protects you from personal opinion ("I feel like 850k is too high") — you can prove objectively in Excel which transactions need separate inspection.',
          [
            { term: 'Q1 & Q3 (Quartiles)', meaning: '25th and 75th percentiles computed with linear interpolation (=QUARTILE.INC in Excel, numpy.percentile in Python).' },
            { term: 'IQR (Q3 − Q1)', meaning: 'Width of the middle 50% of your transactions — outlier-proof measure of spread.' },
            { term: '1.5×IQR Fences', meaning: 'Lower Fence = Q1 − 1.5×IQR; Upper Fence = Q3 + 1.5×IQR. Anything outside is flagged as a statistical outlier.' }
          ],
          [
            { title: 'Compute exact Q1, Q3 & IQR in Excel', detail: 'In Stats_M2_Spread_Outliers_IQR_Workbook.xlsx, inspect cells G9 (=QUARTILE.INC(C6:C16,1)), G10 (=QUARTILE.INC(C6:C16,3)), and G11 (=G10-G9).', result: 'Q1 = 24.50, Q3 = 36.50, IQR = 12.00!' },
            { title: 'Build Upper & Lower Outlier Fences', detail: 'Inspect G12 (=G9-1.5*G11 = 6.50) and G13 (=G10+1.5*G11 = 54.50).', result: 'Any order below ₦6.5k or above ₦54.5k is mathematically outside normal retail range.' },
            { title: 'Flag every outlier row automatically with IF(OR(...))', detail: 'Look at Column D: =IF(OR(C6<$G$12, C6>$G$13), "⚠ OUTLIER", "Normal"). Order 11 (850) lights up immediately!', result: 'You never have to hunt for extreme values manually across 10,000 rows.' }
          ],
          'Q1 = QUARTILE.INC(range, 1)  |  Q3 = QUARTILE.INC(range, 3)  |  IQR = Q3 − Q1\nLower Fence = Q1 − 1.5*IQR   |  Upper Fence = Q3 + 1.5*IQR',
          ['QUARTILE.INC uses exact linear interpolation matching Python NumPy and our live Statistics Lab.', 'Never blindly DELETE outliers — inspect them first! A typo (999999) gets fixed; a genuine VIP whale order gets analyzed in its own Enterprise segment.'],
          'Test our live lab with the default 14 numbers (42..94): our exact linear-interpolated math computes Q1 = 55.00, Q3 = 74.25, IQR = 19.25 — matching Excel =QUARTILE.INC() to the decimal!',
          'Deleting genuine high-value corporate customers just because they are outliers — separate them into a "Wholesale/VIP" bucket instead!',
          'Open Module 2 Live Lab, inspect the red Outlier Flag strip showing 850 flagged outside [6.50, 54.50], then try adding ", 2" at the start to watch a LOW outlier get flagged too!',
          { q: 'The Interquartile Range (IQR) covers the middle what percentage of a dataset?', options: ['Middle 50%', 'Middle 10%', 'Top 25%', 'All 100%'], correctIndex: 0, explanation: 'IQR spans from the 25th percentile (Q1) to the 75th percentile (Q3), covering the middle 50%.' }
        ),
        makeLesson(
          'STA_8', '8. Skewness & Kurtosis (Reading Distribution Shapes)', '14 min self-paced',
          'Not all data looks like a neat symmetrical bell curve. Most real-world money metrics — salaries, house prices, customer spend, website session durations — are Right-Skewed (a long tail stretching out to the right because a few values are huge while nobody spends less than ₦0).\n\nQuick rule to spot skewness in 2 seconds: compare Mean vs Median!\n• Right-Skewed (Positive Skew): Mean > Median (tail pulls right).\n• Symmetric: Mean ≈ Median.\n• Left-Skewed (Negative Skew): Mean < Median (e.g., an easy exam where most students score 85–95 and two students score 20).',
          'Recognizing skew tells you immediately whether to summarize with Mean+SD (symmetric) or Median+IQR (skewed) — and whether a model needs a log transformation.',
          [
            { term: 'Right-Skewed (Positive Skew)', meaning: 'Long tail stretches to the right (high values). Mean is pulled above Median.' },
            { term: 'Left-Skewed (Negative Skew)', meaning: 'Long tail stretches to the left (low values). Mean is pulled below Median.' },
            { term: 'Kurtosis', meaning: 'Measures how heavy the extreme tails are — high kurtosis warns of frequent surprise extremes ("fat tails").' }
          ],
          [
            { title: 'Calculate Skewness directly in Excel', detail: 'In any blank cell of Module 2 Workbook, type =SKEW(C6:C16). Positive (> +1) = strongly right-skewed; near 0 = symmetric; negative (< -1) = left-skewed.', result: 'With 850 included, =SKEW() exceeds +3.2 (heavy right skew)!' },
            { title: 'Compare Mean vs Median visually in the live lab', detail: 'Switch to Module 2 Live Lab and compare "Skewed Retail + Outlier" vs "Exam Scores".', result: 'You see immediately how the long right tail stretches the histogram bins.' }
          ],
          'Right Skew: Mean > Median   |   Symmetric: Mean ≈ Median   |   Excel: =SKEW(C6:C16)',
          ['=SKEW() between −0.5 and +0.5 means roughly symmetric.', 'Above +1.0 means strongly right-skewed — use Median + IQR!'],
          'Whenever someone shows you an average salary or average order value, immediately ask: "What is the Median?" That one question reveals skewness immediately.',
          'Assuming every business column follows a neat symmetrical bell curve without checking a histogram first.',
          'In Module 2 Live Lab, type a left-skewed exam set "15, 25, 78, 82, 85, 88, 90, 91, 93, 95" and verify Mean < Median!',
          { q: 'In a strongly right-skewed income distribution, which is typically larger?', options: ['Mean is greater than Median', 'Median is greater than Mean', 'Mode is largest', 'All are zero'], correctIndex: 0, explanation: 'High-value outliers pull the arithmetic mean rightward above the median.' }
        )
      ]
    },
    {
      module: 'Module 3: Probability & Statistical Distributions',
      tag: 'MODULE 3 • PROBABILITY',
      modKey: 'mod3',
      lessons: [
        makeLesson(
          'STA_9', '9. Probability Rules & Conditional Probability P(A|B)', '15 min self-paced',
          'Probability simply measures how likely an event is on a scale from 0 (impossible) to 1 (100% certain). In business analytics, the most valuable probability is Conditional Probability — written P(A | B), read aloud as "the probability of A HAPPENING, GIVEN that B already happened."\n\nFor example: out of 1,000 website visitors, maybe only 3% buy overall — P(Buy) = 3%. But GIVEN that a visitor watched your demo video, 18% buy — P(Buy | Watched Demo) = 18%! That 6× jump tells marketing exactly where to invest!',
          'Conversion funnels, fraud detection, credit scoring, and customer churn models are all built directly on Conditional Probability.',
          [
            { term: 'Probability P(A)', meaning: 'Favorable outcomes ÷ Total possible outcomes (always between 0 and 1, or 0% to 100%).' },
            { term: 'Conditional Probability P(A|B)', meaning: 'Probability of A occurring after restricting your universe strictly to cases where B already occurred.' }
          ],
          [
            { title: 'Compute overall vs conditional conversion in Excel', detail: 'Overall P(Buy) = COUNTIF(Bought,"Yes") / COUNTA(Visitors). Conditional P(Buy | Clicked Ad) = COUNTIFS(Bought,"Yes", Clicked,"Yes") / COUNTIF(Clicked,"Yes").', result: 'Notice the denominator shrinks strictly to people who Clicked the Ad!' },
            { title: 'Use PivotTables to read conditional probabilities in 5 seconds', detail: 'Put Clicked_Ad in Rows, Bought in Columns, Count in Values -> right-click -> Show Values As -> "% of Row Total".', result: 'Every row directly displays P(Bought | Clicked_Ad)!' }
          ],
          'P(A | B) = P(A ∩ B) / P(B)   |   Excel: =COUNTIFS(A,"Yes",B,"Yes") / COUNTIF(B,"Yes")',
          ['The vertical bar "|" always means "GIVEN THAT".', 'Always divide by the count of the GIVEN group B, not the grand total!'],
          'Remember P(A|B) is NOT the same as P(B|A): P(Buys | Clicked Ad) is totally different from P(Clicked Ad | Bought)!',
          'Dividing by the entire company total instead of the specific subgroup B when computing conditional conversion.',
          'Calculate by hand: if 200 people clicked an ad and 30 of them enrolled, what is P(Enrolled | Clicked Ad)? (Answer: 30/200 = 15%!).',
          { q: 'What does P(Buy | Clicked Ad) represent?', options: ['Probability a user buys given they clicked the ad', 'Total ad spend', 'Number of impressions', 'Average order value'], correctIndex: 0, explanation: 'P(A|B) is the conditional probability of event A occurring given event B has occurred.' }
        ),
        makeLesson(
          'STA_10', '10. The Normal Distribution & 68-95-99.7 Empirical Rule', '16 min self-paced',
          'The Normal Distribution (the famous symmetrical "Bell Curve") shows up everywhere in nature and business — from exam scores and manufacturing tolerances to averages of customer samples. It is completely described by just two numbers: its center (Mean μ) and its width (Standard Deviation σ).\n\nMemorize the 68-95-99.7 Empirical Rule — you will use it every week:\n• About 68% of all observations fall within Mean ± 1 SD.\n• About 95% of all observations fall within Mean ± 2 SD.\n• About 99.7% of all observations fall within Mean ± 3 SD (anything beyond ±3 SD is extraordinarily rare!).',
          'The 68-95-99.7 rule lets you sanity-check numbers in your head during meetings without even opening a calculator.',
          [
            { term: 'Normal Distribution', meaning: 'Symmetrical bell-shaped curve where Mean = Median = Mode right at the center peak.' },
            { term: '68-95-99.7 Rule', meaning: '68% within ±1σ, 95% within ±2σ, and 99.7% within ±3σ of the Mean.' }
          ],
          [
            { title: 'Download & open Module 3 Workbook (.xlsx)', detail: 'Click "Download Module 3 Excel (.xlsx)" and open M3_Normal_ZScore_Lab in Microsoft Excel.', result: 'You see a live Bell Curve line chart spanning μ ± 3σ plus interactive blue input cells!' },
            { title: 'Change Mean (C6) & Std Dev (C7) live in Excel', detail: 'Change Mean from 70 to 100 and Std Dev from 10 to 15 — watch the Bell Curve X-axis and NORM.DIST percentile recalculate immediately!', result: 'You see how μ shifts the curve left/right while σ stretches it wider/narrower.' },
            { title: 'Compute exact cumulative probabilities with NORM.DIST', detail: 'Inspect cell C10: =NORM.DIST(88, 70, 10, TRUE) = 96.4% — meaning a score of 88 beats 96.4% of all test-takers!', result: 'TRUE in the 4th argument returns cumulative area (percentile rank).' }
          ],
          'μ ± 1σ = 68%  |  μ ± 2σ = 95%  |  μ ± 3σ = 99.7%\nExcel Percentile: =NORM.DIST(x, mean, sd, TRUE)',
          ['4th argument TRUE = Cumulative Probability (area to the left of x).', '4th argument FALSE = Curve height (used to draw the Bell Curve line chart!).'],
          'If daily sales average ₦100k with SD = ₦10k, any normal day sits between ₦80k and ₦120k (95% range). A ₦65k day (Z = −3.5) is an immediate red alert!',
          'Passing FALSE instead of TRUE into NORM.DIST when trying to calculate a percentile probability.',
          'In Module 3 Workbook, enter x = 90 with Mean = 70, SD = 10 and confirm cell C10 shows ~97.7% percentile!',
          { q: 'Roughly what percentage of values fall within ±2 standard deviations of the mean in a normal distribution?', options: ['95%', '50%', '68%', '25%'], correctIndex: 0, explanation: 'The empirical rule states approximately 95% of normally distributed values fall within ±2σ.' }
        ),
        makeLesson(
          'STA_11', '11. Z-Scores & Comparing Apples to Oranges', '15 min self-paced',
          'Suppose Amaka scored 85 in Statistics (where class Mean = 70, SD = 10), and Chidi scored 82 in SQL (where class Mean = 64, SD = 6). Who performed better relative to their class?\n\nYou CANNOT compare raw 85 vs 82 fairly because the two exams had different averages and spreads! Convert both to Z-Scores using Z = (x − Mean) / SD:\n• Amaka: Z = (85 − 70) / 10 = +1.50 SD above average.\n• Chidi: Z = (82 − 64) / 6 = +3.00 SD above average! Chidi\'s 82 was actually a far more exceptional performance!',
          'Z-Scores let analysts compare branches of different sizes, normalize features for machine learning, and flag anomalies (> +3 or < −3) across any metric.',
          [
            { term: 'Z-Score', meaning: 'How many Standard Deviations a value sits above (+) or below (−) the Mean. Z = 0 means exactly average.' },
            { term: 'Standardization', meaning: 'Converting raw values from any unit (₦, hours, scores) onto a universal Z-Score scale with Mean = 0 and SD = 1.' }
          ],
          [
            { title: 'Calculate Z-Score in Module 3 Workbook', detail: 'In Stats_M3_Probability_Distributions_Workbook.xlsx, type 85 in C8 (with Mean=70, SD=10) and read C9: =(C8-C6)/C7 = +1.50.', result: 'Excel immediately outputs Z = +1.50 and Percentile = 93.3%.' },
            { title: 'Use Excel\'s built-in STANDARDIZE() function', detail: 'In any empty cell, type =STANDARDIZE(82, 64, 6) and press Enter.', result: 'Returns +3.00 — identical to (82−64)/6!' }
          ],
          'Z = (x − μ) / σ   |   Excel: =STANDARDIZE(x, mean, sd)',
          ['Positive Z = above average; Negative Z = below average; Z = 0 = right on the mean.', 'Any |Z| > 3.0 flags an extreme observation in normal data.'],
          'Remember Z-Scores have NO units (not Naira, not minutes) — that is why you can compare Revenue Z-Scores directly against CSAT Z-Scores!',
          'Forgetting parentheses in =(x - mean)/sd — typing =x - mean/sd divides ONLY the mean by sd!',
          'Compute the Z-Score for a branch with ₦145k sales when the regional Mean is ₦115k and SD is ₦15k. (Answer: Z = +2.00!).',
          { q: 'A Z-score of +2.0 means the observation is:', options: ['2 standard deviations above the mean', '2% below average', 'Equal to the mean', 'An invalid number'], correctIndex: 0, explanation: 'Z-scores measure exact distance from the mean in units of standard deviation.' }
        ),
        makeLesson(
          'STA_12', '12. Binomial & Poisson Business Distributions', '15 min self-paced',
          'Not all business metrics are continuous decimals like revenue — many are discrete COUNTS! Two essential distributions handle 90% of real business count problems:\n\n• Binomial Distribution: Fixed number of yes/no trials (n) with probability p (e.g., "Out of 50 sales calls where 20% usually close, what is the chance we close at least 15 deals?").\n• Poisson Distribution: Count of independent events arriving at a steady average rate λ per hour/day (e.g., "Our helpdesk averages λ = 6 support tickets per hour — how likely are 12 tickets in one crazy hour so we can staff properly?").',
          'Call centers, e-commerce checkouts, logistics hubs, and risk teams use Binomial & Poisson formulas every day to plan staffing and inventory.',
          [
            { term: 'Binomial Distribution', meaning: 'Models the number of successes in n independent Yes/No trials (Excel: =BINOM.DIST(k, n, p, cumulative)).' },
            { term: 'Poisson Distribution', meaning: 'Models rare or arrival event counts per time interval with average rate λ (Excel: =POISSON.DIST(k, lambda, cumulative)).' }
          ],
          [
            { title: 'Model sales deal conversions with BINOM.DIST in Excel', detail: 'In Excel, type =BINOM.DIST(10, 50, 0.20, FALSE) for exact probability of 10 deals out of 50 calls at 20% close rate.', result: 'Returns 13.98% exact probability.' },
            { title: 'Model hourly support ticket spikes with POISSON.DIST', detail: 'If average rate λ = 6 tickets/hour, type =1 - POISSON.DIST(10, 6, TRUE) to find probability of MORE than 10 tickets in an hour.', result: 'Returns 4.26% — helps operations decide how many support agents to schedule!' }
          ],
          'Binomial: =BINOM.DIST(k, n, p, TRUE/FALSE)\nPoisson : =POISSON.DIST(k, lambda, TRUE/FALSE)',
          ['Use Binomial when there is a FIXED maximum n (like 50 calls or 100 emails).', 'Use Poisson when events arrive over time with no fixed ceiling (tickets/hour, orders/minute).'],
          'Remember: to compute "at least 11" (11 or more), calculate =1 - POISSON.DIST(10, lambda, TRUE)!',
          'Using =POISSON.DIST(11, 6, TRUE) when asked for "more than 11" — TRUE gives "11 or FEWER", so always subtract from 1!',
          'In Excel, compute the probability of getting 0 support tickets in an hour when the average rate is λ = 4 using =POISSON.DIST(0, 4, FALSE).',
          { q: 'Which distribution best models the number of customer support calls arriving per hour?', options: ['Poisson Distribution', 'Uniform Distribution', 'Log-Normal', 'Beta Distribution'], correctIndex: 0, explanation: 'Poisson models counts of independent events occurring at a constant average rate λ per interval.' }
        )
      ]
    },
    {
      module: 'Module 4: Sampling, CLT & Confidence Intervals',
      tag: 'MODULE 4 • INFERENCE',
      modKey: 'mod4',
      lessons: [
        makeLesson(
          'STA_13', '13. The Central Limit Theorem (Why Sample Averages Behave Normally)', '15 min self-paced',
          'Here is the most magical theorem in all of statistics: even if individual customer orders are wildly skewed (lots of tiny orders, a few huge orders), if you repeatedly take random samples of size n ≥ 30 and plot their SAMPLE AVERAGES, those sample averages form a clean, predictable Normal Bell Curve!\n\nAnd how tightly do those sample averages cluster around the true population mean? That width is called Standard Error: SE = s / √n. Notice √n is in the denominator — the larger your sample size n, the smaller your Standard Error and the sharper your estimate!',
          'The Central Limit Theorem (CLT) is the mathematical bridge that allows Confidence Intervals, Z-tests, and A/B experiments to work reliably on messy real-world business data.',
          [
            { term: 'Central Limit Theorem (CLT)', meaning: 'The distribution of sample means approaches a Normal Bell Curve as sample size grows (rule of thumb: n ≥ 30), even if the raw data is skewed.' },
            { term: 'Standard Error (SE)', meaning: 'Standard Deviation of the sample mean: SE = s / √n. Shrinks as sample size n grows.' }
          ],
          [
            { title: 'Download & open Module 4 Workbook (.xlsx)', detail: 'Open Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx in Excel and inspect cell C10: =C7/SQRT(C8).', result: 'With s = ₦8,500 and n = 100, Standard Error = ₦850.' },
            { title: 'Test changing n from 100 to 400 in cell C8', detail: 'Type 400 into C8 and press Enter — inspect both cell C10 (SE) and the Margin of Error bar chart!', result: 'Quadrupling n cuts Standard Error exactly in HALF (from ₦850 down to ₦425)!' }
          ],
          'Standard Error: SE = s / √n   |   Excel: =STDEV.S(range) / SQRT(COUNT(range))',
          ['SD (s) measures spread of INDIVIDUAL customers.', 'SE (s / √n) measures uncertainty of the SAMPLE AVERAGE — SE is always much smaller than SD!'],
          'Remember the Square-Root Law: to cut uncertainty in half, you need 4× as many observations (because √4 = 2).',
          'Confusing Standard Deviation (spread of people) with Standard Error (precision of your average).',
          'In Module 4 Workbook, test n = 25 vs n = 100 vs n = 400 and observe the chart showing diminishing returns past n = 400.',
          { q: 'What happens to Standard Error as your sample size n increases?', options: ['It decreases (estimates become more precise)', 'It increases', 'It stays constant', 'It becomes negative'], correctIndex: 0, explanation: 'Because SE = s / √n, larger samples steadily reduce variability of the sample mean.' }
        ),
        makeLesson(
          'STA_14', '14. Building & Interpreting 95% Confidence Intervals', '16 min self-paced',
          'Imagine telling your CEO: "Average customer spend will be ₦42,000." If actual spend turns out to be ₦40,900, it looks like you were wrong! Instead, professional analysts give a 95% Confidence Interval: "We are 95% confident true average spend is between ₦40,334 and ₦43,666 (₦42,000 ± ₦1,666)."\n\nHow do you compute it? Simply take your Sample Mean ± 1.96 × Standard Error! That ± 1.96 × SE buffer is called your Margin of Error.',
          'Confidence Intervals communicate honesty and statistical maturity — leadership sees BOTH your best estimate AND how tight or uncertain it is.',
          [
            { term: 'Point Estimate', meaning: 'One single sample number (like x̄ = ₦42,000) with zero indication of uncertainty.' },
            { term: '95% Confidence Interval', meaning: 'Range [Mean − 1.96×SE, Mean + 1.96×SE] constructed so 95% of repeated samples capture the true population average.' },
            { term: 'Margin of Error (MOE)', meaning: 'Half-width of your Confidence Interval (1.96 × SE for 95% confidence).' }
          ],
          [
            { title: 'Inspect the 95% CI formulas in Module 4 Workbook', detail: 'Open M4_Confidence_Intervals and check C11 (=1.96*SE), C12 (=Mean - MOE), and C13 (=Mean + MOE).', result: 'Excel builds the exact Lower Bound, Upper Bound, and Executive Summary sentence automatically!' },
            { title: 'See how 99% confidence changes interval width', detail: 'Change cell C9 (Z-Multiplier) from 1.96 (95% confidence) to 2.58 (99% confidence).', result: 'The interval widens — higher certainty requires a wider net unless you collect more data!' }
          ],
          '95% CI = x̄ ± 1.96 × (s / √n)   |   Excel: =CONFIDENCE.NORM(0.05, sd, n)',
          ['1.96 corresponds to 95% confidence; 2.58 corresponds to 99% confidence.', 'Excel\'s =CONFIDENCE.NORM(0.05, s, n) computes Margin of Error in one step!'],
          'For small samples (n < 30), use =CONFIDENCE.T(0.05, s, n) instead of CONFIDENCE.NORM for slightly safer wider bounds.',
          'Saying "There is a 95% chance any single customer spends inside the CI" — NO! The CI is for the POPULATION AVERAGE, not individual shoppers.',
          'Switch to "View How It Looks (Module 4 Confidence Interval Lab)" and inspect the live 95% Confidence Interval calculated automatically from the sample!',
          { q: 'A wider confidence interval indicates:', options: ['More uncertainty or higher confidence level', 'Higher precision', 'Zero variance', 'Smaller standard deviation'], correctIndex: 0, explanation: 'Wider intervals reflect greater uncertainty (smaller n / larger SD) or a stricter confidence level like 99%.' }
        ),
        makeLesson(
          'STA_15', '15. Calculating Required Sample Size Before You Launch', '15 min self-paced',
          'Before spending money on a customer survey or launching a 2-week website experiment, ALWAYS calculate your Required Sample Size first! If you survey only 30 people, your Margin of Error will be ±18% — completely useless for business decisions. If you survey 10,000 people when 385 was enough, you wasted time and budget!\n\nFor a 95% confidence survey targeting ±5% Margin of Error (E = 0.05) with conservative p = 0.5: n = (1.96² × 0.5 × 0.5) / 0.05² = 385 people!',
          'Proper sample size planning prevents underpowered studies that waste weeks and never reach statistical significance.',
          [
            { term: 'Target Margin of Error (E)', meaning: 'Maximum plus-or-minus error you are willing to tolerate (commonly ±5% = 0.05 or ±3% = 0.03).' },
            { term: 'Conservative p = 0.5', meaning: 'When you don\'t know the true rate yet, plugging p = 0.5 gives the largest (safest) required sample size.' }
          ],
          [
            { title: 'Compute sample size in Excel in 1 formula', detail: 'Type =ROUNDUP((1.96^2 * 0.5 * 0.5) / (0.05^2), 0) in Excel.', result: 'Returns 385 — the famous benchmark sample size for ±5% at 95% confidence!' },
            { title: 'Test cutting Margin of Error in half (from 0.05 to 0.025)', detail: 'Replace 0.05^2 with 0.025^2 in the formula.', result: 'Required sample size jumps 4× from 385 to 1,537!' }
          ],
          'n = (Z² × p × (1 − p)) / E²   |   Excel: =ROUNDUP((1.96^2 * 0.5 * 0.5) / (0.05^2), 0)',
          ['Always ROUNDUP to the next whole person.', 'Because E is squared in the denominator, halving E multiplies required sample size by 4×!'],
          'Remember the two golden survey numbers: ~385 responses for ±5% error, and ~1,068 responses for ±3% error (at 95% confidence).',
          'Launching an A/B test on a page with only 40 visitors/week and expecting to detect a tiny 0.5% conversion lift.',
          'Calculate in Excel how many responses you need for ±3% error (E = 0.03) at 95% confidence (Z = 1.96, p = 0.5).',
          { q: 'To cut your margin of error in half, how much larger must your sample size be?', options: ['4 times larger', '2 times larger', 'Half as large', 'Same size'], correctIndex: 0, explanation: 'Because E is squared in the denominator, cutting E in half requires 4× the sample size.' }
        ),
        makeLesson(
          'STA_16', '16. Executive Storytelling with Statistical Intervals', '12 min self-paced',
          'Never copy-paste raw academic jargon like "t = 2.41, df = 212, SE = 0.0041, reject H0" onto a CEO\'s PowerPoint slide! Executives pay you to translate statistical precision into clear, confident business action.\n\nUse the 3-Part Executive Translation Formula: (1) State the business range clearly ("True conversion is between 4.1% and 4.9%"), (2) State the confidence level ("with 95% confidence"), and (3) State the concrete financial recommendation ("Rolling out Variant B is projected to add ₦1.8M–₦2.4M per quarter").',
          'Technical brilliance has zero impact if stakeholders don\'t understand what decision to make after reading your slide.',
          [
            { term: 'Practical Significance', meaning: 'Even if a difference is statistically significant (p < 0.05), ask: is the Naira/time gain big enough to matter in real life?' }
          ],
          [
            { title: 'Inspect the auto-written Executive Sentence in Module 4 Workbook', detail: 'Open M4_Confidence_Intervals cell C14 to see how Excel concatenates TEXT() bounds directly into a clean boardroom sentence.', result: 'Outputs: "We are 95% confident true average spend is between ₦40,334 and ₦43,666."' },
            { title: 'Rewrite technical output into 1 executive takeaway', detail: 'Keep p-values, Z-scores, and sample sizes neatly tucked in a small gray footnote at the bottom of the slide.', result: 'Executives get the decision immediately, while technical reviewers see full rigor in the footnote!' }
          ],
          '="We are 95% confident true average spend is between ₦"&TEXT(Lower,"#,##0")&" and ₦"&TEXT(Upper,"#,##0")&"."',
          ['Lead with the business decision & Naira impact; put p-value and n in the slide footnote.'],
          'Always check BOTH Statistical Significance (is it real?) AND Practical Significance (is it worth the engineering cost?).',
          'Filling executive slides with raw SPSS/Python console printouts instead of clear business takeaways.',
          'Practice rewriting "x̄ = 4.5%, MOE = 0.4%, 95% CI" into a 1-sentence executive headline.',
          { q: 'Which phrasing is clearest for an executive slide?', options: ['"True conversion is estimated between 4.1% and 4.9% (95% confidence)"', '"Reject H0 at alpha 0.05 with df=212"', '"SD=0.0041"', '"t=2.41"'], correctIndex: 0, explanation: 'Clear business impact language makes statistical rigor immediately actionable for leadership.' }
        )
      ]
    },
    {
      module: 'Module 5: Hypothesis Testing & A/B Experiments',
      tag: 'MODULE 5 • HYPOTHESIS TESTING',
      modKey: 'mod5',
      lessons: [
        makeLesson(
          'STA_17', '17. Null vs. Alternative Hypotheses & What p-Value Really Means', '18 min self-paced',
          'Hypothesis testing works just like a courtroom trial! In court, a defendant starts "innocent until proven guilty." In statistics, your Null Hypothesis (H₀) starts as "there is NO real difference — any change we saw was just random luck."\n\nYour Alternative Hypothesis (H₁) is what you are trying to prove (e.g., "Our redesigned checkout page REALLY increases conversion"). The p-Value answers ONE simple question: "If H₀ were true (no real difference), how likely is it we would see a gap this big purely by coincidence?"\n\nIf p-Value < 0.05 (less than a 5% chance of pure luck), the evidence is strong enough to REJECT H₀ and declare a statistically significant result!',
          'Every product launch at Uber, Amazon, Udemy, and Paystack runs through Hypothesis Testing so companies don\'t roll out changes based on lucky 2-day flukes.',
          [
            { term: 'Null Hypothesis (H₀)', meaning: 'The skeptical baseline assumption: "No real effect / Variant B is no different from Control A."' },
            { term: 'Alternative Hypothesis (H₁)', meaning: 'The claim we are testing: "There IS a real difference between A and B."' },
            { term: 'p-Value', meaning: 'Probability of seeing a result at least this extreme purely by random chance if H₀ were true. Smaller p = stronger evidence!' },
            { term: 'Alpha (α = 0.05)', meaning: 'Our 5% cutoff threshold: if p < 0.05, we Reject H₀.' }
          ],
          [
            { title: 'Download & open Module 5 Workbook (.xlsx)', detail: 'Open Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx in Excel and inspect Control (48/1200 = 4.0%) vs Variant (72/1200 = 6.0%).', result: 'Excel computes Z = 2.25, p-Value = 0.0245 (< 0.05) -> "✓ REJECT H0 — Statistically Significant!"' },
            { title: 'Switch to "View How It Looks (Module 5 A/B p-Value Lab)"', detail: 'Open our live A/B Test Calculator tab right above and test lowering Variant Conversions from 72 to 58.', result: 'p-Value rises to 0.3173 (>= 0.05) and the verdict immediately warns "Not Statistically Significant — Fail to reject H₀!"' }
          ],
          'If p-value < 0.05 -> Reject H₀ (Statistically Significant)\nExcel Two-Tailed p-Value: =2*(1-NORM.S.DIST(ABS(Z), TRUE))',
          ['p = 0.0245 means only a 2.45% chance of seeing a 4% vs 6% jump purely by random luck.', 'We say "Fail to reject H₀" (NOT "H₀ is proven true") when p >= 0.05 — we simply didn\'t have enough evidence yet.'],
          'Remember the rhyme: "If p is low (< 0.05), the Null must go!"',
          'Thinking p = 0.02 means "there is a 2% chance the Null is true" — strictly, it is the probability of the DATA given H₀.',
          'Open Module 5 Live Lab and find the exact minimum number of Variant Conversions (out of 1,200 visitors, vs Control 48/1,200) needed for p-Value to cross below 0.05!',
          { q: 'With significance level α = 0.05, a p-value of 0.012 means:', options: ['Reject the Null Hypothesis (statistically significant)', 'Fail to reject H0', 'The test failed', '0.012% conversion'], correctIndex: 0, explanation: '0.012 < 0.05 provides strong statistical evidence to reject the null hypothesis.' }
        ),
        makeLesson(
          'STA_18', '18. Type I vs. Type II Errors & Statistical Power', '15 min self-paced',
          'Because we test samples rather than the entire universe, two kinds of honest mistakes can still happen:\n• Type I Error (False Positive, probability α = 5%): Crying wolf! Declaring a new ad campaign "a winner" when it actually has ZERO real effect.\n• Type II Error (False Negative, probability β = 20%): Missing a real winner! Failing to detect a genuinely great feature because your sample was too small.\n\nStatistical Power = 1 − β (typically targeted at 80%) — the probability your test WILL successfully catch a real winner when one exists!',
          'Balancing Type I vs Type II error costs is critical: in fraud or cancer screening, missing a real case (Type II) can be far costlier than a double-check alarm (Type I).',
          [
            { term: 'Type I Error (False Positive, α)', meaning: 'Rejecting H₀ when H₀ is actually true — declaring a fake win.' },
            { term: 'Type II Error (False Negative, β)', meaning: 'Failing to reject H₀ when a real effect actually exists — missing a real win.' },
            { term: 'Statistical Power (1 − β)', meaning: 'Probability of detecting a real effect (standard target: 80% power).' }
          ],
          [
            { title: 'See how sample size controls Power in Module 5 Lab', detail: 'Suppose Variant truly converts 50% better (6% vs 4%). Enter tiny samples n₁=100, c₁=4 vs n₂=100, c₂=6 in the A/B lab.', result: 'Even with a real 50% lift, p = 0.516 (Type II miss!) because n=100 is underpowered!' },
            { title: 'Scale up to n₁=1200, c₁=48 vs n₂=1200, c₂=72', detail: 'Keep the exact same 4% vs 6% rates but with proper sample size n=1,200.', result: 'Now p = 0.0245 — properly powered test catches the real winner cleanly!' }
          ],
          'α = P(Type I False Positive) = 0.05   |   Power = 1 − β = 0.80 (Target)',
          ['Increasing sample size n is the cleanest way to boost Power without inflating False Positives!'],
          'Memory trick: Type I = "False Alarm" (like a smoke detector going off on burnt toast); Type II = "Missed Fire" (smoke detector staying silent during a real fire).',
          'Running tiny 100-visitor tests and concluding "our new design didn\'t work" when the test simply had low statistical power.',
          'Test n=200 (8 vs 12) vs n=1200 (48 vs 72) in Module 5 Live Lab — both have +50% lift, yet only n=1200 achieves p < 0.05!',
          { q: 'Declaring a marketing campaign successful when it actually had no real effect is a:', options: ['Type I Error (False Positive)', 'Type II Error (False Negative)', 'Zero Error', 'Sampling Bias'], correctIndex: 0, explanation: 'Rejecting a true null hypothesis (false alarm) is a Type I Error.' }
        ),
        makeLesson(
          'STA_19', '19. Picking the Right Test: t-Test vs. ANOVA vs. Chi-Square', '16 min self-paced',
          'Beginners often freeze asking: "Which statistical test should I run?" Memorize this simple 3-row decision map and you will pick the right test in 5 seconds:\n\n1. Comparing averages of 2 groups (e.g., Lagos vs Abuja average order value) -> Two-Sample t-Test (=T.TEST in Excel).\n2. Comparing averages of 3 or MORE groups (e.g., Lagos vs Abuja vs Enugu vs Kano) -> One-Way ANOVA (Excel Data Analysis ToolPak -> Anova: Single Factor).\n3. Comparing categorical counts/proportions (e.g., Does Payment Method depend on Gender?) -> Chi-Square Test (=CHISQ.TEST in Excel).',
          'Never run 6 separate t-tests to compare 4 regions — running multiple pairwise t-tests inflates your false-positive rate from 5% to nearly 27%! Use ANOVA first.',
          [
            { term: 'Two-Sample t-Test', meaning: 'Tests whether the Means of exactly 2 groups differ significantly (=T.TEST(range1, range2, 2, 3)).' },
            { term: 'One-Way ANOVA', meaning: 'Tests whether the Means of 3 or more groups differ simultaneously without inflating Type I errors.' },
            { term: 'Chi-Square Test', meaning: 'Tests independence between two categorical (Nominal) variables using frequency counts (=CHISQ.TEST).' }
          ],
          [
            { title: 'Run a 2-Group t-Test in Excel in 1 formula', detail: 'Put Group A values in A2:A20 and Group B in B2:B20, then type =T.TEST(A2:A20, B2:B20, 2, 3) (2 = two-tailed, 3 = unequal variances/Welch\'s t-test).', result: 'Returns the exact p-value directly! If < 0.05, the two group means differ significantly.' },
            { title: 'Run One-Way ANOVA in Excel for 3+ regions', detail: 'Go to Data tab -> Data Analysis -> Anova: Single Factor -> select your 4 regional columns -> OK.', result: 'Check the "P-value" cell in the ANOVA table — if < 0.05, at least one region differs significantly!' }
          ],
          '2 Means -> =T.TEST(A, B, 2, 3)  |  3+ Means -> ANOVA  |  Categories -> =CHISQ.TEST(actual, expected)',
          ['Type 3 in =T.TEST(..., 2, 3) uses Welch\'s t-test, which is safer because it does not assume both groups have identical variance.'],
          'If you don\'t see "Data Analysis" under Excel\'s Data tab, enable it free via File -> Options -> Add-ins -> Manage Excel Add-ins -> Go -> check "Analysis ToolPak"!',
          'Running 10 separate t-tests across 5 regions until one accidentally hits p = 0.04 (called p-hacking!).',
          'Practice matching: (a) Average salary Men vs Women -> t-Test; (b) Average sales across 4 cities -> ANOVA; (c) Plan Tier vs Churn Yes/No -> Chi-Square.',
          { q: 'Which test compares average monthly sales across 4 different Nigerian regions?', options: ['One-Way ANOVA', 'Chi-Square Test', 'Single Proportion Z-Test', 'Correlation only'], correctIndex: 0, explanation: 'One-Way ANOVA compares means across three or more groups simultaneously.' }
        ),
        makeLesson(
          'STA_20', '20. Running Clean Real-World Website A/B Tests', '16 min self-paced',
          'A/B Testing is hypothesis testing in action: you randomly split incoming website visitors 50/50 — half see your original page (Control A), half see your new design (Variant B). After reaching your pre-calculated sample size, you check BOTH Relative Lift % AND statistical significance (p < 0.05).\n\nCRITICAL RULE: NEVER "peek" every morning and stop the experiment the very first day p dips to 0.04! Peeking repeatedly can inflate your true False Positive rate from 5% to over 25% — always lock your sample size and test duration (minimum 1–2 full weeks to cover weekday & weekend behavior) BEFORE starting.',
          'Clean A/B testing discipline is one of the highest-paid Product Analytics skills in tech, e-commerce, and fintech.',
          [
            { term: 'Relative Lift %', meaning: '((Variant Rate − Control Rate) / Control Rate) × 100. Jumping from 4% to 6% is a +50% Relative Lift (+2 percentage points).' },
            { term: 'Peeking Problem', meaning: 'Checking p-value every day and stopping early as soon as p < 0.05 — drastically increases false positives!' }
          ],
          [
            { title: 'Lock your test plan BEFORE launching', detail: 'Write down: Primary Metric (Checkout Conversion), Minimum Sample Size per group (e.g., 1,200), and Fixed Duration (14 days).', result: 'Zero temptation to stop early on a lucky Tuesday.' },
            { title: 'Evaluate results in Module 5 Live Lab & Workbook', detail: 'Open Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx OR switch to "View How It Looks (Module 5 A/B p-Value Lab)" and enter your final counts.', result: 'Verify BOTH p < 0.05 AND meaningful business Lift % before shipping!' }
          ],
          'Lift % = ((p_Variant − p_Control) / p_Control) × 100\nZ = (pB − pA) / √(p_pool × (1 − p_pool) × (1/nA + 1/nB))',
          ['Distinguish Percentage Points (6% − 4% = +2 pp) from Relative Lift (+2 / 4 = +50% lift!).'],
          'Always run A/B tests for full 7-day multiples (7 or 14 days) so weekend shoppers and Monday office shoppers are balanced equally.',
          'Stopping an experiment after 24 hours because Variant B is briefly ahead.',
          'In Module 5 Live Lab, simulate a realistic landing page test: Control 2,500 visitors / 100 signups vs Variant 2,500 visitors / 135 signups. Is it significant?',
          { q: 'Why should you avoid stopping an A/B test early the first day p < 0.05?', options: ['Peeking inflates false positive rates', 'It saves too much time', 'The browser crashes', 'Means become zero'], correctIndex: 0, explanation: 'Repeatedly checking and stopping early dramatically inflates Type I (false positive) errors.' }
        )
      ]
    },
    {
      module: 'Module 6: Correlation, Regression & Capstone',
      tag: 'MODULE 6 • REGRESSION & CAPSTONE',
      modKey: 'mod6',
      lessons: [
        makeLesson(
          'STA_21', '21. Pearson Correlation (r) vs. Causation', '15 min self-paced',
          'Pearson Correlation (r) measures the strength and direction of a straight-line relationship between two numeric columns on a clean scale from −1.0 to +1.0:\n• r close to +1.0: Strong positive link (when Ad Spend goes up, Revenue goes up).\n• r close to 0.0: No straight-line link.\n• r close to −1.0: Strong negative link (when Price goes up, Units Sold go down).\n\nGOLDEN WARNING: Correlation NEVER proves Causation on its own! Ice cream sales and drowning incidents have r = +0.89 — eating ice cream doesn\'t cause drowning; a hidden third variable (hot summer weather, called a Confounding Variable) drives BOTH!',
          'Calling out confounding variables before executives spend millions on a correlated metric is the hallmark of a senior data analyst.',
          [
            { term: 'Pearson r', meaning: 'Linear correlation coefficient between −1 and +1 (Excel: =CORREL(X_range, Y_range)).' },
            { term: 'R-Squared (R²)', meaning: 'Square of r (Excel: =RSQ(Y_range, X_range)) — percentage of Y\'s movement explained by X.' },
            { term: 'Confounding Variable', meaning: 'A hidden third factor driving both X and Y at the same time (e.g., holiday season driving both ad spend and sales).' }
          ],
          [
            { title: 'Download & open Module 6 Capstone Workbook (.xlsx)', detail: 'Open Stats_M6_Correlation_Regression_Capstone.xlsx and inspect cell G6 (=CORREL(C6:C17, D6:D17)) and G7 (=RSQ(D6:D17, C6:C17)).', result: 'Pearson r = 0.998 and R² = 99.6% — an ultra-strong positive linear link!' },
            { title: 'Always inspect a Scatter Plot visually!', detail: 'Look at the Scatter Chart on M6_Regression_Forecast — dots form a crisp upward diagonal line. Never trust r alone without viewing a scatter plot (a U-shaped curve can have r = 0 even with a perfect pattern!).', result: 'Visual confirmation protects against non-linear traps.' }
          ],
          'Excel: =CORREL(X_range, Y_range)   |   =RSQ(Y_range, X_range)',
          ['Notice Excel\'s =RSQ(known_y, known_x) takes Y FIRST, then X!', 'Always plot an X-Y Scatter Chart before interpreting Pearson r.'],
          'Remember: r = −0.88 is JUST as strong a relationship as r = +0.88 — the minus sign only tells you the direction (as X rises, Y falls).',
          'Claiming "X causes Y" from observational correlation alone without checking seasonality or running a controlled A/B test.',
          'Switch to "View How It Looks (Module 6 Regression Capstone)" and inspect r, R², Slope, and Intercept computed live on our 12-month dataset.',
          { q: 'A correlation coefficient of r = −0.88 indicates:', options: ['Strong negative linear relationship', 'Weak relationship', 'No relationship', 'Causation proven'], correctIndex: 0, explanation: 'Values close to −1 indicate a strong inverse linear relationship.' }
        ),
        makeLesson(
          'STA_22', '22. Simple Linear Regression Forecasting (Ŷ = β0 + β1 × X)', '18 min self-paced',
          'Once you confirm two variables move together linearly, Simple Linear Regression draws the exact best-fitting straight line through your scatter plot so you can FORECAST future business outcomes:\n\nŶ = β0 (Intercept) + β1 (Slope) × X\n\nSuppose our model finds Revenue = ₦50,000 + 4.5 × AdSpend:\n• Intercept β0 = ₦50,000: Baseline organic revenue even at ₦0 ad spend.\n• Slope β1 = 4.5: Every extra ₦1 spent on ads is associated with an average +₦4.50 increase in Revenue!',
          'Budget forecasting, pricing elasticity, and demand planning all rely on Linear Regression — and you can build a working forecast model in Microsoft Excel in 2 minutes!',
          [
            { term: 'Slope (β1)', meaning: 'Expected change in Y (Revenue) for every 1-unit increase in X (Ad Spend). Excel: =SLOPE(Y_range, X_range).' },
            { term: 'Intercept (β0)', meaning: 'Predicted Y when X = 0 (baseline organic value). Excel: =INTERCEPT(Y_range, X_range).' },
            { term: 'Extrapolation Risk', meaning: 'Predicting wildly outside your observed data range (e.g., predicting ₦50M ad spend from a model trained only on ₦100k–₦400k!).' }
          ],
          [
            { title: 'Inspect live SLOPE & INTERCEPT in Module 6 Workbook', detail: 'In Stats_M6_Correlation_Regression_Capstone.xlsx, click G8 (=SLOPE(D6:D17, C6:C17)) and G9 (=INTERCEPT(D6:D17, C6:C17)).', result: 'Slope ≈ 4.52 and Intercept ≈ 58.1 — every ₦1k ad spend adds ~₦4.52k revenue!' },
            { title: 'Forecast next month\'s revenue live!', detail: 'Change cell G10 ("Test Next Month Ad Spend") from 500 to 450 and inspect cell G11 (=G9 + G8*G10).', result: 'Predicted Revenue updates instantly! You can also test this live inside our Module 6 Regression Lab right here.' }
          ],
          'Ŷ = β0 + β1 × X   |   Excel: =INTERCEPT(Y, X) + SLOPE(Y, X) * New_X',
          ['In Excel, SLOPE(known_y, known_x) and INTERCEPT(known_y, known_x) ALWAYS take Y (Outcome) FIRST and X (Driver) SECOND!'],
          'Right-click any dot on your Excel Scatter Chart -> Add Trendline -> check "Display Equation on chart" and "Display R-squared value on chart" for an instant visual equation!',
          'Swapping X and Y inside =SLOPE(X, Y) — that predicts Ad Spend from Revenue instead of Revenue from Ad Spend!',
          'Open Module 6 Live Lab, enter Test Ad Spend = 450 (₦k) in the live Regression Forecaster, and compare the predicted Revenue against the Excel workbook.',
          { q: 'In Revenue = 50,000 + 4.5 × AdSpend, what does 4.5 represent?', options: ['Expected increase in Revenue per ₦1 increase in AdSpend', 'Fixed baseline cost', 'Total profit', 'Error term'], correctIndex: 0, explanation: 'The slope β1 measures expected change in Y for each 1-unit increase in X.' }
        ),
        makeLesson(
          'STA_23', '23. Multiple Regression & Checking Model Assumptions', '16 min self-paced',
          'Real business revenue rarely depends on just ONE driver — it depends on Ad Spend, Sales Staff Count, Discounts, AND Seasonality all at the same time! Multiple Linear Regression combines several predictors cleanly: Ŷ = β0 + β1X1 + β2X2 + ... + βkXk.\n\nBefore trusting a Multiple Regression model, check 3 essential assumptions:\n1. Linearity: Each driver relates roughly linearly to Y.\n2. Residual Normality & Constant Spread: Prediction errors (Actual − Predicted) look like random noise around 0, with no obvious curve.\n3. No Multicollinearity: Your predictor columns (X1 and X2) shouldn\'t be near-duplicates of each other (measured by VIF — Variance Inflation Factor; keep VIF < 5)!',
          'Ignoring multicollinearity makes regression coefficients swing wildly or even flip from positive to negative — causing completely wrong budget recommendations.',
          [
            { term: 'Residuals (ε)', meaning: 'Prediction errors (Actual Y − Predicted Ŷ). Should look like random cloud noise with no pattern.' },
            { term: 'Multicollinearity', meaning: 'When two predictor variables (e.g., Facebook Impressions & Facebook Spend) are heavily correlated with each other, confusing the regression slopes.' },
            { term: 'Adjusted R²', meaning: 'Penalized version of R² that only rises when a new predictor genuinely improves the model (always use Adjusted R² for Multiple Regression!).' }
          ],
          [
            { title: 'Run Multiple Regression in Excel ToolPak', detail: 'Go to Data -> Data Analysis -> Regression -> set Input Y Range (Revenue) and Input X Range (multiple adjacent columns like AdSpend & TeamSize) -> check Labels -> OK.', result: 'Excel generates a complete Regression table with Adjusted R², ANOVA F-test, and individual p-values for every predictor!' },
            { title: 'Check individual predictor p-values & correlation matrix', detail: 'Run Data Analysis -> Correlation across your X columns first — if any pair has r > 0.85, drop one redundant column to prevent multicollinearity.', result: 'Your final model stays clean, stable, and easy to explain to leadership.' }
          ],
          'Ŷ = β0 + β1X1 + β2X2 + ... + βkXk   |   Check: Adjusted R², Predictor p < 0.05, VIF < 5',
          ['Plain R² ALWAYS goes up when you add random junk columns; Adjusted R² protects you by penalizing useless variables.'],
          'Simpler models with 2–3 clean, uncorrelated business drivers almost always outperform bloated 15-variable models in real-world forecasting.',
          'Keeping two nearly identical columns (like "Total Visits" and "Total Pageviews") in the same regression model.',
          'Explain in your Study Notes why Adjusted R² is safer than regular R² when comparing a 1-driver model vs a 4-driver model.',
          { q: 'High correlation between two predictor variables in multiple regression is called:', options: ['Multicollinearity', 'Skewness', 'Standard Error', 'ANOVA'], correctIndex: 0, explanation: 'Multicollinearity occurs when independent predictor columns are strongly correlated with each other.' }
        ),
        makeLesson(
          'STA_24', '24. Capstone Project: End-to-End Statistical Business Audit', '30 min capstone project',
          'You have mastered the entire statistical toolkit — from Data Types, EDA, Median/IQR Outlier Fences, and Z-Scores to Confidence Intervals, A/B Test p-Values, and Linear Regression Forecasting!\n\nYour Capstone Project brings all 6 modules together into a single executive-ready Statistical Audit that earns your verified Greach Impact Certificate: summarize descriptive KPIs & outlier flags, run a 95% Confidence Interval & A/B hypothesis test, build a Revenue regression forecast, and write a concise 1-page executive brief!',
          'Employers love candidates who combine Excel/Python fluency with genuine statistical judgment — this audit becomes a standout portfolio piece.',
          [
            { term: 'Statistical Audit Brief', meaning: 'A crisp 1-page executive report combining EDA, Outlier Audit, Hypothesis Test verdict, and Regression Forecast in clear business language.' }
          ],
          [
            { title: 'Step 1: Descriptive & Outlier Audit (Modules 1–2)', detail: 'Download Module 2 & Module 6 workbooks; report n, Mean, Median, Sample SD, exact Q1/Q3/IQR, and flag any 1.5×IQR outliers.', result: 'Clean, honest baseline metrics without outlier distortion.' },
            { title: 'Step 2: 95% Confidence Interval & A/B Test (Modules 4–5)', detail: 'State H₀ and H₁ clearly, compute the two-tailed p-value at α = 0.05, and present your 95% CI clearly.', result: 'Defensible Go / No-Go experiment decision.' },
            { title: 'Step 3: Linear Regression Forecast & Rubric Claim (Module 6)', detail: 'Deliver your Scatter Chart, r, R², Slope, Intercept, and next-quarter revenue forecast. Click "Capstone Rubric" in the top toolbar to self-grade and claim your verified certificate.', result: 'Your portfolio-ready Statistical Audit is complete.' }
          ],
          'Capstone Flow: 1. EDA & IQR Outliers -> 2. 95% CI -> 3. A/B Test (p < 0.05) -> 4. Regression Forecast -> 5. Executive Brief',
          ['Review the 100-point rubric via "Capstone Rubric" in the top bar before submitting.'],
          'Include one clear chart for each section (Histogram/Outlier chart, A/B conversion bar, Regression scatter plot) so non-technical managers immediately see your proof.',
          'Handing in raw formula sheets without writing a 3-bullet executive recommendation.',
          'Complete your final Knowledge Check below, open "Capstone Rubric" in the top bar, and claim your verified Statistics for Data Analysts certificate.',
          { q: 'What completes your Statistics for Data Analysts certification?', options: ['Submitting your statistical audit report & verified insights', 'Closing the tab', 'Skipping hypothesis tests', 'Deleting outliers blindly'], correctIndex: 0, explanation: 'Completing and submitting your end-to-end statistical audit earns your verified Greach Impact certificate.' }
        )
      ]
    }
  ];

  const STATS_DEEP_ENRICHMENT = {
    STA_1: {
      extraConcept: 'Why does separating Descriptive from Inferential statistics matter so much in a real job? Descriptive statistics summarizes the exact rows sitting inside your spreadsheet right now — zero guesswork. Inferential statistics takes a smaller sample (for example, 400 surveyed customers out of 50,000 total buyers) and mathematically quantifies how confident you can be when generalizing to the entire population.',
      workedExample: {
        title: 'Descriptive Report vs. Inferential Decision at a Retail Chain',
        scenario: 'A supermarket chain has 40,000 loyalty shoppers in Lagos and surveys 500 of them about a new delivery subscription.',
        walkthrough: '• Descriptive: Among the 500 surveyed shoppers, 310 said Yes (62.0%). This describes ONLY the 500 people asked.\n• Inferential: Using a 95% Confidence Interval (62% ± 4.3%), we infer that between 57.7% and 66.3% of all 40,000 shoppers would subscribe.',
        result: 'Management can safely budget warehouse trucks for ~23,000–26,500 subscribers without surveying all 40,000 people.'
      }
    },
    STA_2: {
      extraConcept: 'Choosing the wrong chart or formula almost always starts with misclassifying a column\'s measurement scale. Never calculate an average (Mean) on Nominal IDs like Branch Code (101, 102, 103) or Ordinal ratings (1=Poor to 5=Excellent) without thinking carefully — use Counts/Percentages for Nominal, Median/Mode for Ordinal, and Mean/SD for continuous Ratio metrics like Revenue or Delivery Time.',
      workedExample: {
        title: 'Classifying 4 Real Columns in a Greach Sales Table',
        scenario: 'Your raw CSV has columns: City, Satisfaction_Tier, Order_Count, and Revenue_NGN.',
        walkthrough: '• City ("Lagos", "Abuja") -> Nominal (labels, no order; use Mode & Bar Chart).\n• Satisfaction_Tier ("Low", "Medium", "High") -> Ordinal (ranked, uneven gaps; use Median).\n• Order_Count (0, 1, 2, 5) -> Discrete Ratio (counted whole integers).\n• Revenue_NGN (₦18,450.50) -> Continuous Ratio (true zero, full math valid).',
        result: 'Every column gets the right summary metric and chart automatically, preventing nonsensical outputs like "Average City = 2.4".'
      }
    },
    STA_3: {
      extraConcept: 'Never trust a Mean by itself! Imagine 9 employees in a small office each earn ₦200,000 per month, while the CEO earns ₦8,200,000. The Mean salary jumps to ₦1,000,000 — five times higher than what 90% of the staff actually earn! Reporting BOTH the Mean and the Median immediately exposes whether extreme high or low numbers are pulling the average away from reality.',
      workedExample: {
        title: 'Mean vs. Median on Skewed Lagos Order Values',
        scenario: 'Five daily orders come in: ₦18,000, ₦20,000, ₦22,000, ₦25,000, and one corporate bulk order of ₦415,000.',
        walkthrough: '• Mean = (18k + 20k + 22k + 25k + 415k) / 5 = ₦500,000 / 5 = ₦100,000.\n• Sorted middle value (Median) = ₦22,000 (the 3rd of 5 numbers).',
        result: 'The Mean (₦100k) is pulled up 4.5× by one corporate order, while the Median (₦22k) accurately represents a typical customer basket.'
      }
    },
    STA_4: {
      extraConcept: 'Exploratory Data Analysis (EDA) is your mandatory pre-flight safety check before building any dashboard or machine-learning model. In just 5 minutes of EDA — checking row counts, missing values, duplicates, Min/Max extremes, and a quick Histogram — senior analysts catch 80% of data corruption bugs (like negative ages, ₦0 test orders, or dates in 1900) before leadership ever sees them.',
      workedExample: {
        title: '5-Minute Pre-Flight EDA Audit on 120 Sales Rows',
        scenario: 'Before presenting Q2 sales, you inspect Count, Min, Max, Blank Cells, and a 5-bin Histogram.',
        walkthrough: '1. COUNT = 118 while total rows = 120 -> 2 missing revenue cells found!\n2. MIN = -15,000 -> 1 unflagged refund row sitting inside positive revenue!\n3. MAX = 850,000 while Median = 32,000 -> 1 extreme bulk outlier flagged for verification.',
        result: 'Fixing those 3 dirty rows during EDA saves you from reporting a wrong Q2 revenue total in front of management.'
      }
    },
    STA_5: {
      extraConcept: 'Two different sales reps can BOTH average ₦500,000 per week — yet Rep A sells ₦480k–₦520k every single week (rock-solid predictable), while Rep B sells ₦50k one week and ₦950k the next (wildly unpredictable). Spread metrics (Range, Variance, and Standard Deviation) measure consistency and operational risk. Remember: always use Sample SD (`STDEV.S`, dividing by `n - 1`) for business datasets because your data is a sample of ongoing operations.',
      workedExample: {
        title: 'Comparing Two Delivery Teams with the Same Mean Time',
        scenario: 'Team A delivery times (mins): [28, 30, 30, 32] (Mean = 30). Team B: [10, 20, 40, 50] (Mean = 30).',
        walkthrough: '• Team A deviations from 30: [-2, 0, 0, +2] -> Sum of squares = 8 -> Sample Variance = 8 / (4-1) = 2.67 -> Sample SD = √2.67 = 1.63 mins.\n• Team B deviations from 30: [-20, -10, +10, +20] -> Sum of squares = 1,000 -> Variance = 333.3 -> Sample SD = 18.26 mins.',
        result: 'Even though both teams average 30 minutes, Team A (SD = 1.6 min) is 11× more consistent and reliable than Team B (SD = 18.3 min).'
      }
    },
    STA_6: {
      extraConcept: 'Quartiles slice your sorted dataset into four equal 25% quarters: Q1 is the 25th percentile, Q2 is the Median (50th), and Q3 is the 75th percentile. The Interquartile Range (IQR = Q3 − Q1) measures the spread of the middle 50% of your customers — completely immune to extreme billionaires or data-entry typos sitting at the top or bottom 5%.',
      workedExample: {
        title: 'Finding Q1, Q3, and IQR for 9 Student Test Scores',
        scenario: 'Sorted scores: [52, 60, 65, 70, 74, 78, 82, 88, 96].',
        walkthrough: '• Using Excel QUARTILE.INC (linear interpolation on n=9):\n• Q1 (25% position = 0.25 × 8 = index 2) = 65.\n• Median Q2 (50% position = index 4) = 74.\n• Q3 (75% position = index 6) = 82.\n• IQR = Q3 − Q1 = 82 − 65 = 17 points.',
        result: 'The middle 50% of students all scored tightly between 65 and 82 (an IQR span of just 17 points).'
      }
    },
    STA_7: {
      extraConcept: 'Why do analysts never "guess" whether a large number is an outlier? Because guessing is subjective! John Tukey\'s universal 1.5×IQR rule gives you an objective, mathematical fence: Upper Fence = Q3 + 1.5 × IQR and Lower Fence = Q1 − 1.5 × IQR. Important: once flagged, NEVER delete an outlier blindly — investigate first! A typo (₦999,999,999) gets corrected, whereas a genuine VIP whale order gets analyzed in its own Enterprise segment.',
      workedExample: {
        title: 'Catching an ₦850k Outlier with the 1.5×IQR Rule',
        scenario: 'Order dataset (₦k): [18, 22, 24, 25, 28, 30, 32, 35, 38, 42, 850].',
        walkthrough: '• Q1 = 24.5, Q3 = 36.5 -> IQR = 36.5 − 24.5 = 12.0.\n• Upper Fence = 36.5 + (1.5 × 12.0) = 36.5 + 18.0 = 54.5.\n• Lower Fence = 24.5 − (1.5 × 12.0) = 6.5.',
        result: '₦850k exceeds the Upper Fence of ₦54.5k by nearly 16× — mathematically confirming it as a severe outlier to report separately.'
      }
    },
    STA_8: {
      extraConcept: 'Distribution shape tells you at a glance which summary statistics and statistical tests are trustworthy. Right-skewed (positively skewed) data — like household income, house prices, and e-commerce order totals — has a long tail stretching right, pulling Mean > Median. Left-skewed data — like easy exam scores clustered near 95% with a few 40% failures — pulls Mean < Median.',
      workedExample: {
        title: 'Diagnosing Skewness from Mean vs. Median Alone',
        scenario: 'Two reports land on your desk: Report A has Mean = ₦84k, Median = ₦32k. Report B has Mean = 76%, Median = 88%.',
        walkthrough: '• Report A: Mean (84k) >> Median (32k) -> Strong Right Skew (long tail of big-ticket orders pulling average up).\n• Report B: Mean (76%) < Median (88%) -> Left Skew (most scores high, pulled down by a few very low scores).',
        result: 'For both skewed reports, present the Median and IQR alongside the Mean so stakeholders see the true typical case.'
      },
      extraSteps: [{ title: 'Test Skewness on Your Own Computer (Excel)', detail: 'Open Stats_M2_Spread_Outliers_IQR_Workbook.xlsx in Excel and run =SKEW(B2:B12) on the skewed dataset.', result: 'A positive SKEW value above +1.0 mathematically confirms strong right skew.' }]
    },
    STA_9: {
      extraConcept: 'Probability is simply the long-run fraction of times an event happens — always bounded cleanly between 0 (0%, impossible) and 1 (100%, certain). Mastering the Complement Rule P(not A) = 1 − P(A) and Conditional Probability P(A | B) lets analysts calculate funnel drop-off rates, fraud alerts, and customer churn odds accurately.',
      workedExample: {
        title: 'Calculating Checkout Funnel Conditional Probability',
        scenario: 'Out of 1,000 website visitors, 250 add a course to cart, and 75 of those 250 complete payment.',
        walkthrough: '• P(Add to Cart) = 250 / 1,000 = 0.25 (25%).\n• P(Pay | Added to Cart) = 75 / 250 = 0.30 (30% conditional conversion).\n• P(Cart Abandonment | Added to Cart) = 1 − 0.30 = 0.70 (70% drop-off!).',
        result: 'Pinpointing a 70% conditional drop-off inside checkout tells your product team exactly where fixing UX yields the biggest revenue lift.'
      },
      extraSteps: [{ title: 'Verify Complement & Conditional Formulas in Excel', detail: 'Open Stats_M3_Probability_Distributions_Workbook.xlsx and compute P(Pass), P(Fail)=1-P(Pass), and conditional ratios across cohorts.', result: 'All mutually exclusive event probabilities sum strictly to 1.00 (100%).' }]
    },
    STA_10: {
      extraConcept: 'The Normal (Gaussian) Bell Curve appears everywhere in nature and business — from exam scores and manufacturing weights to daily call center volumes. Its famous 68-95-99.7 Empirical Rule gives you instant mental benchmarks: about 68% of observations fall within ±1 SD of the Mean, 95% within ±2 SD, and 99.7% within ±3 SD — anything outside ±3 SD happens less than 3 times in 1,000!',
      workedExample: {
        title: 'Applying the 68-95-99.7 Rule to Daily Support Tickets',
        scenario: 'A helpdesk averages Mean = 200 tickets/day with Standard Deviation = 25 tickets (normally distributed).',
        walkthrough: '• 68% of normal days fall between 200 ± 25 = 175 to 225 tickets.\n• 95% of days fall between 200 ± 50 = 150 to 250 tickets.\n• 99.7% of days fall between 200 ± 75 = 125 to 275 tickets.',
        result: 'Staffing for 250 tickets/day covers 97.5% of all operating days; if 310 tickets arrive (+4.4 SD), you know immediately a real system outage occurred!'
      }
    },
    STA_11: {
      extraConcept: 'How can you fairly compare a student who scored 82/100 on a brutal Statistics exam (class Mean 65, SD 8) against a student who scored 88/100 on an easy Excel quiz (class Mean 85, SD 6)? Raw scores mislead you — Z-Scores put both on the exact same universal ruler by measuring how many Standard Deviations above or below average each score sits!',
      workedExample: {
        title: 'Comparing Two Exam Scores Using Z-Scores',
        scenario: 'Ada scored 82 in Stats (Mean=65, SD=8). Tunde scored 88 in Excel (Mean=85, SD=6). Who performed better relative to their class?',
        walkthrough: '• Ada\'s Z-Score = (82 − 65) / 8 = +2.125 SD above class average (top ~1.7%!).\n• Tunde\'s Z-Score = (88 − 85) / 6 = +0.50 SD above class average (top ~31%).',
        result: 'Even though 82 < 88 in raw points, Ada\'s Z-Score (+2.13 vs +0.50) proves her performance was dramatically stronger relative to her peer group.'
      },
      extraSteps: [{ title: 'Compute Z-Scores in Excel Using STANDARDIZE()', detail: 'Open Stats_M3_Probability_Distributions_Workbook.xlsx and apply =STANDARDIZE(B2, $E$2, $E$3) down the entire scores column.', result: 'Every raw score transforms into a Z-score where Mean = 0 and SD = 1.' }]
    },
    STA_12: {
      extraConcept: 'Not every business variable follows a smooth bell curve! Whenever you count YES/NO outcomes out of a fixed number of trials (how many of 50 leads convert?), use the Binomial distribution (`BINOM.DIST`). Whenever you count random arrivals per hour or day (how many support calls hit the queue per hour?), use the Poisson distribution (`POISSON.DIST`). Picking the right distribution saves you from bad capacity forecasts.',
      workedExample: {
        title: 'Forecasting Sales Conversions (Binomial) & Hourly Calls (Poisson)',
        scenario: 'Each cold call has a 20% close rate (n = 10 calls). Separately, your hotline averages λ = 4 calls/hour.',
        walkthrough: '• Binomial: Expected sales = n × p = 10 × 0.20 = 2 sales. Exact probability of 3 sales in Excel: =BINOM.DIST(3, 10, 0.20, FALSE) = 20.1%.\n• Poisson: Probability of getting 6+ calls in an hour: =1 - POISSON.DIST(5, 4, TRUE) = 21.5%.',
        result: 'You can size your sales targets and customer support staffing using exact probabilities instead of guesswork.'
      },
      extraSteps: [{ title: 'Compare Binomial & Poisson in Excel', detail: 'In Excel, type =BINOM.DIST(3,10,0.2,FALSE) in one cell and =POISSON.DIST(4,4,FALSE) in another to verify exact event probabilities.', result: 'Excel returns 0.2013 (20.1%) and 0.1954 (19.5%) immediately.' }]
    },
    STA_13: {
      extraConcept: 'Even a massive sample of 10,000 responses is completely worthless if your sampling method is biased! Asking ONLY people who clicked an angry Twitter thread produces Selection Bias; asking only Lagos Victoria Island shoppers misses nationwide buying behavior. Random Sampling and Stratified Sampling (sampling proportionally from Lagos, Abuja, Port Harcourt, and Enugu) guarantee your findings represent reality.',
      workedExample: {
        title: 'Fixing a Biased Customer Satisfaction Survey with Stratification',
        scenario: 'Your customer base is 50% Lagos, 30% Abuja, and 20% Enugu, and you want to survey n = 200 customers.',
        walkthrough: '• Biased approach: Emailing everyone and taking the first 200 replies (which might be 85% Lagos power users).\n• Stratified Random Sample: Randomly draw 100 from Lagos (50%), 60 from Abuja (30%), and 40 from Enugu (20%).',
        result: 'Every region is represented in its exact true proportion, eliminating geographic distortion.'
      },
      extraSteps: [{ title: 'Build a Random Sample Selector in Excel', detail: 'Add a helper column =RAND() next to your customer list, copy-paste values, sort smallest to largest, and select the top 50 rows.', result: 'You now have an unbiased, reproducible random sample.' }]
    },
    STA_14: {
      extraConcept: 'The Central Limit Theorem (CLT) is the crown jewel of applied statistics: even if individual customer spend is wildly skewed (not bell-shaped at all!), if you take random samples of size n ≥ 30 and compute their Sample Means, those Sample Means ALWAYS form a clean Normal Bell Curve centered on the true population average! That single theorem is why Z-tests, t-tests, and Confidence Intervals work on real messy business data.',
      workedExample: {
        title: 'Watching Standard Error Shrink as Sample Size Grows',
        scenario: 'Individual order amounts have SD (s) = ₦20,000. Compare taking n = 25 orders vs. n = 400 orders.',
        walkthrough: '• At n = 25: Standard Error (SE) = s / √n = 20,000 / 5 = ₦4,000.\n• At n = 400 (16× larger sample): SE = 20,000 / 20 = ₦1,000 (4× tighter precision!).',
        result: 'Remember the Square-Root Law: to cut your Margin of Error in half, you must quadruple (4×) your sample size.'
      },
      extraSteps: [{ title: 'Test the √n Law in Module 4 Workbook', detail: 'Open Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx and change sample size n from 25 to 100 and 400.', result: 'Watch the Standard Error and Margin of Error shrink proportionally by 2× and 4×.' }]
    },
    STA_15: {
      extraConcept: 'A single point estimate ("Average Order = ₦42,500") hides uncertainty. A 95% Confidence Interval ("₦40,100 to ₦44,900") tells leadership BOTH the best estimate AND how precise your measurement is! Narrow intervals mean high precision (large n or low variance); wide intervals warn management that you need more data before committing millions of Naira.',
      workedExample: {
        title: 'Calculating a 95% Confidence Interval for Weekly Revenue',
        scenario: 'Across n = 36 weeks, Sample Mean = ₦420,000 and Sample SD (s) = ₦60,000.',
        walkthrough: '1. Standard Error (SE) = 60,000 / √36 = 60,000 / 6 = ₦10,000.\n2. Margin of Error (95% Z = 1.96) = 1.96 × ₦10,000 = ₦19,600.\n3. Lower Bound = 420,000 − 19,600 = ₦400,400; Upper Bound = ₦439,600.',
        result: 'Executive statement: "We are 95% confident true average weekly revenue sits between ₦400,400 and ₦439,600."'
      },
      extraSteps: [{ title: 'Check the Live 95% CI Readout in Module 4 Lab', detail: 'Switch to View How It Looks (Module 4 Lab) and read the purple 95% Confidence Interval strip directly beneath the KPI cards.', result: 'See exact SE, Margin of Error, and executive interval update live as you edit numbers.' }]
    },
    STA_16: {
      extraConcept: 'Before launching any survey or A/B experiment, smart analysts calculate the required Sample Size (n) upfront! Running an A/B test with only 40 visitors is almost guaranteed to fail because random noise drowns out a real 3% lift; running with 500,000 when 4,000 was enough wastes weeks of marketing budget.',
      workedExample: {
        title: 'Sizing a Survey for ±3% Margin of Error at 95% Confidence',
        scenario: 'You want to estimate customer satisfaction percentage within ±3% (E = 0.03) at 95% confidence (Z = 1.96), using conservative p = 0.50.',
        walkthrough: '• Formula: n = (Z² × p × (1 − p)) / E²\n• Numerator = (1.96² × 0.5 × 0.5) = 3.8416 × 0.25 = 0.9604.\n• Denominator = 0.03² = 0.0009.\n• n = 0.9604 / 0.0009 = 1,067.1 -> round UP to 1,068 respondents.',
        result: 'Surveying 1,068 randomly selected customers guarantees ±3% precision — whether your total customer base is 20,000 or 20 million!'
      },
      extraSteps: [{ title: 'Compare ±5% vs ±3% Sample Sizes in Excel', detail: 'Open Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx and plug E=0.05 (n=385) vs E=0.03 (n=1,068) into the sample size formula.', result: 'See instantly why tighter precision demands larger sample budgets.' }]
    },
    STA_17: {
      extraConcept: 'Hypothesis testing works just like a courtroom trial! The defendant starts "innocent until proven guilty" — that is your Null Hypothesis (H₀: "The new landing page has NO effect; A = B"). You collect experimental evidence and ask: "If H₀ were truly right, how shocking is the result we observed?" Only when the evidence passes the strict threshold (α = 0.05) do you Reject H₀ in favor of the Alternative Hypothesis (H₁).',
      workedExample: {
        title: 'Framing H₀ and H₁ for a Pricing Page Redesign',
        scenario: 'Your team wants to test whether adding a Naira installment badge increases course enrollment conversion above the current 4.8% rate.',
        walkthrough: '• H₀ (Null — Status Quo): Conversion_New = Conversion_Old (installment badge makes zero difference).\n• H₁ (Alternative — Claim): Conversion_New ≠ Conversion_Old (installment badge changes conversion rate).\n• Significance threshold: α = 0.05 (5% maximum allowed risk of a false alarm).',
        result: 'Clear pre-registered hypotheses prevent teams from moving the goalposts after peeking at results.'
      },
      extraSteps: [{ title: 'Inspect the Live A/B Hypothesis Setup in Module 5 Lab', detail: 'Click View How It Looks (Module 5 A/B Test Lab) and inspect Control (A) vs. Variant (B) conversion inputs.', result: 'See how H₀ vs. H₁ translates directly into a live Z-statistic and verdict banner.' }]
    },
    STA_18: {
      extraConcept: 'The p-Value is the most misunderstood number in data analytics, so lock down the exact definition: the p-Value is the probability of seeing a difference at least as extreme as yours purely by random luck IF the Null Hypothesis (no real difference) were true. Small p-value (< 0.05) -> random luck is unlikely -> Reject H₀! Large p-value (≥ 0.05) -> easily explained by chance -> Fail to Reject H₀.',
      workedExample: {
        title: 'Interpreting p = 0.018 vs. p = 0.34 in Two Real Tests',
        scenario: 'Test 1 (Checkout Redesign) returns +2.4% lift with p = 0.018. Test 2 (Button Color) returns +0.9% lift with p = 0.34.',
        walkthrough: '• Test 1: p = 0.018 < 0.05 -> Only a 1.8% chance this lift happened by luck -> Statistically Significant! Ship Variant B.\n• Test 2: p = 0.34 ≥ 0.05 -> A 34% chance this lift is pure random noise -> NOT significant. Keep Control or test a bolder change.',
        result: 'Always pair p-values with business materiality: a +0.02% lift with p = 0.001 on 10M users is statistically significant, yet too tiny to justify a ₦5M engineering cost!'
      },
      extraSteps: [{ title: 'Experiment with the Live p-Value Threshold', detail: 'In Module 5 Lab, change Variant B conversions from 72 to 60 and then to 80 while watching p-value cross 0.05.', result: 'Watch the verdict flip cleanly between Statistically Significant (Green) and Not Significant (Amber).' }]
    },
    STA_19: {
      extraConcept: 'Real-world A/B testing comes down to choosing the right test for your metric type: use a Two-Proportion Z-Test for binary conversion rates (Clicked vs. Didn\'t Click, Paid vs. Didn\'t Pay), a Two-Sample t-Test (`T.TEST`) when comparing continuous averages like Revenue Per User between 2 groups, and One-Way ANOVA when comparing 3 or more groups simultaneously (preventing the False Positive explosion of running dozens of separate t-tests!).',
      workedExample: {
        title: 'Running a Two-Proportion Z-Test on 1,000 Visitors Each',
        scenario: 'Control A: 48 orders / 1,000 visitors (4.8%). Variant B: 72 orders / 1,000 visitors (7.2%).',
        walkthrough: '1. Pooled proportion p̂ = (48 + 72) / (1,000 + 1,000) = 120 / 2,000 = 0.060.\n2. Standard Error = √[0.06 × 0.94 × (1/1000 + 1/1000)] = 0.01062.\n3. Z = (0.072 − 0.048) / 0.01062 = +2.26 -> Two-tailed p-value = 0.0238.',
        result: 'Since p = 0.0238 < 0.05, Variant B\'s +50% relative conversion lift (+2.4 percentage points) is statistically significant!'
      },
      extraSteps: [{ title: 'Verify Exact Excel Formulas in Module 5 Workbook', detail: 'Open Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx in Excel and inspect the live pooled Z and NORM.S.DIST formulas.', result: 'Confirm your Excel workbook matches our browser lab to 4 decimal places.' }]
    },
    STA_20: {
      extraConcept: 'Every decision carries two opposite failure risks. A Type I Error (False Positive, probability = α = 5%) is shipping a useless feature thinking it worked — wasting budget. A Type II Error (False Negative, probability = β, usually 20%) is throwing away a genuinely profitable winning idea because your sample size was too small to detect it! Statistical Power (1 − β, target ≥ 80%) measures your test\'s sensitivity to catch real winners.',
      workedExample: {
        title: 'Balancing Type I vs. Type II Errors in Fraud Detection',
        scenario: 'A bank\'s fraud alert system flags suspicious card transactions automatically.',
        walkthrough: '• Type I Error (False Positive): Blocking a legitimate customer\'s card at a Lagos restaurant (annoying, customer calls support).\n• Type II Error (False Negative): Letting a ₦2,500,000 stolen card transaction go through undetected (direct financial loss!).',
        result: 'Understanding which error costs more money lets analysts tune their α threshold smartly instead of blindly leaving everything at 0.05.'
      },
      extraSteps: [{ title: 'Document Both Error Risks for a Business Experiment', detail: 'Write down the exact Naira cost of a False Positive vs. a False Negative for your company\'s next marketing test.', result: 'You immediately see whether to tighten α to 0.01 or raise sample size to boost Power to 90%.' }]
    },
    STA_21: {
      extraConcept: 'Pearson Correlation (r) ranges strictly from −1.0 (perfect downward straight line) through 0.0 (no linear relationship) to +1.0 (perfect upward straight line). Always plot a Scatter Chart FIRST! Two famous traps catch beginners: (1) nonlinear U-shaped patterns can have r ≈ 0 despite a huge real relationship, and (2) Correlation does NOT prove Causation — ice cream sales and swimming drownings correlate at r = +0.85 solely because hot weather drives both!',
      workedExample: {
        title: 'Interpreting r = +0.998 Between Ad Spend & Revenue',
        scenario: 'Across 12 months, monthly Ad Spend (₦100k to ₦400k) and Revenue (₦520k to ₦1,860k) yield r = +0.998.',
        walkthrough: '• Direction: Positive (+) -> higher ad spend moves consistently with higher revenue.\n• Strength: 0.998 is an exceptionally strong linear association.\n• Caution Check: Confirm no hidden confounder (like holiday season discounts) drove both simultaneously.',
        result: 'Strong positive linear correlation confirms Simple Linear Regression is an appropriate forecasting tool here.'
      },
      extraSteps: [{ title: 'Inspect the Live Correlation & Scatter Model', detail: 'Open Module 6 Live Lab (Regression Forecast tab) and download Stats_M6_Correlation_Regression_Capstone.xlsx to view the Excel Scatter Chart.', result: 'See how tightly the 12 monthly dots hug the upward trendline.' }]
    },
    STA_22: {
      extraConcept: 'Simple Linear Regression draws the single "best-fitting" straight line through your scatter plot by minimizing the sum of squared vertical errors (Ordinary Least Squares). Its equation Ŷ = β0 + β1 × X has two immediately actionable business numbers: the Intercept (β0) is your baseline revenue when X = 0, and the Slope (β1) is your exact marginal return — how many Naira of Revenue you gain for every extra ₦1 spent on ads!',
      workedExample: {
        title: 'Forecasting Revenue for a ₦500k Ad Budget',
        scenario: 'From our 12-month dataset: Intercept (β0) = 61.5 (₦k), Slope (β1) = 4.49, R² = 99.6%.',
        walkthrough: '1. Plug X = 500 (₦500k Ad Spend) into Ŷ = 61.5 + 4.49 × X.\n2. Ŷ = 61.5 + (4.49 × 500) = 61.5 + 2,245 = ₦2,306.5k (~₦2.31M).\n3. Interpretation of Slope (4.49): Every extra ₦1,000 in ads generates roughly ₦4,490 in revenue!',
        result: 'Beware extreme extrapolation: predicting at ₦500k (near our ₦400k max) is reasonable, but predicting at ₦50,000k assumes diminishing returns never kick in.'
      },
      extraSteps: [{ title: 'Test Custom Ad Spend Forecasts Live & in Excel', detail: 'Type 300, 500, and 650 into the Module 6 Regression Lab input, then check =INTERCEPT() + SLOPE()*500 in the downloaded Module 6 Excel file.', result: 'Both browser lab and Microsoft Excel produce the identical forecast.' }]
    },
    STA_23: {
      extraConcept: 'Real business outcomes rarely depend on just ONE input — house prices depend on Location + Square Meters + Bedrooms + Age simultaneously! Multiple Linear Regression (`Ŷ = β0 + β1X1 + β2X2 + ...`) isolates each driver\'s unique impact while holding the other factors constant. Always check Adjusted R² (which penalizes useless extra variables) and watch for Multicollinearity (when two predictors measure the same thing and destabilize slopes).',
      workedExample: {
        title: 'Reading a 2-Driver Revenue Regression Equation',
        scenario: 'Model: Monthly_Revenue(₦k) = 150 + 4.1×(Ad_Spend_₦k) + 85×(Sales_Reps), Adjusted R² = 89.4%.',
        walkthrough: '• Holding Sales Reps fixed, +₦10k Ad Spend predicts +₦41k revenue.\n• Holding Ad Spend fixed, hiring +1 Sales Rep predicts +₦85k monthly revenue.\n• Adjusted R² = 89.4% means 89.4% of monthly revenue variance is explained by these 2 drivers.',
        result: 'Leadership can compare ROI per Naira of adding ad spend vs. hiring an extra rep directly from the regression slopes.'
      },
      extraSteps: [{ title: 'Run Multiple Regression in Excel Data Analysis ToolPak', detail: 'Enable Analysis ToolPak (Practice Tools -> My PC guide), click Data -> Data Analysis -> Regression, select Y range and multiple X columns -> OK.', result: 'Excel generates a full ANOVA table with Adjusted R², Coefficients, and per-variable p-values.' }]
    },
    STA_24: {
      extraConcept: 'What separates a junior number-cruncher from a senior data analyst? Senior analysts never dump 50 formulas onto a slide and walk away. They tell a tight, evidence-backed story in 4 chapters: (1) What is the clean baseline & are outliers distorting it? (2) How precise is our average (95% CI)? (3) Did our experiment beat chance (A/B p-value)? (4) What should we forecast & do next (Regression + 3 action bullets)?',
      workedExample: {
        title: 'Sample 4-Line Executive Capstone Summary',
        scenario: 'Combining Modules 1–6 into one crisp boardroom recommendation.',
        walkthrough: '• Baseline & Outliers: Typical order is ₦30k (Median), IQR ₦12k; 1 corporate order (₦850k) flagged above ₦54.5k Upper Fence.\n• Experiment: Variant B lifted conversion 4.8% -> 7.2% (p = 0.0238 < 0.05) -> Approve rollout.\n• Forecast: At ₦500k Ad Spend, Regression (R² = 99.6%) projects ₦2.31M revenue.',
        result: 'Any executive can read those 3 bullets in 20 seconds and make an immediate, statistically defensible decision.'
      }
    }
  };

  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (les) {
      var extra = STATS_DEEP_ENRICHMENT[les.id];
      if (!extra) return;
      if (extra.extraConcept && les.concept && les.concept.indexOf(extra.extraConcept.slice(0, 30)) === -1) {
        les.concept = les.concept + '\n\n' + extra.extraConcept;
      }
      if (extra.workedExample) les.workedExample = extra.workedExample;
      if (Array.isArray(extra.extraSteps) && extra.extraSteps.length) {
        les.steps = (les.steps || []).concat(extra.extraSteps);
      }
    });
  });


  // === HUMANIZED GRANULAR DEPTH & 4-QUESTION QUIZ ENRICHMENT ===
  const STATS_ENRICHMENT = {
  "STA_1": {
    "zeroAssumption": "Did math class in secondary school make you nervous? Set that fear aside completely. Statistics for data analysts is NOT memorizing scary Greek proofs — it is simply learning how to separate real patterns from random luck before a company spends real money.",
    "extraConcept": "Every day, people make gut-feeling guesses: 'Sales dropped 4% this Tuesday, maybe our new banner failed!' Without statistics, teams panic over normal daily noise and cancel ideas that were actually working — or celebrate a lucky weekend spike and waste millions scaling it.\n\nStatistics splits into two everyday superpowers: **Descriptive Statistics** (summarizing what already happened cleanly with averages, medians, and charts) and **Inferential Statistics** (using a small sample — like 500 surveyed shoppers — to make confident, math-backed statements about 50,000 shoppers).",
    "workedExample": {
      "title": "Nneka Saves Her Startup From Canceling a Winning Checkout Redesign",
      "scenario": "Nneka worked at an online grocery app in Yaba. Two days after launching a cleaner checkout page, Monday orders dipped by 6%. The founder panicked and ordered engineers to roll back the new page immediately.",
      "walkthrough": "Nneka pulled the previous 12 Mondays of order history and computed the normal week-to-week swing (standard deviation = ±11%). A 6% dip was completely ordinary Monday noise! She asked for 14 full days of data before judging.",
      "result": "By day 14, completed checkouts were up +18% over the prior month with strong statistical confidence. Using statistics stopped an emotional rollback that would have cost ₦9M per quarter."
    },
    "extraQuizzes": [
      {
        "q": "What is the key difference between Descriptive Statistics and Inferential Statistics?",
        "options": [
          "Descriptive summarizes the data you ALREADY have; Inferential uses a sample to draw conclusions and test hypotheses about a larger population",
          "Descriptive uses Python while Inferential only uses calculators",
          "Descriptive is only for finance and Inferential is only for medicine",
          "They are two different words for the exact same thing"
        ],
        "correctIndex": 0,
        "explanation": "Descriptive statistics tells you what is inside your table today; inferential statistics helps you generalize safely beyond your sample."
      },
      {
        "q": "A boutique manager notices Tuesday revenue dropped 5% compared to Monday and immediately fires the cashier. What statistical mistake did they make?",
        "options": [
          "Reacting to random day-to-day variation (noise) without checking normal baseline fluctuation or collecting enough observations",
          "Using too large of a sample size",
          "Calculating the median instead of the mean",
          "Running a 95% confidence interval"
        ],
        "correctIndex": 0,
        "explanation": "Business numbers wiggle every single day; statistics teaches us to distinguish meaningful signals from ordinary random noise."
      },
      {
        "q": "Why do global employers test data analysts on statistical thinking even when the job primarily uses Excel, SQL, or Power BI?",
        "options": [
          "Because charts and SQL queries can still tell dangerously misleading stories if the analyst confuses averages, ignores outliers, or mistakes correlation for causation",
          "Because SQL cannot add numbers without a p-value",
          "Only to make interviews longer",
          "Because Power BI does not have bar charts"
        ],
        "correctIndex": 0,
        "explanation": "Tools pull numbers; statistical judgment ensures the business decisions made from those numbers are actually true."
      }
    ]
  },
  "STA_2": {
    "zeroAssumption": "Before calculating ANY average or chart, you must know what *kind* of data sits in a column. You cannot take the 'average' of phone numbers or postal codes just because they are written with digits! The 4 NOIR scales give you an instant cheat code.",
    "extraConcept": "Think of the 4 NOIR scales as a ladder of math power:\n1. **Nominal** (Names/Labels only — City, Payment Method, Product Category): you can only count frequencies and find the Mode.\n2. **Ordinal** (Ordered ranks — Poor / Fair / Good / Excellent, 1st / 2nd / 3rd): order matters, so Median works, but the gap between 'Fair' and 'Good' isn't mathematically identical.\n3. **Interval** (Equal spacing, NO true zero — Celsius temperature, calendar years): 20°C is NOT 'twice as hot' as 10°C because 0°C doesn't mean zero heat.\n4. **Ratio** (Equal spacing WITH a true zero — Naira Revenue, Age, Weight, Clicks): ₦0 truly means no money, so ratios ('twice as much revenue') are 100% valid!",
    "workedExample": {
      "title": "Uche Catches a Broken 'Average Customer ID' KPI on a Retail Report",
      "scenario": "A junior intern exported a sales sheet where `Branch_Code` was numbered `101` (Lagos), `102` (Abuja), `103` (Kano) and `Satisfaction` was coded `1` to `5`. Excel happily computed `Average Branch_Code = 101.8` on a PivotTable.",
      "walkthrough": "Uche audited each column with the NOIR checklist: `Branch_Code` is Nominal (switch PivotTable to Count, never Average), `Satisfaction` is Ordinal (report Median and % Top-2-Box '4 or 5'), and `Order_Value_NGN` is Ratio (Mean, Sum, and % growth are all valid).",
      "result": "The cleaned report stopped confusing managers with meaningless numbers and clearly highlighted that 78% of Abuja buyers rated delivery 4 or 5 stars."
    },
    "extraQuizzes": [
      {
        "q": "A hospital dataset stores patient blood types (`A`, `B`, `AB`, `O`). Which NOIR measurement scale is Blood Type?",
        "options": [
          "Nominal (pure category labels with no natural order)",
          "Ratio (has a true mathematical zero)",
          "Interval (equal numerical spacing)",
          "Ordinal (ranked from best to worst)"
        ],
        "correctIndex": 0,
        "explanation": "Blood types are pure named categories with no inherent ranking, making them Nominal data."
      },
      {
        "q": "Why is '2026 Revenue in Naira' classified as Ratio data rather than Interval data?",
        "options": [
          "Because ₦0 represents a true absence of revenue, making statements like '₦400k is twice ₦200k' mathematically true",
          "Because Naira uses commas",
          "Because revenue can only be counted on Fridays",
          "Because Ratio means 'categories without order'"
        ],
        "correctIndex": 0,
        "explanation": "Ratio scales have both equal intervals and an absolute true zero, unlocking multiplication and ratio comparisons."
      },
      {
        "q": "Survey respondents rate delivery speed as `Very Slow`, `Slow`, `Fast`, `Very Fast`. Which scale is this, and what central tendency measure fits best?",
        "options": [
          "Ordinal scale — Median (or % choosing Fast/Very Fast) fits best because responses have order but uneven psychological spacing",
          "Nominal scale — multiply every label by 2",
          "Ratio scale — divide 'Very Fast' by 'Slow'",
          "Interval scale — compute standard deviation of the words"
        ],
        "correctIndex": 0,
        "explanation": "Ordinal categories have a clear rank order, so Median and proportions summarize them honestly."
      }
    ]
  },
  "STA_3": {
    "zeroAssumption": "Imagine cooking a giant pot of jollof rice for 200 guests. You do NOT eat the whole pot to check if it needs salt — you stir it well and taste ONE spoonful! The whole pot is the **Population**; your well-stirred spoonful is a **Representative Sample**.",
    "extraConcept": "Here is where bad analytics happens in real life: what if you forget to stir the pot and only scoop rice from the top corner where all the seasoning settled? Your sample is **biased** — it lies about the whole pot!\n\nIn business data, **Selection Bias** and **Survivorship Bias** silently wreck surveys every week. If you only email a satisfaction survey to customers who just bought a VIP subscription, you completely miss the angry customers who abandoned their cart and left. A small, unbiased random sample of 400 customers beats a biased sample of 40,000 every single time.",
    "workedExample": {
      "title": "Halima Uncovers Hidden Selection Bias in an App Rating Survey",
      "scenario": "Halima's fintech team proudly reported a 4.8/5.0 customer satisfaction score after surveying 2,000 users. Yet support calls and account closures were climbing every week.",
      "walkthrough": "Halima inspected HOW the 2,000 responses were collected and discovered the survey popup ONLY appeared *after* a user completed a successful instant transfer! Users whose transfers failed or timed out never saw the popup.",
      "result": "Halima designed a stratified random sample across both active users and users who experienced failed transactions in the last 30 days. The true CSAT was 3.4/5.0, prompting an urgent payment-gateway fix that cut churn by 24%."
    },
    "extraQuizzes": [
      {
        "q": "A gym wants to know why local residents don't exercise, so they survey 300 people walking out of the gym at 7:00 AM. What fatal statistical flaw ruins this study?",
        "options": [
          "Selection / Sampling Bias — people walking out of a gym at 7 AM already exercise and do not represent non-exercising residents",
          "The sample size of 300 is too big",
          "They forgot to sort names alphabetically",
          "They used a Ratio variable instead of Nominal"
        ],
        "correctIndex": 0,
        "explanation": "If your sampling method systematically excludes the very people you need to understand, even thousands of responses will mislead you."
      },
      {
        "q": "Why does **Stratified Random Sampling** often outperform simple random sampling when a company has 5 regions of very different sizes?",
        "options": [
          "It guarantees every region (including smaller branches like Enugu or Jos) is fairly represented proportionally instead of being accidentally missed by chance",
          "It lets the analyst hand-pick only their favorite customers",
          "It eliminates the need to clean missing values",
          "It forces every region to have identical revenue"
        ],
        "correctIndex": 0,
        "explanation": "Stratification splits the population into key subgroups first, then randomly samples within each subgroup so no segment is overlooked."
      },
      {
        "q": "In statistics, what is the difference between a **Parameter** and a **Statistic**?",
        "options": [
          "A Parameter describes the entire Population (often unknown, like true mean μ); a Statistic is computed from your Sample (like sample mean x̄) to estimate it",
          "Parameters are only for SQL; Statistics are only for Excel",
          "A Statistic is always larger than a Parameter",
          "They are unrelated to sampling"
        ],
        "correctIndex": 0,
        "explanation": "Memory hook: **P**arameter = **P**opulation, **S**tatistic = **S**ample."
      }
    ]
  },
  "STA_4": {
    "zeroAssumption": "Ever opened a brand-new dataset and stared at 5,000 rows thinking 'Where do I even begin?' Exploratory Data Analysis (EDA) is your calm, repeatable 4-step inspection checklist before building a single chart or model.",
    "extraConcept": "Professional data analysts NEVER jump straight to a dashboard or machine learning model on an uninspected file. Just like a doctor checks pulse, blood pressure, and temperature before prescribing medicine, your 4-step EDA ritual checks:\n1. **Shape & Grain**: How many rows and columns exist, and what does ONE row represent (one invoice, one item line, or one customer)?\n2. **Data Quality & Missingness**: Which columns have blanks, duplicates, negative ages, or text inside numeric columns?\n3. **Univariate Distributions**: Mean, Median, Min, Max, and Skew of every numeric column + frequency counts of every category.\n4. **Relationships & Anomalies**: Do variables move together, and are there extreme spikes that are typos vs real VIP orders?",
    "workedExample": {
      "title": "Dapo Spots 190 Duplicate Rows and a Negative Price Before a Board Report",
      "scenario": "Dapo received a fresh export of 3,400 retail sales rows 2 hours before an investor call. A colleague suggested plugging it straight into a revenue bar chart.",
      "walkthrough": "Dapo ran his 5-minute 4-step EDA checklist first: `COUNT` vs `COUNTA` revealed 42 blank revenue cells, Duplicate check caught 190 double-imported orders inflating revenue by ₦6.8M, and `MIN(Unit_Price)` revealed `-₦45,000` (refunds mixed into sales).",
      "result": "Fixing those 3 hidden landmines before presenting prevented a humiliating ₦6.8M overstatement in front of investors."
    },
    "extraQuizzes": [
      {
        "q": "During Step 1 of EDA ('Understanding Grain'), why is knowing what ONE single row represents so critical?",
        "options": [
          "If one order has 3 product line-items (3 rows), counting rows gives item count — NOT unique customer or unique order count!",
          "Because Excel only allows 100 rows per grain",
          "It changes the color of the worksheet",
          "Grain only matters in agriculture datasets"
        ],
        "correctIndex": 0,
        "explanation": "Misreading table grain is one of the top causes of double-counted revenue and inflated customer counts."
      },
      {
        "q": "In Step 2 of EDA, you notice `MIN(Customer_Age) = -4` and `MAX(Customer_Age) = 999`. What should you do FIRST?",
        "options": [
          "Investigate the source system to see if `-4` is a typo and `999` is a placeholder code for 'Unknown', then clean/flag them before computing averages",
          "Leave them in so `AVERAGE(Age)` includes 999",
          "Delete the entire dataset and give up",
          "Multiply every age by 2"
        ],
        "correctIndex": 0,
        "explanation": "Sentinel codes like `999` or `-1` silently corrupt averages and standard deviations unless caught during EDA."
      },
      {
        "q": "Why should you always inspect BOTH `Mean` and `Median` plus `Min` and `Max` during Step 3 of EDA?",
        "options": [
          "A large gap between Mean and Median (or an extreme Max) immediately warns you of heavy skew or outliers before you chart or model",
          "Because Mean and Median are always equal",
          "Only to fill extra columns in Excel",
          "Because Min and Max replace the need for charts"
        ],
        "correctIndex": 0,
        "explanation": "Comparing Mean vs Median alongside Min/Max gives an instant X-ray of data shape and extreme values."
      }
    ]
  },
  "STA_5": {
    "zeroAssumption": "Everyone learns how to calculate an average in primary school — add everything up and divide by how many numbers you have. What school rarely teaches is how ONE billionaire walking into a coffee shop makes the 'average' lie completely!",
    "extraConcept": "Picture 9 everyday workers sitting in a cafe in Surulere, each earning ₦250,000/month. The Mean salary in the room is ₦250,000, and the Median (middle person) is ₦250,000. Now a tech billionaire earning ₦100,000,000/month walks through the door. Suddenly the **Mean** skyrockets to **₦10.2 MILLION** — making it sound like everyone in that cafe is rich! Meanwhile, the **Median** stays calmly at **₦250,000**, telling the honest truth about the typical person.\n\nUse **Mean** when data is fairly symmetrical (test scores, factory bottle weights). Use **Median** whenever money, house prices, delivery times, or outliers pull one side heavily. Use **Mode** for categories or most popular sizes (like best-selling shoe size `42`).",
    "workedExample": {
      "title": "Chisom Proves Why Median Delivery Time Beat Mean Delivery Time for Logistics SLA",
      "scenario": "A dispatch company boasted an 'average delivery time of 52 minutes', yet customers kept complaining on social media — or conversely, on another route 95% of deliveries took 25 minutes while 2 flooded trucks took 9 hours, making the Mean jump to 68 minutes.",
      "walkthrough": "Chisom reported BOTH the Median (26 minutes — what a typical customer actually waits) and the 90th Percentile (48 minutes — worst-case for 9 out of 10 customers) while flagging the 2 flooded-truck outliers separately.",
      "result": "Operations stopped blaming healthy riders for 2 weather anomalies and focused resources specifically on flood-prone routes."
    },
    "extraQuizzes": [
      {
        "q": "Five Lagos apartments rent for ₦1.2M, ₦1.4M, ₦1.5M, ₦1.6M, and ₦25.0M (a penthouse). Which single metric best represents what a *typical* renter pays?",
        "options": [
          "The Median (₦1.5M), because the ₦25M penthouse wildly inflates the Mean to ₦6.14M",
          "The Mean (₦6.14M)",
          "The Maximum (₦25.0M)",
          "The Range (₦23.8M)"
        ],
        "correctIndex": 0,
        "explanation": "The Median resists extreme outliers and faithfully reflects the center of skewed financial distributions."
      },
      {
        "q": "When is the **Mode** the ONLY valid measure of central tendency?",
        "options": [
          "When analyzing Nominal categorical data like 'Most Popular Payment Method' (Bank Transfer vs Card vs Cash)",
          "When calculating total annual revenue",
          "When computing profit margin percentage",
          "When forecasting next year's sales"
        ],
        "correctIndex": 0,
        "explanation": "You cannot add or sort pure categories like payment methods, so the most frequent category (Mode) is the right summary."
      },
      {
        "q": "If a salary dataset's Mean is ₦820,000 while its Median is ₦340,000, what does that immediately tell you about the shape of the data?",
        "options": [
          "The data is strongly Right-Skewed (pulled upward by a small number of very high earners)",
          "The data is perfectly symmetrical",
          "Everyone earns close to ₦820,000",
          "The data is Left-Skewed"
        ],
        "correctIndex": 0,
        "explanation": "Whenever Mean > Median significantly, a long tail of high values on the right is pulling the Mean upward."
      }
    ]
  },
  "STA_6": {
    "zeroAssumption": "Two delivery riders both average 35 minutes per trip. Rider A always arrives between 32 and 38 minutes; Rider B arrives in 10 minutes one day and 75 minutes the next! Average alone hides risk — **Standard Deviation** is simply a ruler that measures how wildly numbers bounce around their average.",
    "extraConcept": "Here is how Standard Deviation works step by step so the formula never feels like magic: (1) Find the Mean. (2) Subtract the Mean from every single data point to see how far off it is. (3) Square each gap so negative and positive misses don't cancel out to zero — average those squared gaps (dividing by `n - 1` for a sample) to get **Variance**. (4) Take the square root so you're back in original units (Naira or minutes, not 'squared Naira') — that final number is **Standard Deviation (`s`)**!\n\nWhy divide by `n - 1` (`STDEV.S` in Excel) instead of `n` (`STDEV.P`)? Because a sample slightly underestimates the true spread of a whole population; subtracting 1 (Bessel's correction) fixes that bias cleanly.",
    "workedExample": {
      "title": "Bamidele Chooses the Safer Supplier Using Standard Deviation of Lead Times",
      "scenario": "Bamidele had to pick between two packaging suppliers who BOTH quoted an average delivery lead time of 5.0 days: Supplier Alpha (`s = 0.6 days`) and Supplier Beta (`s = 3.4 days`).",
      "walkthrough": "Even though both averaged 5 days, Supplier Beta's huge standard deviation meant frequent 10-day late deliveries that stalled factory production lines. Bamidele also computed Coefficient of Variation (`CV = s / Mean`) — 12% for Alpha vs 68% for Beta.",
      "result": "Choosing low-volatility Supplier Alpha eliminated factory stockouts and saved ₦4.2M in emergency rush-shipping fees."
    },
    "extraQuizzes": [
      {
        "q": "Why do we take the square root of Variance to get Standard Deviation?",
        "options": [
          "Variance is in squared units (like 'Naira squared' or 'minutes squared'); taking the square root brings it back into the exact original units of your data",
          "Because Variance is always negative",
          "Because Excel cannot display Variance",
          "To make the number larger"
        ],
        "correctIndex": 0,
        "explanation": "Standard Deviation is directly interpretable in the same units as the Mean (e.g., ±₦15,000 or ±4.2 minutes)."
      },
      {
        "q": "In Microsoft Excel, when analyzing a sample of 400 customer orders out of 50,000 annual orders, which function should you use?",
        "options": [
          "`=STDEV.S(range)` (Sample Standard Deviation dividing by `n - 1`)",
          "`=STDEV.P(range)` (Population Standard Deviation dividing by `n`)",
          "`=AVERAGE(range)`",
          "`=COUNT(range)`"
        ],
        "correctIndex": 0,
        "explanation": "In 99% of real analytics work you analyze a sample, so `STDEV.S` (with `n - 1` Bessel's correction) is the right standard."
      },
      {
        "q": "If every single student in a class scored the exact same 75% on a quiz, what is the Standard Deviation of the class scores?",
        "options": [
          "`0` (zero spread — nobody deviated from the mean at all)",
          "`75`",
          "`1`",
          "`-75`"
        ],
        "correctIndex": 0,
        "explanation": "Standard Deviation measures distance from the mean; when all values are identical, every distance is zero."
      }
    ]
  },
  "STA_7": {
    "zeroAssumption": "How do you decide objectively whether a weird number like ₦850,000 is a genuine outlier instead of just eyeballing it and guessing? **Quartiles and the 1.5×IQR Rule** give you a universal mathematical fence accepted in every boardroom and data science team worldwide.",
    "extraConcept": "Line all your data up from smallest to largest and slice it into 4 equal quarters:\n- **Q1 (25th percentile)**: 25% of your data sits below this point.\n- **Q2 (50th percentile)**: The exact Median.\n- **Q3 (75th percentile)**: 75% of your data sits below this point.\n\nThe middle 50% of all your typical observations lives inside the **Interquartile Range (`IQR = Q3 - Q1`)**. Now multiply that IQR by `1.5` to build two safety fences: **Lower Fence = `Q1 - 1.5 × IQR`** and **Upper Fence = `Q3 + 1.5 × IQR`**. Any point landing outside those fences is officially flagged as a statistical outlier for human investigation!",
    "workedExample": {
      "title": "Zainab Catches a Duplicate Zero Invoice Typo Using the 1.5×IQR Fence",
      "scenario": "Zainab audited 30 weekly pharmacy sales totals where Q1 = ₦48k and Q3 = ₦74k (so `IQR = ₦26k`), and one Tuesday showed ₦850k — making monthly revenue look unexpectedly booming.",
      "walkthrough": "Zainab calculated the Upper Fence: `Q3 + 1.5 × IQR = 74 + 1.5(26) = ₦113k`. Since `₦850k > ₦113k`, her Excel IF flag immediately turned Red (`OUTLIER`). Pulling the original paper receipt showed the cashier accidentally typed `850,000` instead of `85,000`!",
      "result": "Never blindly delete outliers — ALWAYS investigate them first! Sometimes an outlier is a typo (fix it); other times it is a genuine whale corporate client (segment and analyze it separately!)."
    },
    "extraQuizzes": [
      {
        "q": "For a dataset with `Q1 = 40` and `Q3 = 60`, what is the IQR and what is the Upper Outlier Fence (`Q3 + 1.5 × IQR`)?",
        "options": [
          "`IQR = 20` and `Upper Fence = 90` (`60 + 1.5 × 20`)",
          "`IQR = 100` and `Upper Fence = 150`",
          "`IQR = 20` and `Upper Fence = 80`",
          "`IQR = 50` and `Upper Fence = 110`"
        ],
        "correctIndex": 0,
        "explanation": "`IQR = 60 - 40 = 20`; `1.5 × 20 = 30`; `Upper Fence = 60 + 30 = 90`. Any number above 90 is flagged."
      },
      {
        "q": "Once your 1.5×IQR formula flags a transaction as an `OUTLIER`, what should a careful analyst NEVER do automatically?",
        "options": [
          "Blindly delete the row without first checking whether it is a data-entry typo OR a real high-value VIP/fraud event",
          "Check the source invoice or receipt",
          "Report both Mean and Median",
          "Build a Boxplot to visualize it"
        ],
        "correctIndex": 0,
        "explanation": "Real outliers often hold the most important business insights (fraud, VIP whales, system outages). Always investigate before deciding whether to fix, cap, or segment."
      },
      {
        "q": "What percentage of all observations in a dataset falls between Q1 and Q3 (the box of a Boxplot)?",
        "options": [
          "The middle 50% of all observations",
          "100% of all observations",
          "Only the top 10%",
          "25% of all observations"
        ],
        "correctIndex": 0,
        "explanation": "Q1 sits at the 25th percentile and Q3 sits at the 75th percentile, capturing the central 50% (IQR)."
      }
    ]
  },
  "STA_8": {
    "zeroAssumption": "If you ever plotted a histogram of salaries or order values and saw a lopsided mountain with a long tail stretching off to one side, you were looking at **Skewness**. Reading distribution shape tells you in 2 seconds which statistical formulas are safe to use!",
    "extraConcept": "Think of a ski slope:\n- **Right-Skewed (Positive Skew, `SKEW > +0.5`)**: Most values pile up on the left, with a long tail stretching right toward big numbers (incomes, customer spend, website wait times). Here `Mean > Median`.\n- **Left-Skewed (Negative Skew, `SKEW < -0.5`)**: Most values pile up on the right, with a tail stretching left (easy exam scores where almost everyone gets 85–95% while a few get 30%). Here `Mean < Median`.\n- **Kurtosis** measures tail 'heaviness' — high kurtosis means rare, shocking extreme spikes happen far more often than a gentle bell curve predicts (critical in finance and fraud risk!).",
    "workedExample": {
      "title": "Chuka Explains Why 82% of App Users Spend Less Than the 'Average Spend'",
      "scenario": "Chuka's marketing VP saw `Mean Customer Spend = ₦42,000` and launched a promo offering free delivery on orders above ₦40,000 — expecting half of all shoppers to qualify. Almost nobody redeemed it!",
      "walkthrough": "Chuka plotted a histogram and computed `SKEW() = +2.85` (heavily Right-Skewed). While a handful of wholesale buyers spent ₦400,000+, the Median everyday shopper only spent ₦14,500!",
      "result": "Lowering the free-delivery threshold to ₦18,000 (just above the Median) lifted everyday checkout conversion by 31% in two weeks."
    },
    "extraQuizzes": [
      {
        "q": "You calculate `=SKEW(B2:B500)` in Excel and get `+2.4`. What does this tell you?",
        "options": [
          "The distribution is strongly Right-Skewed (a long tail of unusually large values pulls the Mean higher than the Median)",
          "The distribution is perfectly symmetrical",
          "All values in the column are negative",
          "There are no outliers anywhere in the data"
        ],
        "correctIndex": 0,
        "explanation": "Skewness above `+1.0` indicates strong right skew — report Median and IQR alongside Mean."
      },
      {
        "q": "In a Left-Skewed (negatively skewed) exam score distribution where most students score 90% and a few score 20%, how do Mean and Median compare?",
        "options": [
          "The Mean is pulled LOWER than the Median (`Mean < Median`)",
          "The Mean is pulled HIGHER than the Median (`Mean > Median`)",
          "Mean and Median are identical",
          "Median becomes negative"
        ],
        "correctIndex": 0,
        "explanation": "The Mean always chases the long tail — so in a left-skewed curve, the tail pulls the Mean downward."
      },
      {
        "q": "In financial risk analytics, why do risk officers watch out for high **Kurtosis** ('fat tails')?",
        "options": [
          "High kurtosis signals that extreme outlier shocks (crashes or fraud spikes) occur much more frequently than a standard bell curve predicts",
          "High kurtosis means every day has identical returns",
          "Kurtosis measures the font size of a histogram",
          "High kurtosis proves the data has zero missing values"
        ],
        "correctIndex": 0,
        "explanation": "Fat-tailed (leptokurtic) distributions warn teams not to underestimate rare but catastrophic tail events."
      }
    ]
  },
  "STA_9": {
    "zeroAssumption": "Every time you check the weather app and see '70% chance of rain' — or notice 'customers who buy a phone are 60% likely to buy a screen guard' — you are already using Probability and Conditional Probability `P(A|B)`!",
    "extraConcept": "Probability simply measures how likely an event is on a scale from `0` (impossible) to `1` (100% certain). The real business goldmine is **Conditional Probability `P(A|B)`** — read aloud as *'the probability of A, GIVEN that B already happened.'*\n\nWatch how `P(Buy | Clicked Ad)` is completely different from `P(Clicked Ad | Bought)`! Confusing the direction of conditioning is one of the most expensive mistakes in marketing, credit scoring, and medical testing (the Base Rate Fallacy). Always write out a simple 2×2 contingency table of actual counts first so the denominator stays crystal clear.",
    "workedExample": {
      "title": "Folake Uses Conditional Probability to Double Email Conversion Without Spamming",
      "scenario": "An online academy noticed that overall email-to-enrollment conversion was only `P(Enroll) = 3%`. Leadership wondered if email marketing was dead.",
      "walkthrough": "Folake calculated conditional probabilities by user behavior: `P(Enroll | Watched Free Demo Video) = 24%`, whereas `P(Enroll | Never Opened Portal) = 0.8%` — a 30× difference!",
      "result": "Instead of blasting discounts to cold leads, the team triggered personalized follow-ups strictly to demo watchers, doubling monthly enrollments while cutting email unsubscribes by half."
    },
    "extraQuizzes": [
      {
        "q": "Out of 200 shoppers who added an item to their cart, 50 completed payment. What is the conditional probability `P(Paid | Added to Cart)`?",
        "options": [
          "`50 / 200 = 0.25` (25%)",
          "`200 / 50 = 4.0` (400%)",
          "`50 / 250 = 0.20` (20%)",
          "`150 / 200 = 0.75` (75%)"
        ],
        "correctIndex": 0,
        "explanation": "The 'Given' group (`Added to Cart = 200`) becomes your denominator, and the overlap (`Paid = 50`) is your numerator."
      },
      {
        "q": "If Events A and B are truly **Independent** (like flipping a fair coin twice), what is `P(A and B)`?",
        "options": [
          "`P(A) × P(B)` (multiply their probabilities)",
          "`P(A) + P(B)`",
          "`P(A) - P(B)`",
          "Always `0`"
        ],
        "correctIndex": 0,
        "explanation": "Independent events multiply cleanly: two Heads in a row is `0.5 × 0.5 = 0.25` (25%)."
      },
      {
        "q": "Why must an analyst be careful NOT to assume `P(Fraud | Flagged)` equals `P(Flagged | Fraud)`?",
        "options": [
          "Because when fraud is rare (low base rate), even a 95%-accurate alert system can produce many false alarms among millions of honest transactions",
          "Because probabilities can be larger than 100%",
          "Because Excel does not support division",
          "They are always mathematically identical"
        ],
        "correctIndex": 0,
        "explanation": "Reversing conditional probability ignores the base rate (Bayes' Theorem) and leads to over-blocking legitimate customers."
      }
    ]
  },
  "STA_10": {
    "zeroAssumption": "You've seen the famous 'Bell Curve' before — tall in the middle, gently sloping down equally on both sides. The **68-95-99.7 Empirical Rule** turns that bell curve into an instant mental calculator for spotting normal vs unusual performance!",
    "extraConcept": "Whenever a measurement follows a Normal Distribution (heights, manufacturing weights, call handle times, standardized test scores), three magic bands hold true automatically:\n- **±1 Standard Deviation** from the Mean holds **68%** of all values (everyday ordinary range).\n- **±2 Standard Deviations** holds **95%** of all values (only 5% lie outside — 2.5% high, 2.5% low).\n- **±3 Standard Deviations** holds **99.7%** of all values (anything beyond ±3 SD happens less than 3 times in 1,000!).\n\nIn Excel, `=NORM.DIST(x, mean, stdev, TRUE)` computes the exact cumulative probability up to any value `x` in one click.",
    "workedExample": {
      "title": "Obinna Sets Smart Call-Center Coaching Thresholds Using the 68-95-99.7 Rule",
      "scenario": "At a customer support hub in Ibadan, call handle times followed a Bell Curve with `Mean = 6.0 minutes` and `SD = 1.5 minutes`. A strict supervisor wanted to reprimand every agent averaging above 7 minutes.",
      "walkthrough": "Obinna showed that `6.0 ± 1.5` (4.5 to 7.5 min) covers 68% of totally normal calls! Truly unusual delays begin past `+2 SD` (`6.0 + 3.0 = 9.0 minutes`, top 2.5% of calls).",
      "result": "Coaching shifted strictly to calls exceeding 9.0 minutes, immediately improving morale while discovering that 9+ minute calls were actually caused by a slow CRM lookup bug, not lazy agents!"
    },
    "extraQuizzes": [
      {
        "q": "Daily coffee sales follow a Normal Distribution with `Mean = 100 cups` and `SD = 15 cups`. According to the 68-95-99.7 rule, on 95% of days sales fall between:",
        "options": [
          "70 cups and 130 cups (`100 ± 2 × 15`)",
          "85 cups and 115 cups (`100 ± 1 × 15`)",
          "55 cups and 145 cups (`100 ± 3 × 15`)",
          "0 cups and 100 cups"
        ],
        "correctIndex": 0,
        "explanation": "95% of a Normal distribution lies within ±2 standard deviations: `100 - 30 = 70` to `100 + 30 = 130`."
      },
      {
        "q": "What does setting the 4th argument of Excel's `=NORM.DIST(x, mean, sd, TRUE)` to `TRUE` return?",
        "options": [
          "The Cumulative Probability — the exact percentage of observations less than or equal to `x`",
          "The exact height of the curve at point `x` only",
          "The sample size `n`",
          "The Z-score squared"
        ],
        "correctIndex": 0,
        "explanation": "`cumulative = TRUE` gives the total area (probability) to the left of `x` under the bell curve."
      },
      {
        "q": "In a perfectly Normal Distribution, how do the Mean, Median, and Mode relate to one another?",
        "options": [
          "All three sit at the exact same center peak (`Mean = Median = Mode`)",
          "Mean is twice the Median",
          "Mode is always zero",
          "Median sits at +2 SD"
        ],
        "correctIndex": 0,
        "explanation": "Perfect symmetry around a single peak means the Mean, Median, and Mode coincide identically."
      }
    ]
  },
  "STA_11": {
    "zeroAssumption": "How do you fairly compare a student who scored 78% on a brutally hard Statistics exam (class average 60%) against a student who scored 85% on an easy exam (class average 82%)? **Z-Scores** convert both onto one universal fairness ruler!",
    "extraConcept": "A Z-Score simply answers ONE clear question: *'How many standard deviations above or below average is this value?'* The formula is effortless: `Z = (Value - Mean) / Standard Deviation` (or `=STANDARDIZE(x, mean, sd)` in Excel).\n\n- `Z = 0` means right on the average.\n- `Z = +1.8` means 1.8 standard deviations ABOVE average (strong top performer!).\n- `Z = -2.3` means 2.3 standard deviations BELOW average (unusually low — worth checking!).\nBecause Z-scores strip away original units (Naira, exam points, minutes), you can compare apples, oranges, and entire branches on the exact same standardized scale!",
    "workedExample": {
      "title": "Adaeze Fairly Ranks Sales Reps Across Big Lagos vs Small Enugu Territories",
      "scenario": "A company ranked reps purely by raw Naira sales, so Lagos reps won 'Rep of the Quarter' every single time simply because Lagos had 5× more foot traffic than Enugu.",
      "walkthrough": "Adaeze standardized each rep's sales against their OWN territory's Mean and SD using Z-Scores. A Lagos rep selling ₦12M (territory mean ₦11M, SD ₦2M) got `Z = +0.50`, while an Enugu rep selling ₦4.8M (territory mean ₦3.0M, SD ₦0.75M) earned `Z = +2.40`!",
      "result": "Z-Score normalization revealed the Enugu rep was performing in the top 1% of their market, transforming company bonus fairness and retention."
    },
    "extraQuizzes": [
      {
        "q": "A branch sells ₦850k when the company Mean is ₦700k and Standard Deviation is ₦50k. What is the branch's Z-Score?",
        "options": [
          "`Z = +3.0` (`(850 - 700) / 50 = 150 / 50 = +3.0`)",
          "`Z = +1.5`",
          "`Z = -3.0`",
          "`Z = +150`"
        ],
        "correctIndex": 0,
        "explanation": "Subtract the Mean (`850 - 700 = +150`) and divide by SD (`150 / 50 = +3.0`) — an extraordinary top-0.2% performance!"
      },
      {
        "q": "What does a negative Z-Score like `Z = -1.5` mean?",
        "options": [
          "The value sits 1.5 standard deviations BELOW the average (it does NOT mean the original number itself is negative!)",
          "The original number must be less than zero",
          "A calculation error occurred",
          "The value is 1.5 times larger than the Mean"
        ],
        "correctIndex": 0,
        "explanation": "Negative Z-scores simply indicate 'below average'; e.g., scoring 65% on an exam with an 80% mean gives a negative Z-score even though 65 is positive."
      },
      {
        "q": "In fraud detection or quality control, why is `|Z| > 3` (Z above +3 or below -3) frequently used as an automated alert trigger?",
        "options": [
          "In a roughly normal process, fewer than 0.3% of normal events fall beyond ±3 standard deviations, flagging genuine anomalies immediately",
          "Because Z-scores cannot exceed 3",
          "Because 3 is the Median of every dataset",
          "Because Z = 3 equals 50%"
        ],
        "correctIndex": 0,
        "explanation": "Values beyond ±3 SD are statistically rare (less than 3 in 1,000), making them prime candidates for instant audit."
      }
    ]
  },
  "STA_12": {
    "zeroAssumption": "Not every business question fits a smooth bell curve! Sometimes you are counting **Yes/No outcomes** (how many of 20 cold calls convert?) or **rare arrivals per hour** (how many support tickets arrive between 2 PM and 3 PM?). Binomial and Poisson handle those exact two worlds!",
    "extraConcept": "Keep the choice between these two distributions super simple:\n- **Binomial Distribution (`=BINOM.DIST(k, n, p, FALSE/TRUE)`)**: Use when you have a FIXED number of independent Yes/No trials `n` (e.g., 50 emails sent, each has a 10% chance of clicking) and want the probability of getting `k` successes.\n- **Poisson Distribution (`=POISSON.DIST(k, lambda, FALSE/TRUE)`)**: Use when counting how many independent events arrive in a fixed window of time or space with NO fixed upper cap `n` (e.g., an average of `λ = 6` bank customers walking into a branch per 15 minutes — what is the chance 12 walk in and overwhelm 2 tellers?).",
    "workedExample": {
      "title": "Suleiman Prevents Call-Center Queue Meltdowns Using Poisson Arrival Math",
      "scenario": "Suleiman managed a fintech helpdesk averaging `λ = 8` urgent calls per hour. Management staffed only enough agents to handle 9 calls per hour, assuming 'average is 8, so 9 is plenty!'",
      "walkthrough": "Suleiman ran `=1 - POISSON.DIST(9, 8, TRUE)` in Excel and discovered there was a **28.3% chance EVERY SINGLE HOUR** that 10 or more calls would hit simultaneously — guaranteeing long queues nearly 3 hours out of every 8-hour shift!",
      "result": "Staffing for capacity of 12 calls/hour dropped overload probability to just 6%, slashing dropped calls by 61%."
    },
    "extraQuizzes": [
      {
        "q": "You send 100 marketing SMS messages where each has an independent 8% chance of generating a click. Which distribution models the exact probability of getting at least 12 clicks?",
        "options": [
          "Binomial Distribution (fixed `n = 100` independent Yes/No trials with constant success probability `p = 0.08`)",
          "Poisson Distribution",
          "Linear Regression",
          "IQR Outlier Fence"
        ],
        "correctIndex": 0,
        "explanation": "Fixed trial count `n` + binary outcome (Click / No Click) + constant probability `p` = classic Binomial."
      },
      {
        "q": "An e-commerce server receives an average of `λ = 4` payment errors per hour. Which distribution predicts the probability of experiencing 8 or more errors in the next hour?",
        "options": [
          "Poisson Distribution (counting independent events arriving over a fixed time interval given an average rate `λ`)",
          "Binomial Distribution with `n = 4`",
          "Nominal Mode",
          "Scatterplot Correlation"
        ],
        "correctIndex": 0,
        "explanation": "Poisson models counts of events arriving per unit of time (hour, day) or space when you know the average arrival rate `λ`."
      },
      {
        "q": "What is the expected (average) number of successes in a Binomial experiment with `n = 200` leads and conversion rate `p = 0.15`?",
        "options": [
          "`n × p = 200 × 0.15 = 30` expected conversions",
          "`200 + 0.15 = 200.15`",
          "`200 / 0.15 = 1,333`",
          "`15`"
        ],
        "correctIndex": 0,
        "explanation": "The expected value of a Binomial distribution is simply `n × p`."
      }
    ]
  },
  "STA_13": {
    "zeroAssumption": "Ever wondered how statisticians build bell-curve Confidence Intervals and A/B tests on messy, lopsided real-world sales data? The **Central Limit Theorem (CLT)** is the single coolest discovery in statistics — and it explains why sample averages behave like a clean Bell Curve even when raw data doesn't!",
    "extraConcept": "Here is the intuition without scary math: individual customer orders might be wildly skewed (lots of ₦5,000 orders and a few ₦250,000 orders). Now imagine taking a random sample of `n = 40` orders and computing their average (`x̄₁`), then taking another random sample of 40 orders (`x̄₂`), and repeating 1,000 times.\n\nWhen you plot those 1,000 *sample averages*, they magically form a smooth Normal Bell Curve centered right on the true population mean — and its spread shrinks down to **Standard Error `SE = s / √n`**! That square-root rule (`√n`) is huge: to cut your estimation error in HALF, you must collect **4× more data**, not 2×!",
    "workedExample": {
      "title": "Ifeoma Explains Why Sampling 400 Customers Cut Error in Half Compared to 100",
      "scenario": "Ifeoma's market research agency ran a pilot survey of `n = 100` shoppers and found average monthly grocery spend was ₦64,000 with `SD = ₦20,000` (`SE = 20,000 / √100 = ₦2,000`). The client asked for half the margin of error and suggested interviewing 200 people.",
      "walkthrough": "Ifeoma showed the `SE = s / √n` law: doubling `n` to 200 only reduced SE to `₦1,414`. To truly cut SE in half (to `₦1,000`), they needed `4 × 100 = 400` shoppers (`20,000 / √400 = ₦1,000`).",
      "result": "The client approved the properly sized 400-person survey budget upfront instead of paying twice for an underpowered study."
    },
    "extraQuizzes": [
      {
        "q": "What does the Central Limit Theorem (CLT) guarantee as your random sample size `n` grows sufficiently large (commonly `n ≥ 30`)?",
        "options": [
          "The distribution of SAMPLE MEANS (`x̄`) becomes approximately Normal (bell-shaped) even if the raw underlying data was skewed",
          "Every individual raw data point turns into a bell curve",
          "All outliers disappear from the raw table",
          "The sample size becomes equal to the population"
        ],
        "correctIndex": 0,
        "explanation": "CLT applies specifically to the sampling distribution of the *sample mean* (or proportion), unlocking Z/t confidence intervals and hypothesis tests."
      },
      {
        "q": "What is the formula for Standard Error of the Mean (`SE`), and what happens to `SE` when you quadruple your sample size (`n` goes from 25 to 100)?",
        "options": [
          "`SE = s / √n` — quadrupling `n` cuts Standard Error cleanly in HALF (because `√4 = 2`)",
          "`SE = s × n` — quadrupling `n` makes error 4× larger",
          "`SE = s / n` — quadrupling `n` cuts error by 4×",
          "`SE` never changes when `n` changes"
        ],
        "correctIndex": 0,
        "explanation": "Because `n` sits inside a square root, precision improves proportionally to `√n` — 4× more data halves your uncertainty."
      },
      {
        "q": "Does Standard Deviation (`s`) measure the same thing as Standard Error (`SE`)?",
        "options": [
          "No — `s` measures how spread out individual people/orders are; `SE` measures how uncertain our *estimated average* is",
          "Yes, they are always identical numbers",
          "`SE` is always larger than `s`",
          "`s` is only used in Python"
        ],
        "correctIndex": 0,
        "explanation": "Individual customer spend stays spread out (`s`) even with 10,000 customers, while our uncertainty about the true average (`SE`) shrinks toward zero!"
      }
    ]
  },
  "STA_14": {
    "zeroAssumption": "When you tell a boss 'Our average order value is ₦65,430', that single number sounds falsely exact — like you surveyed every human on Earth. A **95% Confidence Interval** adds honest error bars: 'Between ₦56,700 and ₦74,200' — which immediately makes you sound like a senior analyst!",
    "extraConcept": "Building a 95% Confidence Interval takes just 3 tiny steps:\n1. Compute your **Point Estimate** (Sample Mean `x̄`).\n2. Compute your **Standard Error** (`SE = s / √n`).\n3. Multiply `SE` by the critical multiplier (`~1.96` for large samples, or `T.INV.2T(0.05, n-1)` for smaller samples) to get your **Margin of Error (`MoE`)**. Your 95% CI is simply `[x̄ - MoE , x̄ + MoE]`!\n\nWatch the classic interview trap on interpretation: '95% confident' means that if we repeated our random sampling procedure 100 times, ~95 of those constructed intervals would capture the true fixed population mean. Wider intervals mean higher uncertainty (smaller `n` or noisier data); narrower intervals mean sharper precision!",
    "workedExample": {
      "title": "Oluwafemi Stops a Premature Price Hike Using 95% Confidence Intervals",
      "scenario": "A SaaS startup tested a new pricing page on 60 visitors and saw average revenue per user jump from ₦12,000 to ₦13,400. Sales wanted to roll out the hike immediately.",
      "walkthrough": "Oluwafemi calculated the 95% CI on the 60-user test: `₦13,400 ± ₦2,800` -> `[₦10,600 to ₦16,200]`. Because the old baseline `₦12,000` sat comfortably right inside the interval, the apparent +₦1,400 lift was totally indistinguishable from luck!",
      "result": "Running the test to 400 users narrowed the margin of error to ±₦950 and revealed the true effect was actually slightly negative — saving the company from a painful churn wave."
    },
    "extraQuizzes": [
      {
        "q": "A sample of `n = 100` orders has `Mean = ₦50,000` and `SD = ₦10,000`. What is the approximate 95% Confidence Interval (`x̄ ± 1.96 × s/√n`)?",
        "options": [
          "`₦50,000 ± ₦1,960` -> `[₦48,040 to ₦51,960]`",
          "`₦50,000 ± ₦10,000` -> `[₦40,000 to ₦60,000]`",
          "`₦50,000 ± ₦19,600`",
          "`₦50,000 ± ₦100`"
        ],
        "correctIndex": 0,
        "explanation": "`SE = 10,000 / √100 = 1,000`; `MoE = 1.96 × 1,000 = 1,960`; interval is `[₦48,040, ₦51,960]`."
      },
      {
        "q": "If you increase your confidence level from **95%** to **99%** on the exact same dataset, what happens to the width of your Confidence Interval?",
        "options": [
          "It gets WIDER (because to be 99% sure you catch the true mean, you must cast a wider net using `Z = 2.58` instead of `1.96`)",
          "It gets narrower",
          "It stays the exact same width",
          "The sample mean changes"
        ],
        "correctIndex": 0,
        "explanation": "Higher confidence always trades precision for wider safety margins — unless you also increase sample size `n`."
      },
      {
        "q": "When your sample size is small (like `n = 14`), why do statisticians use Excel's `CONFIDENCE.T` (Student's t-distribution) instead of `CONFIDENCE.NORM`?",
        "options": [
          "The t-distribution has slightly heavier tails to account for extra uncertainty when estimating `s` from a small sample",
          "Because `CONFIDENCE.NORM` only works on negative numbers",
          "Because `t` makes the interval artificially narrow",
          "Excel deleted `CONFIDENCE.NORM`"
        ],
        "correctIndex": 0,
        "explanation": "Using Student's `t` prevents overconfident, overly narrow intervals when `n` is small (and naturally converges to Normal as `n` grows)."
      }
    ]
  },
  "STA_15": {
    "zeroAssumption": "The #1 mistake beginners make in surveys and A/B tests is asking 'Did we collect enough data?' *after* the campaign ends! **Sample Size Planning** takes 30 seconds *before* you launch and tells you the exact minimum number of responses you need.",
    "extraConcept": "Look at the classic proportion sample-size formula: `n = (Z² × p × (1 - p)) / E²`:\n- `Z`: `1.96` for 95% confidence.\n- `p`: Estimated baseline rate (if you have no clue, use `p = 0.50` — the safest, most conservative worst-case!).\n- `E`: Desired Margin of Error (for example `0.05` for ±5%, or `0.03` for ±3%).\n\nPlug in `Z = 1.96, p = 0.5, E = 0.05`: you get **`n = 385` people** — whether Nigeria has 200 million citizens or a university has 20,000 students! That's why national polls only need ~1,000 random respondents (`±3%`) as long as the sample is truly unbiased.",
    "workedExample": {
      "title": "Amina Saves ₦1.8M in Field Survey Costs With One Sample-Size Formula",
      "scenario": "An NGO in Kaduna planned to pay enumerators to interview 5,000 farmers across a state of 80,000 households to measure fertilizer adoption within `±4%` accuracy.",
      "walkthrough": "Amina ran `n = (1.96² × 0.5 × 0.5) / 0.04² = 601` households (and added a 15% buffer for non-responses -> 700 stratified random households across all LGAs).",
      "result": "Interviewing 700 carefully randomized households hit the exact ±4% precision target at a fraction of the cost and finished 3 weeks ahead of schedule."
    },
    "extraQuizzes": [
      {
        "q": "You want to estimate customer approval rate with 95% confidence (`Z = 1.96`) and `±5%` Margin of Error (`E = 0.05`), and you have NO prior estimate of `p`. What value of `p` should you plug in, and roughly how many responses do you need?",
        "options": [
          "Use conservative `p = 0.50` -> `n ≈ 385` responses",
          "Use `p = 0.01` -> `n ≈ 15` responses",
          "Use `p = 1.00` -> `n = 0` responses",
          "You must survey at least 50% of the entire country"
        ],
        "correctIndex": 0,
        "explanation": "`p = 0.50` maximizes `p(1-p) = 0.25`, giving a safe upper-bound sample size of 385 for ±5% margin of error."
      },
      {
        "q": "If a stakeholder asks you to tighten your Margin of Error from `±4%` down to `±2%` (twice as precise), how does the required sample size change?",
        "options": [
          "It increases by **4×** (because `E` is squared in the denominator!)",
          "It doubles (2×)",
          "It stays unchanged",
          "It gets cut in half"
        ],
        "correctIndex": 0,
        "explanation": "Halving `E` makes `E²` four times smaller, which multiplies required `n` by 4 — a critical budget trade-off to communicate early."
      },
      {
        "q": "In A/B testing, what does **MDE (Minimum Detectable Effect)** mean?",
        "options": [
          "The smallest real business improvement (e.g. +1.5% conversion lift) that is financially worth detecting — smaller MDEs require larger sample sizes",
          "The Maximum Data Error in Excel",
          "The Median Daily Earnings",
          "The number of days in a month"
        ],
        "correctIndex": 0,
        "explanation": "Defining MDE upfront prevents wasting months chasing microscopic 0.1% lifts that don't move company revenue."
      }
    ]
  },
  "STA_16": {
    "zeroAssumption": "You can run the cleanest statistical calculation in the world — and still lose the room if you say 'The two-tailed asymptotic heteroscedastic interval excludes zero at alpha 0.05.' Great analysts translate rigorous math into crisp, human executive English!",
    "extraConcept": "Use this 3-part Executive Interval Script in every presentation:\n1. **Headline Decision First**: 'The new checkout flow increased paid conversions by an estimated +2.0 percentage points.'\n2. **Honest Range (Uncertainty)**: 'With 95% confidence, the true lift sits between +0.4% and +3.6% — meaning even in our conservative case, it still adds ~₦1.8M/month.'\n3. **Clear Next Action**: 'Recommend rolling out to 100% of Lagos and Abuja traffic starting Monday.'\n\nNotice how you kept 100% of the statistical rigor while speaking directly to revenue, risk, and action!",
    "workedExample": {
      "title": "Tunde Wins Board Approval by Translating a 95% CI Into Worst-Case Naira ROI",
      "scenario": "Tunde's first draft slide showed `p = 0.024, CI = [0.004, 0.036]`. The CFO frowned and asked, 'So is this actually going to cover our ₦800k/month tool cost or not?'",
      "walkthrough": "Tunde translated the Confidence Interval bounds directly into monthly Naira: Best Estimate = `+₦3.6M/mo`, Conservative Lower Bound (worst-case 95% CI) = `+₦1.4M/mo` — still ₦600k ABOVE the ₦800k tool cost!",
      "result": "The CFO approved the rollout on the spot because even the conservative statistical lower bound cleared the financial hurdle."
    },
    "extraQuizzes": [
      {
        "q": "Which sentence communicates a 95% Confidence Interval of `[+0.8%, +4.2%]` conversion lift most effectively to a non-technical CEO?",
        "options": [
          "'We estimate a +2.5% conversion lift (likely between +0.8% and +4.2%), which puts even our conservative monthly revenue gain well above project cost.'",
          "'The null hypothesis fails retention with a Wald standard error of 0.00867.'",
          "'Conversion will definitely be exactly +2.500% forever.'",
          "'Ignore the range, just trust me it worked.'"
        ],
        "correctIndex": 0,
        "explanation": "Leading with the business estimate plus the conservative lower bound builds deep executive trust."
      },
      {
        "q": "Why should you check whether the **Lower Bound** of a positive 95% CI is still large enough to matter financially ('Practical Significance')?",
        "options": [
          "A tiny +0.1% lift can be statistically significant with huge traffic yet still fail to pay back the engineering cost to maintain it",
          "Because Lower Bounds are always negative",
          "Because CFOs only like small numbers",
          "Statistical significance automatically guarantees profit"
        ],
        "correctIndex": 0,
        "explanation": "Always separate *statistical significance* (is the effect real?) from *practical/business significance* (is the effect big enough to pay off?)."
      },
      {
        "q": "On an executive chart comparing 4 marketing channels' conversion rates, how can you visually show statistical uncertainty cleanly?",
        "options": [
          "Add clean 95% Confidence Interval error bars (or a 'Conservative – Optimistic' range annotation) alongside each bar",
          "Make the bars blurry",
          "Hide the axis numbers",
          "Turn the bar chart into a 3D pie chart"
        ],
        "correctIndex": 0,
        "explanation": "Error bars instantly reveal when two bars are actually a statistical tie rather than a clear winner."
      }
    ]
  },
  "STA_17": {
    "zeroAssumption": "Think of a **Hypothesis Test** just like a courtroom trial! The defendant (your new feature or campaign) starts out presumed innocent of having any effect (**Null Hypothesis `H₀`**). You only declare it a true winner (**Alternative Hypothesis `H₁`**) if the evidence is so strong that random luck is almost impossible!",
    "extraConcept": "Now let's demystify the most misunderstood number in all of analytics — the **p-Value**:\n\nA p-value is simply the probability of seeing a difference at least this big **IF `H₀` were actually true (meaning your new feature did nothing and it was pure random luck)**. Think of flipping a coin 10 times and getting 10 Heads in a row: *if* the coin were fair (`H₀`), the chance of that happening by luck is `p = 0.001` (0.1%) — so small that you reject 'fair coin'!\n\n- **Low p-value (`p < 0.05`)**: Rare under pure luck -> **Reject `H₀`** (statistically significant evidence of a real effect!).\n- **High p-value (`p ≥ 0.05`)**: Could easily happen by chance -> **Fail to reject `H₀`** (not enough proof yet — never say 'we proved `H₀` true'!).",
    "workedExample": {
      "title": "Blessing Explains p = 0.0245 Clearly to Her Product Manager",
      "scenario": "In a checkout A/B test, Control converted `48/1,200 (4.0%)` and the new green Variant converted `72/1,200 (6.0%)`. The calculator returned `p = 0.0245`.",
      "walkthrough": "Blessing explained it in one human sentence: 'If the green button actually had ZERO real effect, there would only be a 2.45% chance of seeing a jump this large by sheer random luck. Because 2.45% is below our 5% decision cutoff (`α = 0.05`), we have strong evidence the new button genuinely lifts conversion.'",
      "result": "Her PM understood immediately, stopped guessing from gut instinct, and adopted `α = 0.05` across every future product release."
    },
    "extraQuizzes": [
      {
        "q": "In a website A/B test comparing a new checkout button against the current button, what is the **Null Hypothesis (`H₀`)**?",
        "options": [
          "There is NO real difference in conversion rate between the new button and the old button (`p₂ - p₁ = 0`)",
          "The new button will double revenue",
          "The old button is broken",
          "The sample size equals 50"
        ],
        "correctIndex": 0,
        "explanation": "`H₀` always represents the skeptical baseline of 'no effect / no real difference'."
      },
      {
        "q": "Your test returns `p = 0.34` (at significance threshold `α = 0.05`). What is the ONLY statistically accurate conclusion?",
        "options": [
          "Fail to reject `H₀` — a 34% chance of seeing this result by pure luck is way too high to declare a proven winner",
          "Reject `H₀` and celebrate a proven winner",
          "We have proven with 100% certainty that the new feature hurts sales",
          "Change `α` to `0.50` until it passes"
        ],
        "correctIndex": 0,
        "explanation": "When `p ≥ 0.05`, the data is consistent with ordinary random variation; you do not have enough evidence to declare a win."
      },
      {
        "q": "Which common statement about `p = 0.03` is actually a **MYTH** (incorrect)?",
        "options": [
          "'There is a 97% probability that our new feature is 3× better'",
          "'If there were truly zero real effect, we would see a gap this extreme only 3% of the time by chance'",
          "'Because 0.03 < 0.05, the result is statistically significant at the 5% level'",
          "'We should still check the Confidence Interval and business ROI before rolling out'"
        ],
        "correctIndex": 0,
        "explanation": "A p-value tells you how surprising the data is *assuming `H₀` is true* — never how large the effect is or the direct probability of `H₁`."
      }
    ]
  },
  "STA_18": {
    "zeroAssumption": "Like any smoke alarm, a statistical test can make two opposite mistakes: ringing loudly when there's NO fire (**Type I Error — False Positive**) or staying dead silent when the kitchen IS on fire (**Type II Error — False Negative**). Understanding this trade-off protects real businesses!",
    "extraConcept": "Anchor these two errors permanently in your head:\n- **Type I Error (`α`, usually 5%) — False Positive**: Declaring a useless feature a 'winner' when it was actually just luck! Cost: wasting engineering time or rolling out a dud.\n- **Type II Error (`β`, usually 20%) — False Negative**: Missing a genuinely great winning feature because your test had too few users! Cost: leaving real money on the table.\n- **Statistical Power (`1 - β`, usually 80%)**: Your test's probability of successfully catching a real winner when one actually exists. More traffic/sample size boosts Power without inflating False Positives!",
    "workedExample": {
      "title": "Kola Tunes Alpha Strictly for a High-Risk Medical Pricing Change",
      "scenario": "Kola ran two experiments in the same week: (1) Changing an email button color (low risk), and (2) Overhauling a bank's fraud-blocking rule (high risk — a false win could block thousands of honest customers).",
      "walkthrough": "For the low-risk email button, Kola kept standard `α = 0.05` and `Power = 80%`. For the high-risk fraud rule, he tightened `α = 0.01` (only 1% False Positive risk!) and increased sample size so Power stayed at 90%.",
      "result": "Matching `α` and Power to real-world business risk showed true senior judgment instead of blindly copying `0.05` everywhere."
    },
    "extraQuizzes": [
      {
        "q": "A marketing team runs an A/B test, declares a new ad 'statistically significant', spends ₦20M scaling it — and later discovers the lift was pure random luck. Which error happened?",
        "options": [
          "Type I Error (False Positive — rejecting a true Null Hypothesis `H₀`)",
          "Type II Error (False Negative)",
          "High Statistical Power",
          "Zero Variance Error"
        ],
        "correctIndex": 0,
        "explanation": "Calling a fake effect 'real' is a Type I Error (False Alarm), controlled by your significance threshold `α`."
      },
      {
        "q": "Your product team actually invented a great feature that truly raises revenue by +8%, but they only tested it on 50 users so `p = 0.22` and they threw the feature away! Which error happened?",
        "options": [
          "Type II Error (False Negative — an underpowered test missed a genuinely real winner!)",
          "Type I Error (False Positive)",
          "Selection Bias",
          "Multicollinearity"
        ],
        "correctIndex": 0,
        "explanation": "Underpowered tests (`low n`) routinely kill great ideas because they lack the sensitivity to detect real lifts."
      },
      {
        "q": "What is the most reliable way to increase **Statistical Power (`1 - β`)** WITHOUT raising your False Positive rate (`α`)?",
        "options": [
          "Collect a larger sample size (`n`)",
          "Raise `α` from `0.05` to `0.40`",
          "Peek at results every hour and stop the first time `p < 0.05`",
          "Delete half the control group"
        ],
        "correctIndex": 0,
        "explanation": "Larger sample size shrinks Standard Error, letting your test detect real effects cleanly while keeping `α` strict."
      }
    ]
  },
  "STA_19": {
    "zeroAssumption": "Students often freeze when they hear 't-Test, ANOVA, Chi-Square — which one do I pick?!' Relax! You only need ONE two-question decision tree: (1) Is your outcome a **Number** or a **Category**? (2) Are you comparing **2 groups** or **3+ groups**?",
    "extraConcept": "Memorize this 4-line cheat sheet and you'll ace every analytics interview:\n- **Numeric outcome (Revenue, Spend, Time) across 2 groups** (e.g., Lagos vs Abuja) -> **Two-Sample t-Test** (`=T.TEST()` in Excel).\n- **Numeric outcome across 3+ groups** (e.g., Lagos vs Abuja vs Kano vs Enugu) -> **One-Way ANOVA** (running 6 separate t-tests inflates your False Positive rate!).\n- **Same people measured Twice** (Before training vs After training) -> **Paired t-Test**.\n- **Categorical outcome (Converted Yes/No, Churned Yes/No) across 2+ groups** -> **Chi-Square Test (`=CHISQ.TEST()`)** or Two-Proportion Z-Test!",
    "workedExample": {
      "title": "Nkem Picks ANOVA Over Six Separate t-Tests Across 4 Regional Stores",
      "scenario": "A retail chain wanted to test whether average basket size differed across 4 stores (Ikeja, Lekki, Wuse, GRA). A colleague started running 6 pairwise t-tests (Ikeja vs Lekki, Ikeja vs Wuse, etc.).",
      "walkthrough": "Nkem warned that running 6 separate `α = 0.05` tests inflates the chance of at least one false alarm to `1 - 0.95^6 = 26.5%`! Instead, she ran ONE **One-Way ANOVA** first (`p = 0.008`, confirming a real difference exists), followed by a clean post-hoc comparison.",
      "result": "Her disciplined approach caught genuine performance differences in Lekki without chasing false alarms."
    },
    "extraQuizzes": [
      {
        "q": "You want to test whether `Subscription Plan` (`Basic`, `Pro`, `Enterprise`) is linked to `Churned` (`Yes` / `No`) — two categorical variables. Which test should you run?",
        "options": [
          "Chi-Square Test of Independence (`CHISQ.TEST`)",
          "Paired t-Test",
          "Simple Linear Regression",
          "Standard Deviation"
        ],
        "correctIndex": 0,
        "explanation": "Chi-Square tests whether observed counts across categories differ significantly from what pure independence predicts."
      },
      {
        "q": "You measure the exact same 35 employees' typing speed BEFORE an Excel course and AFTER the Excel course. Which test fits best?",
        "options": [
          "Paired (Dependent) t-Test — because each person's Before and After scores are naturally matched",
          "Independent Chi-Square Test",
          "One-Way ANOVA across 5 cities",
          "Poisson Distribution"
        ],
        "correctIndex": 0,
        "explanation": "Paired t-tests subtract each individual's baseline from their own follow-up, removing person-to-person noise cleanly."
      },
      {
        "q": "Why should you use **One-Way ANOVA** instead of running 10 separate t-tests when comparing average spend across 5 marketing channels?",
        "options": [
          "Running 10 separate tests at `α = 0.05` inflates your overall chance of a False Positive to ~40%; ANOVA tests all 5 groups at once at a controlled 5% risk",
          "t-Tests cannot handle numbers above 100",
          "ANOVA requires zero data",
          "ANOVA only works on categorical Yes/No outcomes"
        ],
        "correctIndex": 0,
        "explanation": "Multiple testing inflation is one of the fastest ways analysts accidentally publish fake findings; ANOVA controls family-wise error."
      }
    ]
  },
  "STA_20": {
    "zeroAssumption": "Every major tech company — Udemy, Netflix, Jumia, Paystack — makes product decisions by running live **A/B Tests**. Here you learn the exact discipline that prevents 'peeking', traffic mismatches, and fake wins!",
    "extraConcept": "Running an honest real-world A/B test takes 5 strict guardrails:\n1. **Random 50/50 Split** (same time period! Never compare 'Old Page in January' vs 'New Page in February' — seasons and paydays ruin it!).\n2. **Pre-calculate Sample Size** before launch and wait until you reach it.\n3. **No Peeking**: Checking p-value every morning and stopping the instant it dips to `0.048` inflates your False Positive rate from 5% to over 25%!\n4. **Sample Ratio Mismatch (SRM) Check**: If you configured a 50/50 split and got 1,400 users in A vs 980 in B, stop — your tracking code has a bug!\n5. **Run for Full Weekly Cycles** (at least 7 or 14 full days so Monday vs Saturday shopper behavior is balanced).",
    "workedExample": {
      "title": "Segun Catches a Peeking Mirage and a Tracking Bug in a Live App Experiment",
      "scenario": "On Day 2 of an A/B test, Variant B led by +35% (`p = 0.03`). The growth marketer wanted to stop early and declare victory.",
      "walkthrough": "Segun insisted on waiting the planned 14 full days (`n = 1,200` per group) and checked for Sample Ratio Mismatch. Sure enough, Day 2's spike was just weekend mobile buyers; by Day 14, true lift settled cleanly at `+50% relative` (`4.0% -> 6.0%`, `Z = 2.25`, `p = 0.0245`) with an even 1,200 vs 1,200 split!",
      "result": "Waiting for full sample maturity gave leadership a rock-solid estimate they could safely forecast revenue against."
    },
    "extraQuizzes": [
      {
        "q": "Why is comparing 'Old Website in March' vs 'New Website in April' (Before/After) much weaker than a true simultaneous 50/50 A/B Test?",
        "options": [
          "External changes between March and April (holidays, salaries, competitor promos, weather) contaminate the comparison — simultaneous randomization holds outside factors equal",
          "Excel cannot store April dates",
          "March has 31 days while April has 30 days",
          "Before/After tests always have p = 0"
        ],
        "correctIndex": 0,
        "explanation": "Simultaneous randomized splitting isolates your single design change from calendar and market shocks."
      },
      {
        "q": "What is the **'Peeking Problem'** in A/B testing?",
        "options": [
          "Repeatedly checking the p-value daily and stopping the test the first moment `p < 0.05`, which dramatically inflates your False Positive rate",
          "Looking at the website on a mobile phone",
          "Calculating the sample mean",
          "Using two colors on a button"
        ],
        "correctIndex": 0,
        "explanation": "Random walks temporarily cross `p < 0.05` by sheer luck all the time; pre-commit to your sample size and evaluate at completion."
      },
      {
        "q": "You configured a 50/50 A/B split, but after one week Group A has 5,100 visitors and Group B has only 3,900 visitors. What does this **Sample Ratio Mismatch (SRM)** signal?",
        "options": [
          "A technical randomization or tracking bug (e.g., Variant B is crashing on certain phones) — do NOT trust the conversion numbers until fixed!",
          "Variant B is automatically the winner",
          "Normal 50/50 behavior",
          "You should switch from `α = 0.05` to `0.10`"
        ],
        "correctIndex": 0,
        "explanation": "A severe 5,100 vs 3,900 imbalance almost never happens by chance (`p < 0.0001`); always diagnose the engineering bug first."
      }
    ]
  },
  "STA_21": {
    "zeroAssumption": "You've probably heard the phrase 'Correlation does not equal Causation' — here is why it matters in real money! Ice cream sales and drowning accidents rise together every hot month (`r = +0.88`), yet banning ice cream wouldn't save a single swimmer because **Heat** is the hidden third factor driving both!",
    "extraConcept": "**Pearson Correlation (`r`)** measures the strength and direction of a *straight-line* relationship between two numbers on a clean `-1.0` to `+1.0` scale:\n- `r = +0.85`: Strong positive line (as X goes up, Y reliably goes up).\n- `r = 0.00`: No straight-line relationship (watch out — always plot a Scatterplot! A U-shaped curve can have `r = 0` even when X and Y are tightly linked!).\n- `r = -0.82`: Strong negative line (as Discount % goes up, Gross Margin % reliably goes down).\n\nAlways look for **Confounding Variables** (the hidden third driver) before claiming X *causes* Y. Only controlled experiments (like A/B tests) prove true causation.",
    "workedExample": {
      "title": "Lola Exposes a Hidden Confounder Before Management Slashes Customer Support",
      "scenario": "A SaaS company noticed a strong positive correlation (`r = +0.76`) between 'Number of Support Tickets Filed' and 'Customer Cancellation'. One director joked, 'Talking to our support team is making people quit!'",
      "walkthrough": "Lola dug deeper and identified the hidden Confounder: **Product Bugs**. Customers hitting broken features both filed support tickets AND canceled! Among bug-affected users, those who *did* talk to support actually stayed at 2× the rate of those who didn't.",
      "result": "Instead of cutting support staff, leadership fixed the top 3 onboarding bugs and expanded proactive support — dropping churn by 19%."
    },
    "extraQuizzes": [
      {
        "q": "Two variables have a Pearson correlation of `r = -0.91`. Which description is accurate?",
        "options": [
          "A very strong NEGATIVE linear relationship — as one variable increases, the other reliably decreases",
          "A weak relationship because the number is negative",
          "Zero relationship",
          "Proof that the first variable causes the second"
        ],
        "correctIndex": 0,
        "explanation": "Strength is judged by closeness to `±1.0` (`|-0.91| = 0.91` is very strong!); the minus sign only indicates opposite direction."
      },
      {
        "q": "Why should you ALWAYS plot a Scatterplot alongside Excel's `=CORREL(X, Y)` formula?",
        "options": [
          "Because a single outlier can create a fake high `r`, and a clean curved U-shape can produce `r ≈ 0` even when a strong pattern exists!",
          "Because `=CORREL()` only works if a chart is on the sheet",
          "Scatterplots automatically prove causation",
          "To turn negative numbers positive"
        ],
        "correctIndex": 0,
        "explanation": "Anscombe's Quartet famously proved that wildly different visual patterns can share the exact same correlation `r` — always visualize your data!"
      },
      {
        "q": "What is a **Confounding Variable**?",
        "options": [
          "A hidden third factor (like hot weather or product bugs) that drives BOTH X and Y simultaneously, making them look causally linked when they aren't",
          "Any column formatted as currency",
          "The Y-intercept of a regression line",
          "A missing cell in Excel"
        ],
        "correctIndex": 0,
        "explanation": "Hunting for confounders separates sharp analytical thinkers from people fooled by spurious correlations."
      }
    ]
  },
  "STA_22": {
    "zeroAssumption": "Forget complicated algebra! **Simple Linear Regression (`Ŷ = β₀ + β₁ × X`)** is simply drawing the single best straight trendline through your scatterplot dots so you can answer practical 'What-If' money questions like: *'If we spend ₦500k on ads next month, how much revenue should we expect?'*",
    "extraConcept": "Break the famous equation `Ŷ = β₀ + β₁ × X` into plain everyday business language:\n- **Intercept (`β₀`, `=INTERCEPT(Y, X)`)**: Your baseline revenue even if you spent `₦0` on ads (word-of-mouth + repeat buyers).\n- **Slope (`β₁`, `=SLOPE(Y, X)`)**: The exact payoff per extra unit of X — e.g., `β₁ = 4.53` means every extra `₦1,000` in ad spend predicts `+₦4,530` in extra revenue!\n- **R-Squared (`R²`, `=RSQ(Y, X)`)**: What percentage of revenue movement is explained by ad spend (e.g., `R² = 0.88` -> 88% explained; the other 12% comes from other factors like seasonality).\n\nWarning: Never extrapolate wildly far outside your observed data range — if you only ever spent ₦100k–₦600k on ads, don't assume the exact same straight slope holds at ₦50 MILLION!",
    "workedExample": {
      "title": "Damilare Forecasts Q1 Revenue for ₦500k Ad Budget Using Linear Regression",
      "scenario": "Damilare's marketing team had 12 months of Ad Spend (`₦120k` to `₦480k`) and Monthly Revenue (`₦600k` to `₦2,250k`) and needed a defensible forecast for a proposed `₦500k` budget.",
      "walkthrough": "Using Excel `=SLOPE()` (`4.53`), `=INTERCEPT()` (`57.8`), and `=RSQ()` (`99.7%`), Damilare built `Ŷ = 57.8 + 4.53 × 500 = ₦2,324k` — and explicitly noted the model was trained up to ₦480k so diminishing returns should be monitored beyond ₦600k.",
      "result": "Finance approved the ₦500k budget immediately, and actual revenue landed within 3.2% of Damilare's forecast!"
    },
    "extraQuizzes": [
      {
        "q": "In the regression equation `Predicted Revenue (₦k) = 58 + 4.5 × Ad_Spend (₦k)`, what does the slope `4.5` mean in business terms?",
        "options": [
          "For every additional ₦1k spent on ads (within our observed range), predicted revenue increases by ₦4.5k on average",
          "Revenue is always ₦4.5k total",
          "If Ad Spend is ₦0, Revenue is ₦4.5k",
          "4.5% of ads fail"
        ],
        "correctIndex": 0,
        "explanation": "The slope `β₁` is the marginal rate of change: expected change in Y per 1-unit increase in X."
      },
      {
        "q": "A regression model produces `R² = 0.78`. How should you interpret that number?",
        "options": [
          "78% of the variation in our target metric (Y) is explained by our predictor (X), while 22% is driven by other unmodeled factors",
          "The forecast is guaranteed to be right 78 days a year",
          "The slope equals 0.78",
          "78 rows were deleted"
        ],
        "correctIndex": 0,
        "explanation": "`R²` (Coefficient of Determination) measures proportion of variance in Y explained by the model."
      },
      {
        "q": "Why is **Extrapolation** (predicting revenue at ₦20M ad spend using a model trained only on ₦100k–₦500k ad spend) dangerous?",
        "options": [
          "Real markets saturate and hit diminishing returns — a straight line that fits small budgets rarely stays straight at 40× the scale",
          "Excel formulas stop working above ₦1M",
          "The intercept turns negative automatically",
          "R-Squared always drops to zero"
        ],
        "correctIndex": 0,
        "explanation": "Regression lines are reliable inside the historical data range where you observed behavior; far outside, real-world constraints bend the curve."
      }
    ]
  },
  "STA_23": {
    "zeroAssumption": "Real business outcomes rarely depend on just ONE variable! House prices depend on bedrooms AND location AND square footage. **Multiple Regression** lets you weigh several drivers at once while holding the others constant — and check whether your model is actually trustworthy.",
    "extraConcept": "Adding more predictors sounds great until you hit two subtle traps that senior analysts ALWAYS check:\n1. **Overfitting & Adjusted R²**: Plain `R²` ALWAYS creeps up even if you add random junk columns (like 'CEO shoe size')! **Adjusted R²** penalizes useless predictors and only goes up when a new variable genuinely improves predictive accuracy.\n2. **Multicollinearity**: If two predictors measure almost the exact same thing (like `Square_Feet` and `Square_Meters`, or `Clicks` and `Impressions`), the model gets confused about which one deserves credit, making individual slopes swing wildly! Check correlations between predictors (and VIF < 5) and inspect your **Residual Plot** — residuals should look like random star-scatter around zero, NOT a clear curve or megaphone!",
    "workedExample": {
      "title": "Favour Cleans Up a Confused Real-Estate Pricing Model Using Adjusted R² & Residuals",
      "scenario": "Favour built a Lekki apartment rent model with 6 predictors (`Bedrooms`, `Bathrooms`, `Sqm`, `Sqft`, `Distance_to_Express`, `Building_Age`). Oddly, the model gave `Sqft` a NEGATIVE price slope even though bigger apartments clearly cost more!",
      "walkthrough": "Favour checked predictor correlations and spotted `Sqm` and `Sqft` had `r = 1.00` (perfect multicollinearity!), plus `Bathrooms` overlapped tightly with `Bedrooms`. Dropping redundant `Sqft` fixed the flipped sign immediately and raised Adjusted `R²` from `0.81` to `0.86`.",
      "result": "Her cleaned 4-driver model predicted fair rent within ±7% and gave agents crystal-clear pricing guidance per extra bedroom and kilometer."
    },
    "extraQuizzes": [
      {
        "q": "Why do experienced analysts evaluate Multiple Regression models using **Adjusted R²** instead of plain **R²**?",
        "options": [
          "Plain `R²` increases artificially every time you add ANY column (even random noise); Adjusted `R²` penalizes extra variables unless they genuinely improve fit",
          "Plain `R²` only works with one row of data",
          "Adjusted `R²` is always larger than 100%",
          "Adjusted `R²` removes all outliers automatically"
        ],
        "correctIndex": 0,
        "explanation": "Adjusted `R²` protects you from bloated, overfit models packed with useless predictors."
      },
      {
        "q": "What problem occurs when two predictor variables in a Multiple Regression are strongly correlated with each other (e.g., `r = 0.96`), causing unstable or flipped coefficient signs?",
        "options": [
          "Multicollinearity",
          "Homoscedasticity",
          "Stratified Sampling",
          "Zero-Indexing"
        ],
        "correctIndex": 0,
        "explanation": "Multicollinearity makes it impossible for the regression to cleanly separate the individual effect of overlapping predictors."
      },
      {
        "q": "When inspecting a **Residual Plot** (Actual minus Predicted vs Predicted values), what pattern tells you your linear regression model is healthy?",
        "options": [
          "Random, evenly scattered dots hovering around zero with NO clear U-shape curve and NO widening funnel",
          "A crisp upward-curving parabola",
          "A widening megaphone fan shape",
          "All residuals equal to +500"
        ],
        "correctIndex": 0,
        "explanation": "Curved residuals signal a missing nonlinear relationship; widening funnels signal heteroscedasticity (unequal error variance)."
      }
    ]
  },
  "STA_24": {
    "zeroAssumption": "This is where everything you learned across Modules 1–6 clicks together into ONE complete, boardroom-ready **Statistical Business Audit** — the exact kind of case study companies give senior data analyst candidates worldwide!",
    "extraConcept": "A world-class Statistical Audit follows a crisp 5-stage arc that answers every question an executive or hiring panel can ask:\n1. **Data Integrity & EDA**: Audit sample size, NOIR scales, missing rows, and skewed distributions (Mean vs Median).\n2. **Outlier & Risk Audit**: Apply `1.5 × IQR` fences and Z-scores to separate typos from VIP whale events.\n3. **Precision & Confidence**: Put honest 95% Confidence Intervals on every key KPI so leaders see true range, not false point precision.\n4. **Decision Proof (Hypothesis / A/B Test)**: Report p-value, statistical power, AND financial lower-bound ROI.\n5. **Forward Forecast & Recommendation**: Use validated Regression (`R²`, residuals checked) to recommend one clear budget action.",
    "workedExample": {
      "title": "Chidera Aces a Global Remote Data Analyst Case Study With Her 5-Stage Audit",
      "scenario": "Chidera interviewed for a remote UK analytics role and was given a messy 2,500-row retail dataset plus an A/B pricing test log with 48 hours to present recommendations.",
      "walkthrough": "Instead of just building pretty charts, she opened with a 1-page Executive Summary, flagged 14 outlier refund typos using `1.5 × IQR`, proved the A/B variant won (`p = 0.018`, 95% CI lift `£12k–£31k/mo`), and backed her Q4 ad forecast with a residual-checked regression model.",
      "result": "The Lead Data Scientist remarked that her statistical rigor beat applicants with 4 years of experience — landing her the offer."
    },
    "extraQuizzes": [
      {
        "q": "In a complete End-to-End Statistical Business Audit, why should EDA and Outlier Auditing ALWAYS happen BEFORE running Hypothesis Tests or Regression?",
        "options": [
          "Unspotted typos, duplicates, sentinel codes (`999`), or extreme skew can silently corrupt p-values, confidence intervals, and regression slopes",
          "Because EDA takes the longest time",
          "Excel refuses to run `SLOPE()` unless you delete 10 rows first",
          "Only to make the report have more pages"
        ],
        "correctIndex": 0,
        "explanation": "Garbage in, garbage out — clean verified inputs are the foundation of trustworthy inference and forecasting."
      },
      {
        "q": "A stakeholder asks 'Your A/B test passed with `p = 0.01`, so should we definitely launch?' What additional check proves senior statistical maturity?",
        "options": [
          "Check Practical Significance & ROI: confirm the 95% Confidence Interval lower bound still exceeds rollout costs and verify no Sample Ratio Mismatch or guardrail metric harm occurred",
          "Say 'Yes, `p < 0.05` is the only thing that ever matters!'",
          "Rerun the test with `n = 5`",
          "Ignore all costs and churn metrics"
        ],
        "correctIndex": 0,
        "explanation": "Statistical significance tells you an effect is likely real; business ROI and guardrail checks tell you whether launching is actually smart."
      },
      {
        "q": "What makes a Statistical Capstone Audit stand out immediately to hiring managers?",
        "options": [
          "Leading with clear business decisions and honest uncertainty ranges, backed transparently by reproducible Excel/Python math and visual diagnostics",
          "Filling 12 slides with raw formulas and zero recommendations",
          "Hiding every limitation and pretending the forecast has zero error",
          "Using only rainbow 3D pie charts"
        ],
        "correctIndex": 0,
        "explanation": "Executives hire analysts who combine rock-solid statistical rigor with crisp, transparent decision storytelling."
      }
    ]
  }
};
  CURRICULUM.forEach(function (mod) {
    (mod.lessons || []).forEach(function (l) {
      const e = STATS_ENRICHMENT[l.id];
      if (!e) return;
      l.zeroAssumption = e.zeroAssumption;
      if (e.extraConcept && String(l.concept || '').indexOf(e.extraConcept.slice(0, 40)) === -1) {
        l.concept = String(l.concept || '') + '\n\n' + e.extraConcept;
      }
      if (e.workedExample) l.workedExample = e.workedExample;
      const baseQuiz = l.quiz ? [l.quiz] : [];
      l.quizzes = baseQuiz.concat(e.extraQuizzes || []);
    });
  });


  // === MODULE EXPANSION, ONLINE RESOURCES & END-OF-MODULE EXAMS ===
  const EXTRA_LESSONS = {
  "mod3": [
    {
      "id": "STA_25",
      "title": "25. Bayesian Thinking & Updating Beliefs With Real Data (Bayes' Theorem)",
      "duration": "19 min self-paced",
      "zeroAssumption": "Don't let the famous name 'Bayes' Theorem' scare you! You already think like a Bayesian every day: if the sky turns dark gray AND you hear thunder, you update your starting belief about rain from 20% up to 90%! Bayes' Theorem simply puts clean exact math on updating probabilities when new evidence arrives.",
      "concept": "In fraud detection, credit scoring, spam filters, and medical testing, naive analysts constantly fall into the **Base Rate Fallacy**. Imagine a bank fraud detector that is **95% accurate** — sounds amazing, right? Yet if true fraud happens in only **1 out of every 1,000 transactions** (Prior Base Rate = `0.1%`), then out of 10,000 transactions: ~10 are truly fraudulent (9.5 caught), while out of 9,990 honest transactions, a 5% false-alarm rate flags **500 honest customers**! So when the alarm rings, the true chance it's actually fraud — `P(Fraud | Flagged)` — is only `9.5 / (9.5 + 500) = 1.9%`, NOT 95%!\n\nBayes' Theorem (`P(A|B) = [P(B|A) × P(A)] / P(B)`) protects analysts from overreacting to noisy alerts by anchoring every new clue (`Likelihood`) to how common the event was to begin with (`Prior Probability`). Always build a quick 10,000-case **Natural Frequency 2×2 Table** — it turns Bayes' Theorem into simple primary-school division!",
      "workedExample": {
        "title": "Halima Cuts False Card Blocks by 78% Using a 2×2 Bayesian Frequency Table",
        "scenario": "Halima's fintech team deployed a 92%-accurate fraud rule that auto-blocked cards, sparking hundreds of angry calls from honest Lagos shoppers whose legitimate purchases failed.",
        "walkthrough": "Halima built a 10,000-transaction Bayesian table using the true 0.2% fraud base rate and proved 97% of blocked cards were actually innocent false alarms! Adding a 2nd independent check (device mismatch + unusual hour) raised the posterior fraud probability from 3% to 68%.",
        "result": "Honest customer complaints plummeted by 78% while actual fraud capture stayed above 91%."
      },
      "glossary": [
        {
          "term": "Prior Probability P(A)",
          "meaning": "Your starting baseline rate BEFORE seeing the new clue (e.g., 0.1% of all transactions are fraudulent)."
        },
        {
          "term": "Likelihood P(B|A)",
          "meaning": "How likely the alarm/clue is GIVEN that the event truly happened (e.g., 95% sensitivity)."
        },
        {
          "term": "Posterior Probability P(A|B)",
          "meaning": "Your updated, smarter probability AFTER factoring in both the base rate AND the new evidence!"
        }
      ],
      "steps": [
        {
          "title": "Start with 10,000 concrete imaginary cases",
          "detail": "Instead of memorizing symbols, multiply `10,000 × Prior` (e.g., `10,000 × 0.01 = 100` true positives vs `9,900` negatives).",
          "result": "Exact whole counts that are impossible to misread."
        },
        {
          "title": "Apply the test accuracy to BOTH groups",
          "detail": "True alarms = `100 × 95% = 95`. False alarms among negatives = `9,900 × 5% = 495`.",
          "result": "Total alarms = `95 + 495 = 590`."
        },
        {
          "title": "Divide True Alarms by Total Alarms",
          "detail": "Compute `95 / 590 = 16.1%` — your exact Bayesian Posterior Probability!",
          "result": "You just solved Bayes' Theorem cleanly with zero formula confusion."
        }
      ],
      "formula": "P(A | B) = [ P(B | A) * P(A) ] / P(B)\n// Natural Frequency Shortcut (10,000 cases):\nPosterior = True_Alarms / (True_Alarms + False_Alarms)",
      "syntax": "P(A | B) = [ P(B | A) * P(A) ] / P(B)\n// Natural Frequency Shortcut (10,000 cases):\nPosterior = True_Alarms / (True_Alarms + False_Alarms)",
      "code": "P(A | B) = [ P(B | A) * P(A) ] / P(B)\n// Natural Frequency Shortcut (10,000 cases):\nPosterior = True_Alarms / (True_Alarms + False_Alarms)",
      "breakdown": [
        "Ignoring the Prior `P(A)` creates the Base Rate Fallacy.",
        "When an event is very rare (fraud, rare disease), even a 95%-accurate test produces mostly false alarms unless paired with a second signal.",
        "Bayesian updating is how modern email spam filters, credit risk engines, and Bayesian A/B testing work."
      ],
      "proTip": "In interviews, whenever asked a Bayes' Theorem question, draw a quick 1,000-person or 10,000-transaction Natural Frequency 2×2 table — you'll get the exact right answer in 20 seconds every time!",
      "commonMistake": "Confusing `P(Flagged | Fraud) = 95%` with `P(Fraud | Flagged)` — flipping conditional direction ignores how rare fraud actually is.",
      "practiceTask": "Calculate `P(Fraud | Flagged)` for a 10,000-order fintech dataset where true fraud rate is `1%`, detection rate is `90%`, and false alarm rate is `4%`.",
      "quizzes": [
        {
          "q": "What is the **Base Rate Fallacy** that Bayes' Theorem prevents?",
          "options": [
            "Ignoring how rare or common an event is to begin with (`Prior P(A)`) and wrongly assuming a test's 95% accuracy equals a 95% chance an alarm is true",
            "Using too many decimal places",
            "Sorting a histogram backwards",
            "Calculating the median instead of mean"
          ],
          "correctIndex": 0,
          "explanation": "When base rates are very low, false positives outnumber true positives unless you incorporate the prior!"
        },
        {
          "q": "In Bayes' Theorem, what is the **Posterior Probability `P(A|B)`**?",
          "options": [
            "Your updated probability of hypothesis `A` AFTER observing new evidence `B`",
            "Your starting guess before seeing any data",
            "The sample size `n`",
            "The standard deviation"
          ],
          "correctIndex": 0,
          "explanation": "Prior + Evidence -> Posterior: the core loop of Bayesian reasoning."
        },
        {
          "q": "A spam filter catches 99% of spam and falsely flags 1% of good emails. If 50% of incoming emails are spam, what is the approximate Posterior `P(Spam | Flagged)`?",
          "options": [
            "`~99%` (`495 / (495 + 5)`) — because the base rate is high (`50%`), false alarms are tiny compared to true spam!",
            "`1%`",
            "`50%`",
            "`10%`"
          ],
          "correctIndex": 0,
          "explanation": "Higher base rates dramatically increase posterior precision — proving why base rates always matter."
        },
        {
          "q": "What is the fastest, error-proof way to compute a Bayesian Posterior during an interview or business meeting?",
          "options": [
            "Plug `10,000` concrete cases into a 2×2 table (`True Alarms / Total Alarms`)",
            "Guess 50% every time",
            "Ignore false alarms",
            "Multiply both percentages together"
          ],
          "correctIndex": 0,
          "explanation": "Natural frequency tables turn abstract conditional probabilities into unmistakable arithmetic."
        }
      ],
      "quiz": {
        "q": "What is the **Base Rate Fallacy** that Bayes' Theorem prevents?",
        "options": [
          "Ignoring how rare or common an event is to begin with (`Prior P(A)`) and wrongly assuming a test's 95% accuracy equals a 95% chance an alarm is true",
          "Using too many decimal places",
          "Sorting a histogram backwards",
          "Calculating the median instead of mean"
        ],
        "correctIndex": 0,
        "explanation": "When base rates are very low, false positives outnumber true positives unless you incorporate the prior!"
      }
    }
  ],
  "mod5": [
    {
      "id": "STA_26",
      "title": "26. Non-Parametric Tests (Mann-Whitney U & Kruskal-Wallis When Data Breaks Normality)",
      "duration": "17 min self-paced",
      "zeroAssumption": "What if your data is super lopsided (like customer spend with 3 huge whale orders) OR ranked survey stars (`1` to `5`) AND your sample is tiny (`n = 18`)? Standard t-Tests struggle there — **Non-Parametric Tests** step in cleanly with ZERO bell-curve assumptions!",
      "concept": "Classic parametric tests (t-Test, ANOVA) assume your group averages behave roughly Normally and can get wildly distorted when small skewed datasets contain extreme outliers. **Non-Parametric Tests** solve this with a brilliantly simple trick: instead of crunching raw Naira values directly, they **rank every observation from 1 to N** and compare the ranks!\n\nKnow the exact 1-to-1 Non-Parametric twin for every parametric test:\n- Two-Sample t-Test (2 independent groups) -> **Mann-Whitney U Test** (also called Wilcoxon Rank-Sum).\n- Paired t-Test (Before vs After on same people) -> **Wilcoxon Signed-Rank Test**.\n- One-Way ANOVA (3+ groups) -> **Kruskal-Wallis H Test**.\n- Pearson Correlation (`r`, straight lines) -> **Spearman Rank Correlation (`ρ`)** (catches monotonic curved relationships AND resists outliers!).\n\nTrade-off to know: when data truly IS Normal, parametric tests have slightly higher Statistical Power; when data is ordinal or heavily skewed with small `n`, non-parametric tests are dramatically safer and more honest!",
      "workedExample": {
        "title": "Obinna Picks Mann-Whitney U Over a Skewed Small-Sample t-Test",
        "scenario": "Obinna compared B2B deal values across 16 Pilot clients vs 16 Control clients. One massive ₦85M enterprise contract in Control blew up the t-Test standard deviation, hiding a real median lift.",
        "walkthrough": "Because `n = 16` was small and `SKEW = +3.2`, Obinna ran a **Mann-Whitney U Test** comparing order ranks (`p = 0.019`) alongside Median spend (`₦4.2M` vs `₦2.6M`).",
        "result": "Leadership got a statistically honest proof that Pilot clients consistently closed larger typical deals without letting one whale contract hijack the analysis."
      },
      "glossary": [
        {
          "term": "Non-Parametric Test",
          "meaning": "Distribution-free statistical tests that work on **ranks** rather than assuming data follows a Normal Bell Curve."
        },
        {
          "term": "Mann-Whitney U Test",
          "meaning": "The rank-based alternative to the Two-Sample t-Test for comparing 2 independent skewed or ordinal groups."
        },
        {
          "term": "Spearman Rank Correlation (ρ)",
          "meaning": "Measures monotonic (consistently rising or falling) relationships using ranks — immune to extreme outliers!"
        }
      ],
      "steps": [
        {
          "title": "Check normality & skew before picking your test",
          "detail": "Plot a histogram and check `SKEW()` and `n`. If `n < 30` with severe skew/outliers or Ordinal ratings (`1–5`), choose Non-Parametric!",
          "result": "You avoid running fragile t-tests on violated assumptions."
        },
        {
          "title": "Match your design to the exact rank-based twin",
          "detail": "2 independent groups -> Mann-Whitney U; 2 paired measurements -> Wilcoxon Signed-Rank; 3+ groups -> Kruskal-Wallis.",
          "result": "Exact methodological rigor accepted by every data science team."
        },
        {
          "title": "Report Median + IQR alongside the p-value",
          "detail": "Never pair a Mann-Whitney U test with just a skewed Mean — pair it with Group Medians and IQRs!",
          "result": "Consistent, transparent statistical storytelling."
        }
      ],
      "formula": "// Python (SciPy) Non-Parametric Toolkit:\nfrom scipy.stats import mannwhitneyu, kruskal, spearmanr\nstat, p_val = mannwhitneyu(group_a, group_b, alternative='two-sided')\nrho, p_corr = spearmanr(x, y)",
      "syntax": "// Python (SciPy) Non-Parametric Toolkit:\nfrom scipy.stats import mannwhitneyu, kruskal, spearmanr\nstat, p_val = mannwhitneyu(group_a, group_b, alternative='two-sided')\nrho, p_corr = spearmanr(x, y)",
      "code": "// Python (SciPy) Non-Parametric Toolkit:\nfrom scipy.stats import mannwhitneyu, kruskal, spearmanr\nstat, p_val = mannwhitneyu(group_a, group_b, alternative='two-sided')\nrho, p_corr = spearmanr(x, y)",
      "breakdown": [
        "`mannwhitneyu()` compares two independent groups cleanly by rank.",
        "`kruskal()` compares 3 or more skewed/ordinal groups at once (non-parametric ANOVA).",
        "`spearmanr()` computes Spearman's rank correlation — catching curved monotonic trends Pearson misses!"
      ],
      "proTip": "In Excel, you can even compute **Spearman Correlation** in 5 seconds: rank X with `=RANK.AVG()`, rank Y with `=RANK.AVG()`, and run `=CORREL(rankX, rankY)`!",
      "commonMistake": "Running a standard t-Test on tiny heavily skewed datasets (`n = 12` with one 50× outlier) without checking distribution shape or running a Mann-Whitney sensitivity check.",
      "practiceTask": "In our Python or Statistics Lab, test comparing `[10,12,14,15,18]` vs `[22,25,28,30,450]` and notice how Median & Ranks stay rock-steady compared to the pulled Mean!",
      "quizzes": [
        {
          "q": "Which non-parametric test is the direct rank-based alternative to a **Two-Sample Independent t-Test** when `n` is small and data is heavily skewed?",
          "options": [
            "Mann-Whitney U Test",
            "Chi-Square Test",
            "Simple Linear Regression",
            "Poisson Test"
          ],
          "correctIndex": 0,
          "explanation": "Mann-Whitney U compares ranks across two independent groups without requiring Normality."
        },
        {
          "q": "You want to compare ordinal `1-to-5` satisfaction ratings across **4 different retail branches**. Which non-parametric test fits best?",
          "options": [
            "Kruskal-Wallis H Test (rank-based twin of One-Way ANOVA)",
            "Paired t-Test",
            "Pearson Correlation",
            "Binomial Test"
          ],
          "correctIndex": 0,
          "explanation": "Kruskal-Wallis extends Mann-Whitney U cleanly to 3 or more independent groups."
        },
        {
          "q": "Why does **Spearman Rank Correlation (`ρ`)** sometimes beat **Pearson Correlation (`r`)**?",
          "options": [
            "Spearman operates on ranks, so it captures nonlinear monotonic (steadily increasing/decreasing) curves and resists extreme outliers",
            "Spearman ignores all numbers",
            "Pearson only works on categories",
            "Spearman proves causation"
          ],
          "correctIndex": 0,
          "explanation": "Whenever two variables rise together in a curve (not a straight line) or contain outliers, Spearman tells the truer story."
        },
        {
          "q": "When your data IS genuinely Normal and clean, why do analysts still prefer parametric tests (t-Test / ANOVA) over non-parametric tests?",
          "options": [
            "Parametric tests have slightly higher Statistical Power (making them better at detecting true effects at smaller sample sizes) when their assumptions hold",
            "Non-parametric tests cannot calculate p-values",
            "Parametric tests never make Type I errors",
            "Non-parametric tests only work in Excel"
          ],
          "correctIndex": 0,
          "explanation": "Converting exact values to ranks throws away a tiny bit of spacing information when data truly is Normal."
        }
      ],
      "quiz": {
        "q": "Which non-parametric test is the direct rank-based alternative to a **Two-Sample Independent t-Test** when `n` is small and data is heavily skewed?",
        "options": [
          "Mann-Whitney U Test",
          "Chi-Square Test",
          "Simple Linear Regression",
          "Poisson Test"
        ],
        "correctIndex": 0,
        "explanation": "Mann-Whitney U compares ranks across two independent groups without requiring Normality."
      }
    }
  ],
  "mod6": [
    {
      "id": "STA_27",
      "title": "27. Time-Series Foundations: Trend, Seasonality, Noise & Moving Averages",
      "duration": "18 min self-paced",
      "zeroAssumption": "Monthly revenue rarely moves in a flat straight line — it climbs over years (**Trend**), surges every December (**Seasonality**), and wiggles randomly every week (**Noise**). Separating those 3 ingredients lets you forecast real business calendars without getting fooled by holidays!",
      "concept": "Every retail, hospitality, telecom, and e-commerce analyst works with **Time-Series Data** (measurements indexed in strict chronological order: daily, weekly, monthly). Look at any 24-month revenue chart through a 3-layer X-ray:\n1. **Trend (`T`)**: The long-term upward or downward direction over 1–3 years.\n2. **Seasonality (`S`)**: Predictable repeating calendar cycles (December festive surges, Back-to-School September spikes, Friday payday jumps).\n3. **Residual / Noise (`E`)**: Random one-off shocks (rainstorms, server outages, viral posts).\n\nYour simplest, most powerful smoothing tool is a **3-Month or 7-Day Moving Average** (`=AVERAGE(B2:B4)` dragged down) — it cancels out noisy daily/weekly spikes so executives clearly see the true underlying trend! And NEVER randomly shuffle Time-Series rows when evaluating a forecast model — always train on the **past** (e.g., Jan–Sep) and test accuracy (`MAPE` = Mean Absolute Percentage Error) strictly on the **future** (Oct–Dec)!\n\nAlways document whether your seasonal peaks are **additive** (roughly +₦2M every December) or **multiplicative** (+25% above baseline every December) — multiplicative seasonality grows proportionally as the company scales, making percentage-based seasonal indices far more accurate for fast-growing businesses.",
      "workedExample": {
        "title": "Damilare Separates December Seasonality From True Growth Using a 3-Month Moving Average",
        "scenario": "A fashion brand's noisy weekly sales bounced ±35% every week, making leadership argue whether growth had stalled or accelerated.",
        "walkthrough": "Damilare added a 4-week Moving Average trendline alongside Year-over-Year seasonal indices and measured forecast accuracy using `MAPE` (`AVERAGE(ABS(Actual - Forecast) / Actual)` = 4.8%).",
        "result": "Smoothing weekly noise revealed a steady +2.4%/month upward trend hidden beneath payday swings — giving inventory planners exact reorder targets."
      },
      "glossary": [
        {
          "term": "Time-Series Decomposition",
          "meaning": "Splitting chronological data into **Trend** (long-term direction) + **Seasonality** (repeating calendar waves) + **Noise** (random shocks)."
        },
        {
          "term": "Moving Average (Rolling Mean)",
          "meaning": "Averaging the last `k` periods (e.g., 7-day or 3-month window) to smooth out jagged short-term noise."
        },
        {
          "term": "MAPE (Mean Absolute Percentage Error)",
          "meaning": "Standard executive forecast accuracy metric: average `%` gap between Actual and Forecast (e.g., `MAPE = 5%` means ~95% accurate!)."
        }
      ],
      "steps": [
        {
          "title": "Compute a 3-Month Moving Average in Excel",
          "detail": "Starting at Month 3 (`C4`), type `=AVERAGE(B2:B4)` and drag down through Month 12.",
          "result": "Jagged monthly spikes smooth into a calm directional trend curve."
        },
        {
          "title": "Compare same-season YoY periods",
          "detail": "Always compare Dec 2026 against Dec 2025 (never Dec vs Jan) to isolate genuine growth from holiday seasonality.",
          "result": "Clean apples-to-apples growth reading."
        },
        {
          "title": "Measure forecast error honestly with MAPE",
          "detail": "Compute `=ABS(Actual - Forecast) / Actual` for each held-out future month and take the average.",
          "result": "An executive-friendly `% error` scorecard (e.g. `4.8% MAPE`)."
        }
      ],
      "formula": "// Excel 3-Period Moving Average (Starting Row 4):\n=AVERAGE(B2:B4)\n// Forecast Accuracy — MAPE:\n=AVERAGE(ABS(Actual_Range - Forecast_Range) / Actual_Range)",
      "syntax": "// Excel 3-Period Moving Average (Starting Row 4):\n=AVERAGE(B2:B4)\n// Forecast Accuracy — MAPE:\n=AVERAGE(ABS(Actual_Range - Forecast_Range) / Actual_Range)",
      "code": "// Excel 3-Period Moving Average (Starting Row 4):\n=AVERAGE(B2:B4)\n// Forecast Accuracy — MAPE:\n=AVERAGE(ABS(Actual_Range - Forecast_Range) / Actual_Range)",
      "breakdown": [
        "Use 7-day Moving Averages for daily data (cancels Monday-vs-Saturday day-of-week cycles cleanly!).",
        "Use 3-month or 12-month Moving Averages for monthly financials.",
        "Always test time-series forecasts on chronological future holdout periods, never random shuffles."
      ],
      "proTip": "When smoothing daily retail or web traffic data, ALWAYS pick a **7-day** (or 14-day) Moving Average — picking a 5-day window accidentally mixes weekdays and weekends unevenly!",
      "commonMistake": "Evaluating a forecasting model by randomly splitting rows into train/test — random splitting lets December data 'peek into the future' to predict November (Data Leakage!).",
      "practiceTask": "Take 12 months of revenue in Excel, plot both raw Monthly Revenue (thin pale line) and a 3-Month Moving Average (thick bold Navy line) on one chart to see noise vanish!",
      "quizzes": [
        {
          "q": "What are the three classic components of a **Time-Series** business metric?",
          "options": [
            "Trend (long-term direction), Seasonality (repeating calendar cycles), and Noise/Irregular variation",
            "Mean, Mode, and Primary Key",
            "Nominal, Ordinal, and Ratio",
            "Inner, Left, and Right"
          ],
          "correctIndex": 0,
          "explanation": "Decomposing Trend, Seasonality, and Noise turns chaotic time charts into clear forecasting signals."
        },
        {
          "q": "Why should you use a **7-day** (instead of 5-day) Moving Average to smooth daily retail sales?",
          "options": [
            "Every 7-day window contains exactly one Monday through Sunday, cleanly canceling predictable weekend/weekday swings!",
            "Excel forbids 5-cell averages",
            "7 is always the median",
            "5-day averages return negative numbers"
          ],
          "correctIndex": 0,
          "explanation": "Matching your moving-average window to the natural cycle length (7 days, 4 quarters, 12 months) removes seasonal distortion cleanly."
        },
        {
          "q": "What does a forecast **MAPE of 6.0%** mean to a Supply Chain Director?",
          "options": [
            "On average, our forecast was within `±6%` of actual demand (~94% forecast accuracy)",
            "6% of products were defective",
            "Sales grew by 6%",
            "6 months were missing"
          ],
          "correctIndex": 0,
          "explanation": "MAPE translates technical forecasting errors into an instant percentage accuracy executives understand."
        },
        {
          "q": "Why must you NEVER randomly shuffle rows when testing a Time-Series forecast model?",
          "options": [
            "Random splitting leaks future dates into the training set — always train strictly on past periods and validate on held-out future periods!",
            "Shuffling deletes dates",
            "Time series can only have 10 rows",
            "Random splitting changes Naira to USD"
          ],
          "correctIndex": 0,
          "explanation": "Respecting chronological order ('time-based split') prevents fake, overly optimistic accuracy scores."
        }
      ],
      "quiz": {
        "q": "What are the three classic components of a **Time-Series** business metric?",
        "options": [
          "Trend (long-term direction), Seasonality (repeating calendar cycles), and Noise/Irregular variation",
          "Mean, Mode, and Primary Key",
          "Nominal, Ordinal, and Ratio",
          "Inner, Left, and Right"
        ],
        "correctIndex": 0,
        "explanation": "Decomposing Trend, Seasonality, and Noise turns chaotic time charts into clear forecasting signals."
      }
    },
    {
      "id": "STA_28",
      "title": "28. Logistic Regression Intuition: Predicting Yes/No Churn & Loan Default Probabilities",
      "duration": "18 min self-paced",
      "zeroAssumption": "Linear Regression predicts continuous numbers like *'How much Naira will they spend?'* — but what if your boss asks a **Yes/No probability question** like *'What is the % chance this customer will CHURN next month or default on a loan?'* **Logistic Regression** solves that cleanly!",
      "concept": "Try fitting a plain straight Linear Regression line to a `0` (Stayed) vs `1` (Churned) target and watch what breaks: the straight line shoots past `1.35` (135% chance?!) on the right and below `-0.20` (-20% chance?!) on the left! **Logistic Regression** solves this by bending that straight score through a smooth S-shaped **Sigmoid Curve** (`p = 1 / (1 + e^-z)`), guaranteeing every predicted probability stays strictly between **0% and 100%**!\n\nOnce the model outputs a probability (e.g., `74% chance of churn`), you pick a decision cutoff (often `50%`, or tuned to `30%` if losing a VIP costs way more than sending a free retention coupon!) and evaluate real performance with a **Confusion Matrix**:\n- **Precision**: Of everyone we flagged as 'Will Churn', how many ACTUALLY churned?\n- **Recall (Sensitivity)**: Of everyone who ACTUALLY churned, how many did we catch in time?\n\nBeware the **Accuracy Trap**: if only 2% of transactions are fraud, a lazy dumb model that predicts 'NOT FRAUD' on 100% of orders gets **98% Accuracy** while catching **0% of actual fraud (0% Recall)**!",
      "workedExample": {
        "title": "Nneka Exposes a '98% Accurate' Fraud Model That Caught Zero Real Fraud",
        "scenario": "A vendor pitched a loan-default classifier boasting '97% overall accuracy' on a portfolio where 97% of borrowers already repaid on time.",
        "walkthrough": "Nneka inspected the Confusion Matrix and checked **Precision**, **Recall**, and **F1-Score** — discovering the model achieved 97% accuracy simply by predicting 'Will Repay' on nearly everyone, missing 88% of true defaulters (`Recall = 12%`)!",
        "result": "Re-tuning the logistic probability threshold from `0.50` down to `0.22` lifted defaulter Recall to 79%, protecting ₦42M in bad loans."
      },
      "glossary": [
        {
          "term": "Sigmoid Curve",
          "meaning": "The smooth S-shaped mathematical function `1 / (1 + e^-z)` that squashes any score strictly into a valid probability between `0` and `1`."
        },
        {
          "term": "Confusion Matrix",
          "meaning": "A 2×2 scorecard tallying True Positives, False Positives, True Negatives, and False Negatives for any Yes/No classifier."
        },
        {
          "term": "Precision vs Recall",
          "meaning": "**Precision** = purity of your positive alerts (`TP/(TP+FP)`); **Recall** = share of ALL real positives you successfully caught (`TP/(TP+FN)`)."
        }
      ],
      "steps": [
        {
          "title": "Distinguish Regression vs Classification targets",
          "detail": "Continuous number target (Revenue ₦) -> Linear Regression. Binary `0/1` target (Churned Yes/No, Default Yes/No) -> Logistic Regression!",
          "result": "Right model family chosen on Day 1."
        },
        {
          "title": "Understand the Sigmoid probability output",
          "detail": "Instead of outputting `0` or `1` directly, Logistic Regression predicts exact risk probabilities (like `0.78` = 78% churn risk) so teams can rank highest-risk customers first!",
          "result": "Actionable risk-ranked outreach lists."
        },
        {
          "title": "Audit with Precision & Recall (not Accuracy alone!)",
          "detail": "Whenever classes are imbalanced (fraud, churn, rare disease), always inspect Precision, Recall, and F1-Score inside a Confusion Matrix.",
          "result": "You never get fooled by the 98% Accuracy Trap."
        }
      ],
      "formula": "// Logistic Sigmoid Probability:\np = 1 / (1 + EXP(-z))   // Always between 0.00 and 1.00!\n\n// Classification Metrics:\nPrecision = TP / (TP + FP)\nRecall    = TP / (TP + FN)",
      "syntax": "// Logistic Sigmoid Probability:\np = 1 / (1 + EXP(-z))   // Always between 0.00 and 1.00!\n\n// Classification Metrics:\nPrecision = TP / (TP + FP)\nRecall    = TP / (TP + FN)",
      "code": "// Logistic Sigmoid Probability:\np = 1 / (1 + EXP(-z))   // Always between 0.00 and 1.00!\n\n// Classification Metrics:\nPrecision = TP / (TP + FP)\nRecall    = TP / (TP + FN)",
      "breakdown": [
        "Logistic Regression outputs calibrated `0%–100%` probabilities, not unconstrained straight-line numbers.",
        "Lowering the decision threshold (e.g., `0.50 -> 0.25`) catches MORE real positives (higher Recall) at the trade-off of more False Alarms.",
        "Precision and Recall reveal real model usefulness on imbalanced business datasets where plain Accuracy lies."
      ],
      "proTip": "When presenting a Churn or Credit Risk Logistic model to executives, don't just give them Yes/No labels — sort customers into **High Risk (>70%)**, **Watchlist (40–70%)**, and **Safe (<40%)** deciles so retention teams call the highest-risk accounts first!",
      "commonMistake": "Evaluating a rare-fraud or rare-churn model solely on raw `% Accuracy` — on a 1% fraud dataset, predicting 'Not Fraud' always scores 99% accuracy while being 100% useless!",
      "practiceTask": "Compute Precision and Recall for a churn model with `TP = 40`, `FP = 10`, `FN = 20`, `TN = 930` (Answer: Precision = `40/50 = 80%`, Recall = `40/60 = 66.7%`).",
      "quizzes": [
        {
          "q": "Why does **Logistic Regression** use a Sigmoid curve instead of a straight Linear Regression line for predicting Yes/No outcomes (like Churn or Default)?",
          "options": [
            "A straight line can predict impossible probabilities like `-20%` or `+140%`, whereas the Sigmoid curve bounds every prediction cleanly between `0%` and `100%`",
            "Linear Regression cannot use numbers",
            "Logistic Regression ignores all predictors",
            "Sigmoid curves always equal 50%"
          ],
          "correctIndex": 0,
          "explanation": "The S-shaped Sigmoid function maps any real score cleanly onto a valid `[0, 1]` probability scale."
        },
        {
          "q": "A fraud dataset has 99% honest orders and 1% fraud. A broken model predicts 'Honest' for EVERY order and reports `99% Accuracy`! Which metric immediately exposes that it is completely useless?",
          "options": [
            "**Recall = 0%** (it caught 0 out of all real fraud cases!)",
            "Sample Size",
            "Mean",
            "Standard Deviation"
          ],
          "correctIndex": 0,
          "explanation": "Always inspect Precision, Recall, and F1-Score on imbalanced classification problems."
        },
        {
          "q": "In a Churn Confusion Matrix with `TP = 40`, `FP = 10`, `FN = 20`, what are **Precision** and **Recall**?",
          "options": [
            "Precision = `40 / 50 = 80%` and Recall = `40 / 60 = 66.7%`",
            "Precision = `66.7%` and Recall = `80%`",
            "Both equal `100%`",
            "Both equal `10%`"
          ],
          "correctIndex": 0,
          "explanation": "Precision divides `TP` by all predicted positives (`TP + FP = 50`); Recall divides `TP` by all actual positives (`TP + FN = 60`)."
        },
        {
          "q": "If missing a true cancer diagnosis or major loan default is far more expensive than double-checking a false alarm, which metric should you prioritize?",
          "options": [
            "High **Recall** (lower the decision threshold so you catch almost every real positive case)",
            "Ignore Recall completely",
            "Predict `0` on everything",
            "Maximize missing values"
          ],
          "correctIndex": 0,
          "explanation": "Tuning probability thresholds aligns statistical models directly with real-world asymmetric business costs."
        }
      ],
      "quiz": {
        "q": "Why does **Logistic Regression** use a Sigmoid curve instead of a straight Linear Regression line for predicting Yes/No outcomes (like Churn or Default)?",
        "options": [
          "A straight line can predict impossible probabilities like `-20%` or `+140%`, whereas the Sigmoid curve bounds every prediction cleanly between `0%` and `100%`",
          "Linear Regression cannot use numbers",
          "Logistic Regression ignores all predictors",
          "Sigmoid curves always equal 50%"
        ],
        "correctIndex": 0,
        "explanation": "The S-shaped Sigmoid function maps any real score cleanly onto a valid `[0, 1]` probability scale."
      }
    }
  ]
};
  const MOD_RESOURCES = {
  "mod1": [
    {
      "type": "Free PDF Textbook",
      "title": "OpenIntro Statistics (Free Full PDF — Chapter 1)",
      "description": "World-class free university textbook covering data types, sampling bias, and EDA with real datasets.",
      "url": "https://www.openintro.org/book/os/",
      "actionLabel": "Download Free PDF"
    },
    {
      "type": "Interactive Practice",
      "title": "Khan Academy: Analyzing Categorical & Quantitative Data",
      "description": "Free interactive drills and instant mastery checks on data types and exploratory plots.",
      "url": "https://www.khanacademy.org/math/statistics-probability",
      "actionLabel": "Start Practice"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 1 Data Foundations & EDA Workbook (.xlsx)",
      "description": "Live Excel workbook practicing NOIR scales, AVERAGE/MEDIAN, and EDA charts.",
      "downloadPath": "downloads/Stats_M1_Data_Foundations_Workbook.xlsx",
      "downloadName": "Stats_M1_Data_Foundations_Workbook.xlsx",
      "actionLabel": "Module 1 (.xlsx)"
    },
    {
      "type": "Free Video Course",
      "title": "StatQuest with Josh Starmer: Statistics Fundamentals",
      "description": "Crystal-clear visual videos removing math anxiety from core statistical concepts.",
      "url": "https://www.youtube.com/@statquest",
      "actionLabel": "Watch StatQuest"
    }
  ],
  "mod2": [
    {
      "type": "Free PDF Textbook",
      "title": "OpenIntro Statistics PDF — Chapter 2 (Summarizing Data)",
      "description": "Deep real-world coverage of Mean vs Median, Standard Deviation, Quartiles, Boxplots, and Skew.",
      "url": "https://www.openintro.org/book/os/",
      "actionLabel": "Open Textbook"
    },
    {
      "type": "Interactive Visual",
      "title": "Seeing Theory (Brown University): Basic Statistics Visuals",
      "description": "Gorgeous interactive browser visualizations letting you drag outliers and watch Mean vs Median move live!",
      "url": "https://seeing-theory.brown.edu/",
      "actionLabel": "Launch Visual Lab"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 2 Spread, Quartiles & 1.5xIQR Outliers (.xlsx)",
      "description": "Live `QUARTILE.INC`, `STDEV.S`, and automated Red Outlier Flagger workbook.",
      "downloadPath": "downloads/Stats_M2_Spread_Outliers_IQR_Workbook.xlsx",
      "downloadName": "Stats_M2_Spread_Outliers_IQR_Workbook.xlsx",
      "actionLabel": "Module 2 (.xlsx)"
    },
    {
      "type": "Interactive Practice",
      "title": "Khan Academy: Summarizing Quantitative Data Drills",
      "description": "Interactive IQR, standard deviation, and boxplot exercises with step-by-step hints.",
      "url": "https://www.khanacademy.org/math/statistics-probability",
      "actionLabel": "Practice Quizzes"
    }
  ],
  "mod3": [
    {
      "type": "Interactive Visual",
      "title": "Seeing Theory: Probability, Distributions & Bayes' Theorem",
      "description": "Interactive probability simulations covering Conditional Probability, Normal, Binomial, Poisson, and Bayes.",
      "url": "https://seeing-theory.brown.edu/",
      "actionLabel": "Explore Visuals"
    },
    {
      "type": "Free Video Course",
      "title": "StatQuest: Normal Distribution, Z-Scores & Bayes' Theorem",
      "description": "Friendly, memorable visual explanations of distributions and conditional probability.",
      "url": "https://www.youtube.com/@statquest",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 3 Normal Distribution & Z-Scores Workbook (.xlsx)",
      "description": "Interactive `NORM.DIST` Bell Curve and Z-Score anomaly calculator.",
      "downloadPath": "downloads/Stats_M3_Probability_Distributions_Workbook.xlsx",
      "downloadName": "Stats_M3_Probability_Distributions_Workbook.xlsx",
      "actionLabel": "Module 3 (.xlsx)"
    },
    {
      "type": "Free PDF Textbook",
      "title": "OpenIntro Statistics PDF — Chapters 3 & 4",
      "description": "Full free textbook chapters on Probability rules, Bayes, Normal, Binomial, and Poisson models.",
      "url": "https://www.openintro.org/book/os/",
      "actionLabel": "Read Chapters 3–4"
    }
  ],
  "mod4": [
    {
      "type": "Free Video Course",
      "title": "StatQuest: Central Limit Theorem & Confidence Intervals",
      "description": "Visual intuition on Standard Error, CLT, and honest interpretation of 95% intervals.",
      "url": "https://www.youtube.com/@statquest",
      "actionLabel": "Watch StatQuest"
    },
    {
      "type": "Interactive Practice",
      "title": "Khan Academy: Sampling Distributions & Confidence Intervals",
      "description": "Hands-on practice calculating Standard Error, Margin of Error, and sample sizes.",
      "url": "https://www.khanacademy.org/math/statistics-probability",
      "actionLabel": "Practice Drills"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 4 Sampling & 95% Confidence Intervals (.xlsx)",
      "description": "Live Standard Error, Margin of Error, and Sample Size calculator in Excel.",
      "downloadPath": "downloads/Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx",
      "downloadName": "Stats_M4_Sampling_Confidence_Intervals_Workbook.xlsx",
      "actionLabel": "Module 4 (.xlsx)"
    },
    {
      "type": "Free PDF Textbook",
      "title": "OpenIntro Statistics PDF — Chapter 5 (Foundations for Inference)",
      "description": "Comprehensive guide to CLT, Confidence Intervals, and sampling precision.",
      "url": "https://www.openintro.org/book/os/",
      "actionLabel": "Read Chapter 5"
    }
  ],
  "mod5": [
    {
      "type": "Free Video Course",
      "title": "StatQuest: p-Values, Statistical Power, t-Tests & Mann-Whitney U",
      "description": "The single clearest free video series on Earth for demystifying p-values, Type I/II errors, and rank tests.",
      "url": "https://www.youtube.com/@statquest",
      "actionLabel": "Watch Series"
    },
    {
      "type": "Free PDF Textbook",
      "title": "OpenIntro Statistics PDF — Chapters 6 & 7 (Hypothesis Testing)",
      "description": "In-depth inference for proportions, means, Chi-Square, ANOVA, and real A/B case studies.",
      "url": "https://www.openintro.org/book/os/",
      "actionLabel": "Read Chapters 6–7"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 5 Hypothesis Testing & A/B p-Value Workbook (.xlsx)",
      "description": "Complete pooled Z-statistic, two-tailed p-value, and automated A/B verdict workbook.",
      "downloadPath": "downloads/Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx",
      "downloadName": "Stats_M5_Hypothesis_Testing_AB_Workbook.xlsx",
      "actionLabel": "Module 5 (.xlsx)"
    },
    {
      "type": "Official Reference",
      "title": "NIST Engineering Statistics Handbook",
      "description": "Authoritative US government reference for parametric and non-parametric test tables.",
      "url": "https://www.itl.nist.gov/div898/handbook/",
      "actionLabel": "Open NIST Handbook"
    }
  ],
  "mod6": [
    {
      "type": "Free Video Course",
      "title": "StatQuest: Linear, Multiple & Logistic Regression + Confusion Matrix",
      "description": "Step-by-step intuitive walkthroughs of R², Adjusted R², residuals, Sigmoid curves, and Precision/Recall.",
      "url": "https://www.youtube.com/@statquest",
      "actionLabel": "Watch Videos"
    },
    {
      "type": "Free PDF Textbook",
      "title": "OpenIntro Statistics PDF — Chapters 8 & 9 (Regression & Logistic)",
      "description": "Real-world regression diagnostics, residual analysis, and binary classification modeling.",
      "url": "https://www.openintro.org/book/os/",
      "actionLabel": "Read Chapters 8–9"
    },
    {
      "type": "Practice Workbook",
      "title": "Module 6 Correlation & Regression Capstone (.xlsx)",
      "description": "Complete 12-month regression forecasting model (`SLOPE`, `INTERCEPT`, `RSQ`, Forecast).",
      "downloadPath": "downloads/Stats_M6_Correlation_Regression_Capstone.xlsx",
      "downloadName": "Stats_M6_Correlation_Regression_Capstone.xlsx",
      "actionLabel": "Capstone (.xlsx)"
    },
    {
      "type": "Interactive Practice",
      "title": "Khan Academy: Regression & Scatterplots Unit Test",
      "description": "Test your regression interpretation and residual skills with instant feedback.",
      "url": "https://www.khanacademy.org/math/statistics-probability",
      "actionLabel": "Take Unit Test"
    }
  ]
};
  CURRICULUM.forEach(function (mod) {
    const add = EXTRA_LESSONS[mod.modKey];
    if (add && add.length) {
      add.forEach(function (nl) {
        if (!mod.lessons.some(function (x) { return x.id === nl.id; })) {
          mod.lessons.push(nl);
        }
      });
    }
    const res = MOD_RESOURCES[mod.modKey] || [];
    mod.resources = res;
    if (MODULE_META[mod.modKey]) MODULE_META[mod.modKey].resources = res;
    const examQs = [];
    mod.lessons.forEach(function (l) {
      if (examQs.length >= 5) return;
      const ql = Array.isArray(l.quizzes) && l.quizzes.length ? l.quizzes : (l.quiz ? [l.quiz] : []);
      if (ql.length) examQs.push(ql[ql.length - 1]);
    });
    if (examQs.length < 5 && mod.lessons.length) {
      const ql0 = mod.lessons[0].quizzes || [];
      if (ql0.length >= 2) examQs.push(ql0[1]);
    }
    mod.moduleExam = examQs;
    if (MODULE_META[mod.modKey]) MODULE_META[mod.modKey].moduleExam = examQs;
  });


  // === ATTACH DOWNLOADABLE COURSE PDF CHEAT SHEET ===
  const COURSE_PDF_CARD = {"type": "PDF Cheat Sheet", "title": "Greach Statistics for Data Analysts Cheat Sheet (.pdf)", "description": "Downloadable printable PDF covering NOIR scales, IQR Outliers, Bayes' Theorem, 95% CI, Test Selector, Regression & Logistic Classification.", "downloadPath": "downloads/Greach_Statistics_CheatSheet.pdf", "downloadName": "Greach_Statistics_CheatSheet.pdf", "actionLabel": "PDF Cheat Sheet"};
  CURRICULUM.forEach(function (mod) {
    mod.resources = Array.isArray(mod.resources) ? mod.resources : [];
    if (!mod.resources.some(function (r) { return r.downloadName === COURSE_PDF_CARD.downloadName; })) {
      mod.resources.push(COURSE_PDF_CARD);
    }
  });

  // === SEQUENTIAL LESSON NUMBERING (1..28) ===
  (function normalizeSequentialLessonNumbers() {
    let seq = 1;
    CURRICULUM.forEach(function (mod) {
      (mod.lessons || []).forEach(function (les) {
        if (les && les.title) {
          les.title = seq + '. ' + String(les.title).replace(/^\d+\.\s*/, '');
        }
        seq++;
      });
    });
  })();

  window.GreachStatsCurriculum = {
    MODULE_META: MODULE_META,
    MODULE_TOURS: MODULE_TOURS,
    CURRICULUM: CURRICULUM
  };
})();

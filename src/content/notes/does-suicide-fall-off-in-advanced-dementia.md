---
title: "Does suicide fall off in advanced dementia?"
tags:
  - suicide
  - dementia
  - psychiatry
  - data-analysis
  - ai-research
image: null
last_edited: 2026-12-03T12:00:00.000Z
created: 2026-12-03T12:00:00.000Z
---

Justin Garson wrote a fascinating article I saw on Hacker News about C. A. Soper's theory that much of what we call mental illness evolved as a defense against suicide ([Psychiatry May Have Suicide Backwards](https://www.reclaimyourinnerlife.com/p/psychiatry-may-have-suicide-backwards)). I was particularly intrigued by this point:

> The third concerns Alzheimer's disease and other dementias. Suicidal thinking may well rise around the time of diagnosis, as people consider the deterioration to come. But beyond a certain stage of cognitive deterioration, there should be a sharp drop-off in suicide attempts. As far as I know, this hasn't yet been tested.

It seemed well suited to being answered with public data, so I asked Opus 5.5 to investigate.

The remainder of this post is the result.

---

## Short answer

- **The rise around diagnosis is well established.** Large cohorts in the US, England, Denmark, Korea and Taiwan all find suicide and suicide attempts most likely in the first months to a year after a dementia diagnosis. The effect is strongest in people diagnosed young.
- **The later fall is real, and large.** Every study that measured stage finds suicidal behaviour concentrated in the milder stages. In 47 million US death records, people whose death certificate mentions dementia die by suicide far less often than comparable people without it: 4% to 31% of the expected number, depending on the comparison.
- **The deficit tracks markers of advanced disease.** It deepens steadily with age. It is present in nursing homes and hospices, where nearly everyone is supervised and cut off from lethal means. Its size depends on the comparison chosen, though, and one comparison shows no deficit at all among people who died at home.
- **Whether the drop is *sharp*, and at what stage, is still untested.** No study has followed suicidal behaviour against a person's *current* stage of dementia. The one study that tested a cutoff found no clear change in suicide risk at that line.
- **Suicidal thoughts don't fall the way suicidal acts do.** In community surveys and nursing-home assessments, thoughts of death persist or even rise as cognition declines. This split between thought and act is what Soper's pain-and-brain framing predicts, and it may be a better test of his theory than the drop-off itself.
- **The drop-off is not unique to Soper's theory.** Mainstream suicide research also says that losing the capacity to plan and act should reduce suicide. Confirming it means the theory survived a test it could have failed. It doesn't set the theory apart from its rivals.

## What a clean test would need

- A measure of **stage**: a cognitive test score (MMSE), a dementia rating (CDR, Clinical Dementia Rating) or level of functional dependency. Ideally it is measured close to the outcome, not only at diagnosis.
- **Suicide attempts** as well as deaths, since attempts are what the prediction names.
- A way to separate **lost capacity** from **lost opportunity**. People with advanced dementia are often supervised, live in care homes, and have no access to firearms or stockpiled medication.

No existing study meets all three. Several meet one or two.

## What has already been published

### The rise near diagnosis

| Study | Population | Finding |
|---|---|---|
| Schmutte et al. 2022, *Alzheimer's & Dementia* | 2.67 million US Medicare patients ≥65 with a new dementia diagnosis | Suicide rate 1.53× expected (95% CI 1.42–1.65) in the first year. About half of first-year suicides came in the first 90 days. 3.40× at ages 65–74, but 0.78× at 85+. |
| Alothman et al. 2022, *JAMA Neurology* | English primary care: 14,515 suicides vs 580,159 controls | No overall association (odds ratio 1.05). Odds ratio 2.47 (1.49–4.09) in the first 3 months after diagnosis, and 6.69 for people under 65 in that window. |
| Günak et al. 2021, *JAMA Psychiatry* | 147,595 US veterans | Suicide **attempts** raised after a *recent* dementia diagnosis (hazard ratio 1.44, 1.17–1.77) but not after an older one (1.14, 0.95–1.36). |
| Choi et al. 2021, *J Psychiatry Neurosci* | 36,541 Koreans with new dementia | Suicide risk 2.57× (1.49–4.44) within a year of diagnosis. |
| Liu et al. 2025, *J Affect Disord* | 266,590 Taiwanese with new dementia | Hospital admissions for suicide attempts highest in the first year after diagnosis. |
| Erlangsen et al. 2008, *Am J Geriatr Psychiatry* | All Danes ≥50 | Relative risk 8.5–10.8 at ages 50–69 after a hospital diagnosis. 26% of male and 14% of female dementia suicides came within 3 months of diagnosis, *but 38–41% came more than 3 years after.* |

The Danish result is a caution. A large share of suicides in dementia happen years after diagnosis, so time since diagnosis is only a rough stand-in for stage.

### Studies that measured stage

| Study | Stage measure | Finding |
|---|---|---|
| Hedna et al. 2024, *Int Psychogeriatr*. Swedish Dementia Registry: 59,042 people ≥75; 160 with suicidal behaviour, 29 suicides. | MMSE at registration, above 20 vs 20 or below | Milder dementia predicted more suicidal behaviour in a model that treats other deaths as competing (adjusted hazard ratio 1.53, 1.08–2.15). **In a standard survival model that ignores competing deaths, MMSE above 20 was not significantly associated.** Receiving home care roughly halved risk. |
| An et al. 2019, *Alzheimer's Res Ther*. Korean CREDOS registry: 10,169 people with MCI or dementia, 45 suicides. | CDR at registration | Suicide fell with stage (very mild 1.04× expected, mild 0.98×, moderate 0.54×), though the trend was not statistically significant. **Accidental death rose with stage:** 1.80×, 1.86×, then 3.32× at the severe stage. |
| Moon et al. 2021, *IJERPH*. Korean national insurance data: 62,282 older adults with dementia. | Dependence in daily activities; cognitive function | Suicide more common when impairment was mild than when it was severe. Residents of care facilities had about a quarter of the hazard. |
| Seyfried et al. 2011, *Alzheimer's & Dementia*. 294,952 US veterans with dementia, 241 suicides. | Years since first diagnosis; nursing-home use | 75% of suicides in the staged subgroup were in newly diagnosed patients. 2.5% of those who died by suicide had a prior nursing-home stay, vs 7.4% of the rest. |
| Ortner et al. 2021, *Front Neurol*. 157 people with advanced dementia (97% at CDR 3), reported by caregivers. | MMSE, language | 28% had expressed suicidal thoughts at some point since onset, 9% in the past month. 2 suicide attempts since onset, none in the past month. Current suicidal thoughts went with *better* cognitive scores. |

![Korean registry: suicide falls with stage while accidental death rises](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig6_credos_suicide_vs_accident_by_stage.png)

The Korean registry acts as a natural control. As dementia advances, accidental deaths go *up* and suicides go *down*. Advanced dementia does not simply lower the rate of every violent death. It lowers the kind that requires a plan.

## New analysis: 47 million US death certificates

The published studies have few suicides at the advanced end: 45 in the Korean registry, 29 in the Swedish one. To get more, I used the National Center for Health Statistics (NCHS) public-use multiple-cause-of-death files. They hold every death of a US resident, with up to 20 conditions coded from the certificate and the place of death.

- **Scope:** all 46.9 million deaths at age 50 and over, 2005 to 2023.
- **Dementia-mentioned:** a death where any coded condition was Alzheimer's disease, vascular dementia, unspecified dementia, dementia in other diseases, or frontotemporal or Lewy-body degeneration.

**Why this mostly captures late-stage dementia.** Dementia is badly under-recorded on death certificates. When it does appear, it is disproportionately the advanced cases:

- In Spain's NEDICES cohort, it appeared for 13% of people with mild dementia and 24% with moderate or severe dementia.
- In South London, it was less likely to be recorded for people with less severe impairment, and more likely for deaths in care homes.
- In the Rotterdam Study, it was four times likelier after six or more years of disease than in the first two.

A dementia mention is therefore a rough marker of someone well into the disease.

![Share of deaths mentioning dementia, by cause](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig1_dementia_share_by_cause.png)

Dementia appears on 16% of fatal falls, 9% of chokings and deaths from exposure, and 15% of natural deaths. It appears on 0.27% of suicides: 961 out of 353,572.

### The comparison

There are no population counts of living people at each dementia stage, so a true suicide rate can't be computed. Instead I asked: among people who die of a given kind of injury, how often is the death a suicide when the certificate mentions dementia? I compared that with people of the same 5-year age band, sex and year whose certificate does not mention dementia.

Comparing within injury deaths also cancels much of the under-recording problem. The certifiers are the same people (medical examiners and coroners) working from the same thin medical history, whatever the kind of injury.

![Observed vs expected suicides, by comparison cause](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig2_observed_expected_by_comparator.png)

Against every comparison cause, suicides among dementia-mentioned deaths fall far short of expected. The comparisons are not equally fair, though:

- **Falls, choking and exposure overstate the deficit.** Dementia itself raises these deaths, which inflates the expected number of suicides.
- **Homicide and fire are the fairest comparisons.** Like suicide, they are investigated by medical examiners and are not obviously driven by dementia. Against them, observed suicides are 24–31% of expected.
- **Transport understates the deficit.** People with dementia stop driving. Fatal crashes, like suicide, require someone able to act.

### The deficit deepens with age

![Observed vs expected suicides, by age at death](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig3_observed_expected_by_age.png)

This is the most informative pattern, and the most nuanced. Against accidental deaths, the deficit grows steadily with age, from 0.20× expected at 50–59 to 0.026× at 90+.

Against homicide it is absent at ages 50–69 (1.27× and 0.87×, with confidence intervals spanning 1). It then opens up sharply: 0.62× in the 70s, 0.22× in the 80s and 0.065× at 90+.

Age is not stage, and the data can't separate them. But dementia recorded at death in a 90-year-old usually reflects long, advanced disease. Meanwhile, the registry studies show suicide risk concentrated in younger, recently diagnosed patients. A pattern that looks like an inflection after 70 is what Garson's prediction would lead you to expect. It is not proof of one.

### Supervision and access to means

![Observed vs expected suicides, by place of death](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig4_observed_expected_by_place.png)

The obvious rival explanation is opportunity: no guns, no stockpiled pills, someone always watching. If that were the whole story, the deficit should shrink when people with and without dementia are compared in the same setting.

In **nursing homes and hospices** it doesn't shrink. Suicides run at roughly 0.1× expected against accidents and 0.2× against homicide.

**At home** the picture depends on the comparison: 0.08× against accidents, but 0.91× (0.84–0.99) against homicide.

The likeliest reading of the home result is that people who die at home with dementia skew earlier-stage than people who die in institutions. Some homicides of people with dementia are also committed by exhausted caregivers, which complicates that comparison. Either way, it's a real caveat: outside institutions and outside the oldest ages, the evidence for a deficit rests on the accident comparison.

Place of death is also where someone died, not where they lived.

### Other checks

![Observed vs expected suicides, by year](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig5_observed_expected_by_year.png)

- **Stable over time.** The deficit holds in every year from 2005 to 2023, at 0.06–0.11× against accidents. This was a period when recording of dementia on death certificates rose a great deal.
- **Misclassified suicides don't explain it.** Some suicides in older people get coded as deaths of "undetermined intent". Counting all of those as suicides moves the estimates to 0.12× against accidents and 0.46× against homicide. That is still a large deficit.
- **Dementia type.** Against accidents: vascular dementia 0.04×, unspecified dementia 0.07×, Alzheimer's 0.11×, Lewy-body and related 0.17×, frontotemporal 0.19× (only 7 deaths). Frontotemporal dementia, which other studies link to high early suicide risk, has the smallest deficit. That fits, though the numbers are tiny.
- **Method.** Among people 65+, those with dementia who did die by suicide used roughly the same methods as everyone else: 64% firearms vs 71%. So the deficit isn't hiding in some unusual method.

## Suicidal thoughts don't drop the way acts do

Garson's prediction concerns attempts, and the theory explains them by splitting suicide into *pain* and *brain*. That points to a further test: as cognition fails, do suicidal thoughts fade along with suicidal acts, or do the thoughts persist while the acts disappear?

![Suicidal thoughts by cognitive level](/media/notes/does-suicide-fall-off-in-advanced-dementia/fig7_ideation_by_cognition.png)

Two sources point the same way:

- **NHANES 2011–2014** (2,882 US adults 60+ who took cognitive tests and the PHQ-9 depression questionnaire). Thoughts of being better off dead *rise* as cognitive scores fall: 0.9% in the top fifth, 6.0% in the bottom fifth. Each standard deviation of lower cognition went with 2.3× the odds (1.7–3.0). Most of this runs through depression: adjusting for depressive symptoms cuts it to 1.3× (0.95–1.9). Few people in this survey have more than mild impairment.
- **US nursing-home admission assessments** (Yuan et al. 2022; 577,461 residents able to answer the question). Using their published table, the share reporting such thoughts was about 2.8% with intact cognition, 3.1% with moderate impairment and 2.1% with severe impairment.
- A 2024 meta-analysis (Desai et al.) likewise found more suicidal thoughts in moderate than in mild dementia (odds ratio 1.59).

Put that next to the near-disappearance of suicide deaths at advanced stages: thoughts fall modestly or not at all while acts collapse.

That split is what the pain-and-brain framing predicts. A theory in which advanced dementia mainly *relieves* suffering (people lose insight, so the distress goes) would predict thoughts and acts falling together.

There are two caveats:

- Only people who can still answer the question are counted, which removes the most impaired.
- Caregiver reports in advanced dementia (Ortner et al.) suggest that expressed suicidal thoughts do fade late in the disease.

## What this does and doesn't establish

**Established, with reasonable confidence:**

- Suicidal *behaviour* in dementia is concentrated early, especially around diagnosis and in younger patients.
- By the late stage it is far rarer than in otherwise similar people, while accidental death keeps rising.
- Registry cohorts with staging, 19 years of national death records, and accidental death as a control all agree on this.

**Not established:**

- **Sharpness.** "A sharp drop-off beyond a certain stage" is a claim about the *shape* of the curve, and the data can't resolve it. Registries record stage once at entry. The one formal cutoff test (MMSE 20, in Sweden) found no clear difference in suicide risk at that line. The death certificates carry no stage at all. The age pattern against homicide looks like an inflection after 70, but age is a crude proxy.
- **Attempts in advanced dementia.** Almost all the stage data are on deaths. In severe dementia, attempts may be recorded as falls, wandering or refusal to eat.
- **Capacity versus opportunity.** The nursing-home and hospice results and the Swedish home-care finding help, but none cleanly separates "can no longer form and carry out a plan" from "can no longer get to the means."

## Does it support Soper?

It supports him in the sense that the result could have gone the other way. If suicide held steady or rose into advanced dementia, the pain–brain idea would be in trouble, because the theory says suicide needs enough intellect to see death as an exit and arrange it. That is not what the data show.

But the drop-off is not a distinctive prediction. The leading theories in suicide research say a person needs both the desire and the *capability* to act: Joiner's interpersonal theory, and Klonsky and May's three-step theory with its explicit "practical capability". Dementia researchers routinely write the drop-off down as expected, citing lost insight, impaired planning and supervision. When rival theories make the same prediction, confirming it barely changes their standing relative to each other.

Soper's most distinctive claim is that the brain-type impairments are *evolved* defenses ("keepers"). Dementia can't be one: it arrives after reproductive age and shows no sign of design. So dementia tests the pain–brain account of *suicide*, which Soper shares with mainstream suicide research. It does not test the keeper hypothesis.

The split between thoughts and acts may be the more useful test. It is suggestive so far, not settled.

## The study that would settle it

The data to test this properly already exist; they just haven't been linked for this purpose.

- **Data:** US nursing-home and home-health assessments (MDS 3.0 and OASIS). These record cognition, mood and the PHQ-9 suicide question every quarter. They would be linked to Medicare claims for self-harm and to the National Death Index for suicide. Sweden's dementia registry, with its follow-up MMSE scores, is another option.
- **Model:** risk of self-harm, suicide and self-reported suicidal thoughts against the person's *current* cognitive stage, with flexible curves so a threshold can show up if there is one.
- **Control:** accidental death as a negative-control outcome. It should rise with stage.
- **Means:** separate analysis by setting (community vs facility) and by firearm access.

Garson's prediction is confirmed if suicides and self-harm show a clear inflection while suicidal thoughts decline much less. It is in trouble if only thoughts decline, or if the decline in acts is gradual and disappears once setting is taken into account.

---

## Methods

**Death certificates**
- **Source:** NCHS Multiple Cause of Death public-use files, 2005–2023 (`ftp.cdc.gov/pub/Health_Statistics/NCHS/Datasets/DVS/mortality/`).
- **Inclusion:** US residents aged ≥50 with age recorded in years. 46,918,769 deaths, 6,793,380 of them dementia-mentioned.
- **Dementia:** any record-axis condition coded F01, F02, F03, G30, G31.0, G31.1 or G31.8. Subtypes were assigned hierarchically: frontotemporal > Lewy/other degenerative > Alzheimer's > vascular > unspecified.
- **Underlying causes:**
  - suicide: X60–X84, Y87.0
  - homicide: X85–Y09, Y87.1
  - undetermined intent: Y10–Y34, Y87.2
  - unintentional injury: V01–X59, Y85–Y86. Subgroups: falls W00–W19, choking/suffocation W75–W84, drowning W65–W74, fire/heat X00–X19, exposure X30–X39, accidental poisoning X40–X49.
- **Expected counts:** indirect standardisation over year × 5-year age band (95+ grouped) × sex.
- **Confidence intervals:** Byar's approximation for a Poisson count.
- **Design:** a proportional-mortality comparison, not a rate. There is no person-time denominator and no stage variable.

**NHANES**
- **Source:** cycles 2011–12 and 2013–14, ages 60+.
- **Cognition:** mean z-score of CERAD immediate and delayed recall, animal fluency and the Digit Symbol Substitution Test.
- **Suicidal thoughts:** PHQ-9 item 9 scored 1 or higher.
- **Weights:** MEC weights halved for the pooled cycles. Confidence intervals use a design effect of 1.5 and are approximate.
- **Odds ratios:** from weighted logistic regression adjusted for age and sex, then additionally for the PHQ-8 score.

**Nursing-home figures**
- Computed from the percentages in Table 2 of Yuan et al. 2022.

**Code and data**
- [Download the scripts, aggregated counts and full outputs](/media/notes/does-suicide-fall-off-in-advanced-dementia/dementia-suicide-code-and-data.zip) (zip). `scripts/agg.py` builds the aggregated counts from the raw NCHS files; `analyze3.py`, `nhanes.py` and `figures.py` reproduce every number and chart here.

## Sources

- Alothman D et al. Risk of suicide after dementia diagnosis. *JAMA Neurology* 2022;79(11):1148–54. doi:10.1001/jamaneurol.2022.3094
- An JH et al. Risk of suicide and accidental deaths among elderly patients with cognitive impairment. *Alzheimer's Research & Therapy* 2019;11:32. doi:10.1186/s13195-019-0488-x
- Choi JW, Lee KS, Han E. Suicide risk within 1 year of dementia diagnosis in older adults. *J Psychiatry Neurosci* 2021;46(1):E119–27. doi:10.1503/jpn.190219
- Desai R et al. Suicide and dementia: a systematic review and meta-analysis of prevalence and risk factors. *Ageing Research Reviews* 2024;100:102445. doi:10.1016/j.arr.2024.102445
- Erlangsen A, Zarit SH, Conwell Y. Hospital-diagnosed dementia and suicide. *Am J Geriatr Psychiatry* 2008;16(3):220–8. doi:10.1097/JGP.0b013e3181602a12
- Garson J. Psychiatry may have suicide backwards. *Reclaim Your Inner Life*, 1 Dec 2026. https://www.reclaimyourinnerlife.com/p/psychiatry-may-have-suicide-backwards
- Günak MM et al. Risk of suicide attempt in patients with recent diagnosis of mild cognitive impairment or dementia. *JAMA Psychiatry* 2021;78(6):659–66. doi:10.1001/jamapsychiatry.2021.0150
- Hedna K, Sigström R, Johnell K, Waern M. Determinants of suicidal behavior in dementia: a Swedish national register-based study. *Int Psychogeriatr* 2024;36(5):415–26. doi:10.1017/S1041610223000583
- Liu CC et al. Suicide attempts and associated factors in patients with dementia: a 7-year population-based cohort study in Taiwan. *J Affect Disord* 2025. doi:10.1016/j.jad.2025.120415
- Moon S, Choi M, Sohn M. Suicide among older adults with dementia: effects of Korea's long-term care insurance system. *IJERPH* 2021;18(12):6582. doi:10.3390/ijerph18126582
- Ortner M et al. Suicidal ideations and behavior in patients with young and late onset dementia. *Frontiers in Neurology* 2021;12:647396. doi:10.3389/fneur.2021.647396
- Perera G et al. Reporting of clinically diagnosed dementia on death certificates. *Age and Ageing* 2016;45(5):668–73. doi:10.1093/ageing/afw077
- Romero JP et al. Under reporting of dementia deaths on death certificates (NEDICES). *J Alzheimers Dis* 2014;39(4):741–8. doi:10.3233/JAD-131622
- Schmutte T et al. Suicide risk in first year after dementia diagnosis in older adults. *Alzheimer's & Dementia* 2022;18(2):262–71. doi:10.1002/alz.12390
- Seyfried LS et al. Predictors of suicide in patients with dementia. *Alzheimer's & Dementia* 2011;7(6):567–73. doi:10.1016/j.jalz.2011.01.006
- Wolters FJ et al. Diagnostic value of death certificates for case ascertainment of dementia. *J Alzheimers Dis* 2026;110(3):1428–37. doi:10.1177/13872877261423958
- Yuan Y et al. Health profiles of older nursing home residents by suicidal ideation: a latent class analysis. *Int J Geriatr Psychiatry* 2022;37(11). doi:10.1002/gps.5829
- Data: National Center for Health Statistics, Multiple Cause of Death public-use files 2005–2023; National Health and Nutrition Examination Survey 2011–2014.

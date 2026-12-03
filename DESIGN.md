
### Step 0: Design before code

Create `DESIGN.md` **before writing any TypeScript**. Use `/plan` with your AI tool to pressure-test it (it should only ask questions). Include:

- **Output mockup:** write out, in plain text, exactly what the terminal report should look like for a small example portfolio.
- **Data file shapes:** describe in words what each input file contains.
- **Types:** describe in words the types you'll need and how they relate.
- **Your definitions:** what "overlap" and "by how much" mean in your report. Decide and explain.

### Inputs

1. **`portfolio.json`:** your positions. Each position has a ticker, whether it's a stock or an ETF, and the dollar amount invested.
2. **`etf-holdings.json`:** for each ETF ticker: the date the data is from, and a list of its holdings (company ticker and weight as a percentage).
   - For v1, enter this by hand from the fund provider's website. Top 10 holdings per ETF is fine.
   - Use made-up or real numbers. Accuracy matters less than structure right now.



# Mock output
The terminal should show percentage overlap and if information is available (optional) also provide which ticker overlaps (if an ETF is present)

i.e Input == Portfolio (VFV.TO, NVDIA, CHPS.T0) then the output would show
Portfolio Overlap of 50%, Most overlap comes from holdings in CHPS.TO which holds 2% NVDIA, VFV holds 2% Nvdia while portfolio also consists of 50% Nvdia

# Data Files
- Portfolio.json should hold all the holdings in the users current portfolio, it can be split per account if needed i.e
TSFA portfolio, FHSA, no-registerd etc 

TFSA holdings: NVIDA -# of shares, $amount of holdings, Stock or ETF

Where as ETF-holdings.json should hold information on the ETF i.e the holdings inside the ETF, but im not entirely sure.

# Types
- I believe i would need a portfolio type, a stock type and ETF type,
-   ETF will  be made up of stocks


# Definiton
- An overlap is if when comparing two or more ETF's and or Mutual funds,  they own the same undelying stocks. if you own multiple etfs that hold the same company your portfolio then becomes very concentrated in one area 





Output mockup

"Portfolio Overlap of 50%": 50% of what? 
- 50% of your whole portfolio i.e if you have 100  shares at $133 a share of Nvdia and then you hold 50 shares at $100 a share of an ETF with high exporsure of Nvdia, there is a 50% overlap in your portfolio (math could be a bit off)

Could you calculate it by hand from your example?
-
Your example has no dollar amounts. Can you get exposure percentages without them?
- yes because you only need the share amount not the cost per share

The Requirements list three features, plus coverage and a warning. Where does each one appear in your mockup?
- in the ETF holdings

Is your one sentence what the terminal actually shows, line by line?

- It was a rough draft of what could be shown


Data files

Accounts (TFSA, FHSA, non-registered) aren't in the v1 requirements. Does overlap change depending on which account a position is in?

- no as you can check the overlap IN each account so what is the overlap of stocks IN my TSFA to see if your TSFA is diversived

You list both number of shares and dollar amount. Which one is the source of truth, and what happens if they disagree?
- Number of shares is the truth as that will tell you where the overlap is

You said you're "not entirely sure" about etf-holdings.json. Inputs #2 in your Requirements describes it. What goes in one ETF's entry, and how do you find it by ticker?

-for each ETF ticker: the date the data is from, and a list of its holdings (company ticker and weight as a percentage).

What makes a file invalid?

- File can be invalid if the data provided isn't in the correct format
Types

Is "a stock" the same thing as "a position in a stock"? Which fields do stock and ETF positions share, which differ, and which field tells them apart?
"ETF is made of stocks": where do each holding's weight and the data's date go?
Which values can only be one of a few options?
Definitions

You've defined "overlap" but not "by how much". Say NVDA is 7% of ETF A and 2% of ETF B. What number does your report show?
Are mutual funds in v1?
- no

Your definition says "two or more" ETFs, but the Requirements say "each pair". Which do you mean?
- I mean a pair for now but as it grows i want to be able to look at multiple at a time

Edge case, already in your doc: NVDIA / NVIDA / Nvdia, and CHPS.T0 (zero) vs CHPS.TO. What should the tool do with these?
- These can be unions types thefore only the correct ticker can be used i.e
- type Stock = "NVDIA" |"CHPS.TO"


# Tiny Portfolio

Nvida Stock, $40
CHPS.TO $100
XEQT.TO $100


ETF-Holdings
CHPS.TO 2026-11-20 - NVDA 30%, INTC 5%, AMD 5% Other 60%
XEQT.TO 2026-11-23 -NVDA 10%, INTC 10%, AMZN 5% Other 75%




PORTFOLIO OVERLAP: 33.333% of the portfolio holds NVDA and 6.25% of INTC

ETF Pair Overlap:
Portfilio Shares an Overlap betweem INTC 15$,  and NVDA $40

Stocks you hold through CHPS.TO and XEQT.TO
NVDA is held directly but also held within CHPS.TO and XEQT.TO

Total Exposure
 33.333%  NVDA,  6.25% of INTC, 2.083 % AMZN 2.083% AMD

Other / Not listed
56.25 % of the Portfolio holdings are unlisted, 

Warnings
[]

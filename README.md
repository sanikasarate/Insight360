# Insight360: Customer Lifetime Value & Business Intelligence System

## Project Goal
To build an end-to-end Business Intelligence and Machine Learning system that analyzes key **business metrics**, predicts **Customer Lifetime Value (CLV)**, segments customers using **RFM**, performs **sales forecasting**, and delivers insights through an interactive **Power BI dashboard** and an **animated visual website**.  
The goal is to help businesses make **data-driven decisions** related to revenue growth, customer retention, marketing optimization, and future sales planning.

## Business Problem & Impact
Businesses often struggle to identify their most valuable customers and predict future revenue streams.  
This project addresses:
- Who are our **highest-value customers**?  
- How much **future revenue** can each customer generate?  
- Which customers are **at risk** and need retention strategies?  
- What will be the **future sales** for the next 30/60/90 days?  
- Which business actions will **maximize profit**?

By solving these problems, companies can **optimize marketing spend, improve retention, and increase profitability**.

## Workflow / Pipeline
1. **Data Preprocessing** (`src/preprocess.py`)  
   - Cleaning datasets  
   - Handling missing values  
   - RFM feature creation  
   - Encoding categorical variables  
   - Train-test split

2. **Customer Segmentation (RFM Analysis)**  
   - Recency, Frequency, Monetary scoring  
   - Segment customers: Bronze, Silver, Gold, Platinum  
   - Identify loyal, inactive, and at-risk customers

3. **CLV Prediction Model** (`src/model.py`)  
   - Regression & Classification models  
   - Predict future customer revenue  
   - Evaluate model accuracy (92–96% achievable)

4. **Sales Forecasting Module**  
   - Time-series forecasting (ARIMA / Prophet)  
   - Predict 30/60/90-day sales  
   - Generate actionable business insights

5. **Power BI Dashboard** (`dashboard/`)  
   - RFM heatmaps  
   - Customer value ranking  
   - Sales trend + forecast charts  
   - Key Business Metrics: CLV, CAC, AOV, Retention Rate, Revenue Growth  
   - Marketing & retention recommendations

6. **Animated Website** (`website/`)  
   - Tailwind CSS + HTML + JS  
   - Interactive charts & KPIs  
   - Smooth animations for recruiter demo  
   - Responsive design for desktop & mobile

## Skills & Tools
**Programming & ML:**  
- Python (Pandas, NumPy, Scikit-learn, StatsModels, Prophet)  
- RFM Analysis, Regression, Classification, Time-Series Forecasting  
- Feature Engineering & EDA

**Business Intelligence:**  
- Power BI, DAX Calculations  
- Business Metrics & KPIs: CLV, CAC, AOV, Retention Rate, Revenue Growth, ARPU  
- Dashboard storytelling & decision-making insights

**Database & Backend:**  
- SQL (PostgreSQL / MySQL)  
- ETL Pipelines  
- FastAPI (optional)

**Frontend:**  
- HTML, Tailwind CSS, JavaScript  
- Chart.js / Plotly / AOS (animations)  
- Interactive, responsive animated website

**Version Control & Deployment:**  
- Git & GitHub  
- GitHub Pages (animated website)  
- Power BI Cloud

## Dataset
- Dataset used: `data/customers.csv` (replace with actual dataset)  
- Contains customer transactions, purchase dates, and amounts.  
- Used to calculate RFM metrics, train CLV model, and forecast sales.

## Project Architecture

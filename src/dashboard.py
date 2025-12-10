import streamlit as st
import pandas as pd
import plotly.express as px

# Title
st.title("Insight360: Customer Lifetime Value Dashboard")

# Load dataset
data = pd.read_csv("data/customers.csv")  # Replace with your actual dataset

# --- Summary KPIs ---
st.subheader("Key Metrics")
total_revenue = data['Monetary'].sum()
avg_frequency = data['Frequency'].mean()
avg_recency = data['Recency'].mean()

col1, col2, col3 = st.columns(3)
col1.metric("Total Revenue", f"${total_revenue}")
col2.metric("Average Frequency", f"{avg_frequency:.2f}")
col3.metric("Average Recency", f"{avg_recency:.2f}")

# --- Show dataset ---
st.subheader("Customer Data")
st.dataframe(data.head())

# --- Total Revenue by Customer ---
st.subheader("Total Revenue by Customer")
fig = px.bar(data, x="CustomerID", y="Monetary", title="Revenue per Customer")
st.plotly_chart(fig)

# --- RFM Segmentation ---
st.subheader("RFM Segmentation")
st.bar_chart(data[["Recency", "Frequency", "Monetary"]].head())

# --- RFM-based Customer Segments ---
st.subheader("Customer Segments")
# Simple segmentation based on Monetary value
def segment_customer(row):
    if row['Monetary'] >= 1000:
        return "Platinum"
    elif row['Monetary'] >= 700:
        return "Gold"
    elif row['Monetary'] >= 400:
        return "Silver"
    else:
        return "Bronze"

data['Segment'] = data.apply(segment_customer, axis=1)
segment_counts = data['Segment'].value_counts()

fig2 = px.pie(values=segment_counts.values, names=segment_counts.index, title="Customer Segments")
st.plotly_chart(fig2)


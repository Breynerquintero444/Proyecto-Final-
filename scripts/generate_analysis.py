import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import mean_squared_error, accuracy_score
import datetime

# 1. Data Generation
def generate_sales_data(n_rows=1000):
    np.random.seed(42)
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=x) for x in range(365)]
    
    data = {
        'date': np.random.choice(dates, n_rows),
        'product_id': np.random.randint(1, 20, n_rows),
        'category': np.random.choice(['Electronics', 'Clothing', 'Home', 'Books', 'Toys'], n_rows),
        'price': np.random.uniform(10, 500, n_rows).round(2),
        'quantity': np.random.randint(1, 10, n_rows),
        'customer_type': np.random.choice(['Regular', 'Premium', 'New'], n_rows, p=[0.6, 0.3, 0.1])
    }
    
    df = pd.DataFrame(data)
    df['total_sales'] = df['price'] * df['quantity']
    df['day_of_week'] = pd.to_datetime(df['date']).dt.dayofweek
    df['month'] = pd.to_datetime(df['date']).dt.month
    return df

# 2. Analysis and ML
def analyze_and_train():
    print("Generating synthetic data...")
    df = generate_sales_data()
    
    # Save to CSV
    df.to_csv('sales_data.csv', index=False)
    print("Data saved to sales_data.csv")
    
    # Basic Insights
    total_sales = df['total_sales'].sum()
    avg_order_value = df['total_sales'].mean()
    top_category = df.groupby('category')['total_sales'].sum().idxmax()
    
    print(f"Total Sales: ${total_sales:,.2f}")
    print(f"Average Order Value: ${avg_order_value:,.2f}")
    print(f"Top Category: {top_category}")
    
    # Machine Learning: Predict Total Sales
    # Features: price, quantity, day_of_week, month
    X = df[['price', 'quantity', 'day_of_week', 'month']]
    y = df['total_sales']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train Model
    model = LinearRegression()
    model.fit(X_train, y_train)
    
    predictions = model.predict(X_test)
    mse = mean_squared_error(y_test, predictions)
    print(f"Linear Regression MSE: {mse:.2f}")
    
    return df

if __name__ == "__main__":
    analyze_and_train()

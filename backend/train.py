import os
import urllib.request
import zipfile
import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout, BatchNormalization
from sklearn.ensemble import RandomForestRegressor
import joblib

MODEL_DIR = './models/'
DATA_DIR = './data/'
os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)

import kagglehub

def download_and_extract_data():
    print("Downloading CMAPSS dataset via KaggleHub...")
    path = kagglehub.dataset_download("behrad3d/nasa-cmaps")
    print(f"Dataset downloaded/found at: {path}")
    
    # Copy the file to our DATA_DIR for consistency if needed, but we can just use the path
    import shutil
    source_file = os.path.join(path, "CMaps", "train_FD001.txt")
    if not os.path.exists(source_file):
        # some versions have it in the root
        source_file = os.path.join(path, "train_FD001.txt")
        
    dest_file = os.path.join(DATA_DIR, "train_FD001.txt")
    shutil.copy2(source_file, dest_file)
    print("CMAPSS dataset ready.")

def load_and_preprocess_data(seq_length=50):
    train_file = os.path.join(DATA_DIR, "train_FD001.txt")
    
    # Columns definition for CMAPSS
    columns = ['unit_number', 'time_cycles', 'op_setting_1', 'op_setting_2', 'op_setting_3']
    columns += [f'sensor_{i}' for i in range(1, 22)]
    
    df = pd.read_csv(train_file, sep='\s+', header=None, names=columns)
    
    # Calculate RUL
    rul = pd.DataFrame(df.groupby('unit_number')['time_cycles'].max()).reset_index()
    rul.columns = ['unit_number', 'max_time']
    df = df.merge(rul, on=['unit_number'], how='left')
    df['RUL'] = df['max_time'] - df['time_cycles']
    df.drop('max_time', axis=1, inplace=True)
    
    # Select our 4 primary sensors to match our streaming simulation
    # We will map: 
    # Temperature -> sensor_2 (T24)
    # Vibration -> sensor_7 (P50 proxy)
    # Pressure -> sensor_4 (Ps30)
    # RPM -> sensor_14 (Core speed)
    selected_features = ['sensor_2', 'sensor_7', 'sensor_4', 'sensor_14']
    
    # Normalize features using MinMax (mock scaling for demo)
    for col in selected_features:
        df[col] = (df[col] - df[col].min()) / (df[col].max() - df[col].min())
        
    print(f"Dataset loaded. Total rows: {len(df)}")
    
    # Generate sequences
    X, y = [], []
    for unit in df['unit_number'].unique():
        unit_data = df[df['unit_number'] == unit]
        if len(unit_data) >= seq_length:
            feature_data = unit_data[selected_features].values
            rul_data = unit_data['RUL'].values
            
            for i in range(len(feature_data) - seq_length):
                X.append(feature_data[i:i + seq_length])
                y.append(rul_data[i + seq_length - 1])
                
    X = np.array(X)
    y = np.array(y)
    
    print(f"Generated {len(X)} sequences of length {seq_length}")
    return X, y

def build_lstm(input_shape):
    model = Sequential()
    model.add(LSTM(32, return_sequences=True, input_shape=input_shape))
    model.add(BatchNormalization())
    model.add(Dropout(0.2))
    model.add(LSTM(16))
    model.add(BatchNormalization())
    model.add(Dropout(0.2))
    model.add(Dense(1)) # Output is RUL
    model.compile(optimizer='adam', loss='mse', metrics=['mae'])
    return model

def main():
    print("--- Starting Training Pipeline ---")
    download_and_extract_data()
    X_train, y_train = load_and_preprocess_data(seq_length=50)
    
    print("\n1. Training Deep Learning Model (LSTM)...")
    lstm_model = build_lstm((X_train.shape[1], X_train.shape[2]))
    lstm_model.fit(X_train, y_train, epochs=3, batch_size=64, validation_split=0.1)
    
    lstm_path = os.path.join(MODEL_DIR, "lstm_model.keras")
    lstm_model.save(lstm_path)
    print(f"LSTM Model saved to {lstm_path}")
    
    print("\n2. Training Classical ML Model (Random Forest)...")
    # RF doesn't take 3D data, reshape to 2D
    X_train_rf = X_train.reshape(X_train.shape[0], -1)
    rf_model = RandomForestRegressor(n_estimators=10, max_depth=5)
    rf_model.fit(X_train_rf, y_train)
    
    rf_path = os.path.join(MODEL_DIR, "rf_model.pkl")
    joblib.dump(rf_model, rf_path)
    print(f"Random Forest Model saved to {rf_path}")

    print("\n--- Training Complete! Models are ready to test and run. ---")

if __name__ == "__main__":
    main()

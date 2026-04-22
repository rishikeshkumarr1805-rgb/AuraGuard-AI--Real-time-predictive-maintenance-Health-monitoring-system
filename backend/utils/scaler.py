import pickle
from sklearn.preprocessing import MinMaxScaler
import os

class DataScaler:
    def __init__(self, scaler_path='./models/scaler.pkl'):
        self.scaler = MinMaxScaler()
        self.scaler_path = scaler_path
        
    def fit_transform(self, data):
        scaled = self.scaler.fit_transform(data)
        os.makedirs(os.path.dirname(self.scaler_path), exist_ok=True)
        with open(self.scaler_path, 'wb') as f:
            pickle.dump(self.scaler, f)
        return scaled
        
    def transform(self, data):
        if os.path.exists(self.scaler_path):
            with open(self.scaler_path, 'rb') as f:
                self.scaler = pickle.load(f)
        return self.scaler.transform(data)

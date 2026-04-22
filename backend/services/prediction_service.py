from ml.models import PredictiveModels

class PredictionService:
    def __init__(self):
        self.models = PredictiveModels()
        
    def get_predictions(self, sensor_sequence):
        """
        Takes a sequence of sensor data (e.g. last 50 timesteps),
        runs inference using both LSTM and RF.
        """
        # Simulated inference
        lstm_rul = 45.0 
        rf_rul = 52.0
        
        return {
            "lstm_rul": lstm_rul,
            "rf_rul": rf_rul
        }

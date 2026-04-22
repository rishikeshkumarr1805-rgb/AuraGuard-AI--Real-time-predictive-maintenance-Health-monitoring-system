import asyncio
import random
import time
from utils.risk_calculator import calculate_risk
from utils.feature_engineering import get_top_contributing_sensors

class StreamService:
    def __init__(self):
        self.window = []
        self.window_size = 50
        self.is_running = True
        self.fault_type = None
        self.reset()
        
        # Baseline stats for XAI simulation
        self.baseline_stats = {
            "temperature": {"mean": 200.0, "std": 5.0},
            "vibration": {"mean": 10.0, "std": 1.0},
            "pressure": {"mean": 150.0, "std": 3.0},
            "rpm": {"mean": 3000.0, "std": 50.0}
        }
        
    def inject_fault(self, fault_type: str):
        self.fault_type = fault_type
        
    def heal(self):
        """Clears the current fault without resetting history"""
        self.fault_type = None
        
    def reset(self):
        self.fault_type = None
        # Instantly heal the system by backfilling the sliding window with healthy data
        base_time = time.time() - self.window_size
        self.window = []
        for i in range(self.window_size):
            d = self._generate_healthy_data()
            d["timestamp"] = base_time + i
            self.window.append(d)

    def _generate_healthy_data(self):
        return {
            "timestamp": time.time(),
            "temperature": random.uniform(195, 205),
            "vibration": random.uniform(9, 11),
            "pressure": random.uniform(145, 155),
            "rpm": random.uniform(2950, 3050)
        }

    def _generate_simulated_sensor_data(self):
        # Base healthy values
        data = self._generate_healthy_data()
        
        # Inject intelligent faults
        if self.fault_type == "overheat":
            data["temperature"] += random.uniform(20, 40)
        elif self.fault_type == "vibration":
            data["vibration"] *= 2.5
        elif self.fault_type == "overpressure":
            data["pressure"] += random.uniform(30, 60)
            
        return data

    async def get_next_data_point(self):
        await asyncio.sleep(1) # Stream interval
        
        new_data = self._generate_simulated_sensor_data()
        
        # Sliding Window Logic
        self.window.append(new_data)
        if len(self.window) > self.window_size:
            self.window.pop(0)
            
        # Only predict when window is full
        prediction = None
        if len(self.window) == self.window_size:
            # Simulate Model Inference (Normally call prediction_service)
            # RUL drops drastically if fault is active
            simulated_rul = random.uniform(80, 100) if not self.fault_type else random.uniform(10, 30)
            
            risk_metrics = calculate_risk(simulated_rul)
            top_sensors = get_top_contributing_sensors(new_data, self.baseline_stats)
            
            prediction = {
                "lstm_rul": simulated_rul,
                "rf_rul": simulated_rul + random.uniform(-5, 5),
                "risk_level": risk_metrics["risk_level"],
                "health_score": risk_metrics["health_score"],
                "failure_probability": risk_metrics["failure_prob"],
                "top_contributing_sensors": top_sensors
            }
            
        return {
            "sensor_data": new_data,
            "prediction": prediction
        }

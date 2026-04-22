import pandas as pd
import numpy as np

def apply_feature_engineering(df: pd.DataFrame) -> pd.DataFrame:
    """
    Applies advanced feature engineering to sensor data to improve model accuracy.
    Includes rolling means and sensor differences.
    """
    # Assuming df has sensor columns like 'sensor_1', 'sensor_2', etc.
    sensor_cols = [col for col in df.columns if 'sensor' in col]
    
    # Calculate rolling mean for last 5 cycles
    for col in sensor_cols:
        df[f'{col}_rolling_mean_5'] = df.groupby('unit_number')[col].transform(lambda x: x.rolling(5, min_periods=1).mean())
        
    # Calculate sensor differences (current - previous)
    for col in sensor_cols:
        df[f'{col}_diff'] = df.groupby('unit_number')[col].diff().fillna(0)
        
    return df

def get_top_contributing_sensors(sensor_data: dict, baseline_stats: dict) -> list:
    """Explainable AI: Identifies which sensors deviate most from normal"""
    deviations = []
    for sensor, value in sensor_data.items():
        if sensor in baseline_stats:
            baseline = baseline_stats[sensor]['mean']
            std = baseline_stats[sensor]['std']
            z_score = abs((value - baseline) / (std + 1e-6))
            deviations.append((sensor, z_score))
            
    # Sort by highest deviation
    deviations.sort(key=lambda x: x[1], reverse=True)
    
    # Filter by threshold (Z-score > 2.0 indicates significant deviation)
    critical = [sensor for sensor, z in deviations if z > 2.0]
    
    return critical[:2] # Return top 2 if any

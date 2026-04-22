from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")

class Database:
    client: AsyncIOMotorClient = None

db = Database()

async def connect_to_mongo():
    db.client = AsyncIOMotorClient(MONGO_URI)
    
    # Initialize indexes
    database = db.client.predictive_maintenance
    await database.sensor_data.create_index("timestamp")
    
    print("Connected to MongoDB & Indexes Created")

async def close_mongo_connection():
    db.client.close()
    print("Closed MongoDB connection")

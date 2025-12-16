from motor.motor_asyncio import AsyncIOMotorClient
from app.config import get_settings
from typing import Optional

settings = get_settings()


class MongoDB:
    client: Optional[AsyncIOMotorClient] = None


db = MongoDB()


async def connect_to_mongo():
    """Connect to MongoDB"""
    try:
        db.client = AsyncIOMotorClient(
            settings.MONGODB_URL,
            serverSelectionTimeoutMS=5000
        )
        # Test the connection
        await db.client.admin.command('ping')
        print("✅ Connected to MongoDB successfully")
    except Exception as e:
        print(f"⚠️  MongoDB connection failed: {str(e)[:200]}")
        print("⚠️  App will run without database")
        db.client = None


async def close_mongo_connection():
    """Close MongoDB connection"""
    if db.client:
        db.client.close()
        print("🔌 Closed MongoDB connection")


def get_database():
    """Get database instance"""
    if db.client is None:
        raise Exception("Database not connected")
    return db.client[settings.MONGODB_DB_NAME]


def get_collection(collection_name: str):
    """Get collection from database"""
    database = get_database()
    return database[collection_name]
from django.conf import settings
from pymongo import MongoClient

def get_mongo_db():
    client = MongoClient(settings.MONGO_URI)
    return client[settings.MONGO_DB]
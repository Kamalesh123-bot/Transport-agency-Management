import os
import django
from django.db import connection

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

with connection.cursor() as cursor:
    cursor.execute("DELETE FROM django_migrations")
    print("Deleted ALL migration history.")
    
    cursor.execute("SHOW TABLES")
    tables = cursor.fetchall()
    print("Tables in database:", [t[0] for t in tables])

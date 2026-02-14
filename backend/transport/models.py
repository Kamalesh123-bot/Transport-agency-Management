from django.db import models
from django.conf import settings

class Vehicle(models.Model):
    TYPE_CHOICES = (
        ('BUS', 'Bus'),
        ('MOTO', 'Motorcycle'),
        ('TRUCK', 'Truck'),
        ('SEDAN', 'Sedan'),
    )
    name = models.CharField(max_length=100)
    vehicle_type = models.CharField(max_length=50, choices=TYPE_CHOICES)
    capacity = models.IntegerField()
    plate_number = models.CharField(max_length=20, unique=True)
    driver_name = models.CharField(max_length=100)
    image_url = models.URLField(blank=True, null=True, help_text="URL to vehicle image")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.plate_number})"

class Route(models.Model):
    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    distance_km = models.FloatField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.source} -> {self.destination}"

class Booking(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='bookings')
    vehicle = models.ForeignKey(Vehicle, on_delete=models.SET_NULL, null=True, blank=True)
    route = models.ForeignKey(Route, on_delete=models.SET_NULL, null=True, blank=True)
    travel_date = models.DateField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Booking #{self.id} by {self.user}"

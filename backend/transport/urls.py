from django.urls import path, include
from rest_framework import routers
from .views import VehicleViewSet, RouteViewSet, BookingViewSet

router = routers.DefaultRouter()
router.register(r'vehicles', VehicleViewSet)
router.register(r'routes', RouteViewSet)
router.register(r'bookings', BookingViewSet, basename='booking')

urlpatterns = [
    path('', include(router.urls)),
]

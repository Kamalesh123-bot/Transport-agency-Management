from rest_framework import serializers
from .models import Vehicle, Route, Booking

class VehicleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehicle
        fields = '__all__'

class RouteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Route
        fields = '__all__'

class BookingSerializer(serializers.ModelSerializer):
    vehicle_details = VehicleSerializer(source='vehicle', read_only=True)
    route_details = RouteSerializer(source='route', read_only=True)

    class Meta:
        model = Booking
        fields = ('id', 'user', 'vehicle', 'route', 'travel_date', 'status', 'created_at', 'vehicle_details', 'route_details')
        read_only_fields = ('user', 'status', 'created_at', 'vehicle_details', 'route_details')

    def create(self, validated_data):
        user = self.context['request'].user
        booking = Booking.objects.create(user=user, **validated_data)
        return booking

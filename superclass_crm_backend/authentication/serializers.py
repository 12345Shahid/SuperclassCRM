from rest_framework import serializers
from .models import MonitorMan

class MonitorManSerializer(serializers.ModelSerializer):
    class Meta:
        model = MonitorMan
        fields = ['id', 'username', 'email', 'bhasha', 'gopon_kotha']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = MonitorMan.objects.create_user(**validated_data)
        return user

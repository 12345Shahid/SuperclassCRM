from rest_framework import serializers
from .models import SambhavitClient, BiriyaDeal

class BiriyaDealSerializer(serializers.ModelSerializer):
    class Meta:
        model = BiriyaDeal
        fields = '__all__'

class SambhavitClientSerializer(serializers.ModelSerializer):
    deals = BiriyaDealSerializer(many=True, read_only=True)
    class Meta:
        model = SambhavitClient
        fields = '__all__'
        read_only_fields = ['monitor']

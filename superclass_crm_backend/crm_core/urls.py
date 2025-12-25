from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SambhavitClientViewSet, BiriyaDealViewSet

router = DefaultRouter()
router.register(r'monitor/clients', SambhavitClientViewSet, basename='clients')
router.register(r'monitor/deals', BiriyaDealViewSet)

urlpatterns = [
    path('', include(router.urls)),
]

from django.urls import path
from .views import ShowListAPIView, ReservaListCreateAPIView

urlpatterns = [
    path('shows/', ShowListAPIView.as_view(), name='show-list'),
    path('reservas/', ReservaListCreateAPIView.as_view(), name='reserva-list'),
]
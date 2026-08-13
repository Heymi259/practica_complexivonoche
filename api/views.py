from rest_framework import generics
from .models import Show, Reserva
from .serializers import ShowSerializer, ReservaSerializer

class ShowListAPIView(generics.ListCreateAPIView):
    queryset = Show.objects.all()
    serializer_class = ShowSerializer

class ReservaListCreateAPIView(generics.ListCreateAPIView):
    queryset = Reserva.objects.all()
    serializer_class = ReservaSerializer
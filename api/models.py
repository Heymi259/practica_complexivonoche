from django.db import models

class Show(models.Model):
    titulo_pelicula = models.CharField(max_length=120)
    sala = models.CharField(max_length=20)
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    asientos_disponibles = models.IntegerField(default=0)

    class Meta:
        db_table = 'shows'  # Nombre limpio para la tabla en español

    def __str__(self):
        return f"{self.titulo_pelicula} - {self.sala}"

class Reserva(models.Model):
    nombre_cliente = models.CharField(max_length=100)
    cantidad_asientos = models.IntegerField()
    fecha_reserva = models.DateTimeField(auto_now_add=True)
    show = models.ForeignKey(Show, on_delete=models.CASCADE, related_name='reservas')

    class Meta:
        db_table = 'reservas'

    def __str__(self):
        return f"Reserva de {self.nombre_cliente} para {self.show.titulo_pelicula}"
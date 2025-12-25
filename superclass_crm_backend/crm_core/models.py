from django.db import models
from django.conf import settings

class SambhavitClient(models.Model):
    # Lead Model
    monitor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='clients')
    naam = models.CharField(max_length=255)
    jogajog_number = models.CharField(max_length=20)
    email_thikana = models.EmailField()
    avasta = models.CharField(max_length=50, default='Notun') # New
    toiri_tarikh = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.naam

class BiriyaDeal(models.Model):
    # Deal Model
    sambhavit_client = models.ForeignKey(SambhavitClient, on_delete=models.CASCADE, related_name='deals')
    taka_poisha = models.DecimalField(max_digits=10, decimal_places=2) # Amount
    project_biboron = models.TextField() # Description
    shomoy_sima = models.DateField() # Deadline
    stage = models.CharField(max_length=50, default='Prostab') # Proposal
    
    # todo: fix later - money is important, check currency validation

    def __str__(self):
        return f"{self.project_biboron} - {self.taka_poisha}"

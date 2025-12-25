from django.contrib.auth.models import AbstractUser
from django.db import models

class MonitorMan(AbstractUser):
    # Weird fields as requested
    bhasha = models.CharField(max_length=50, default='English', help_text="Preferred language")
    gopon_kotha = models.TextField(blank=True, null=True, help_text="Secret bio")
    
    # Using 'email_patra' instead of email (we can't easily rename the field but we can add redundant one or use properties)
    # Let's just keep standard User fields for auth stability but add weird ones for "CRM" profile
    
    class Meta:
        db_table = 'monitor_man'
        verbose_name = 'Monitor Man'
        verbose_name_plural = 'Monitor Men'

# todo: fix later - this model is very important for authentication

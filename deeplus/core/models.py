# models.py
from django.db import models

class Therapy(models.Model):
    title = models.CharField(max_length=100)  # e.g. Family Therapy
    description = models.TextField()  # intro paragraph
    image = models.ImageField(upload_to='therapies/', blank=True, null=True)
    slug = models.SlugField(unique=True)  # for URL (e.g. family-therapy)

    def __str__(self):
        return self.title
# models.py
class TherapyDetail(models.Model):
    therapy = models.ForeignKey(Therapy, on_delete=models.CASCADE, related_name="details")
    title = models.CharField(max_length=200)  # e.g. "What is Filial Therapy?"
    description = models.TextField()
    image = models.ImageField(upload_to='therapy_details/', blank=True, null=True)
    reviewed_by = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return f"{self.therapy.title} - {self.title}"


from django.db import models

class ApproachForm(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=15)
    email = models.EmailField()
    therapy_days = models.PositiveIntegerField()
    family_members = models.PositiveIntegerField(null=True, blank=True)
    address = models.TextField()
    time_availability = models.CharField(max_length=100, blank=True)
    city = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
    
# core/models.py
from django.db import models

class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    mobile_no = models.CharField(max_length=30, blank=True)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} • {self.email} • {self.created_at:%Y-%m-%d %H:%M}"


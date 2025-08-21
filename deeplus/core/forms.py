from django import forms
from .models import ApproachForm

class ApproachFormModelForm(forms.ModelForm):
    class Meta:
        model = ApproachForm
        fields = [
            'first_name', 'last_name', 'mobile', 'email',
            'therapy_days', 'family_members', 'address',
            'time_availability', 'city'
        ]
        labels = {
            'first_name': 'First Name',
            'last_name': 'Last Name',
            'mobile': 'Mobile No',
            'email': 'E-Mail Id',
            'therapy_days': 'No. Of Therapy Day',
            'family_members': 'Family Members Count',
            'address': 'Address',
            'time_availability': 'Time Availability',
            'city': 'Current City'
        }


# core/forms.py
from django import forms
from .models import ContactMessage

class ContactForm(forms.ModelForm):
    class Meta:
        model = ContactMessage
        fields = ["name", "mobile_no", "email", "message"]
        widgets = {
            "name": forms.TextInput(attrs={"placeholder": "Name"}),
            "mobile_no": forms.TextInput(attrs={"placeholder": "Mobile No"}),
            "email": forms.EmailInput(attrs={"placeholder": "E-Mail"}),
            "message": forms.Textarea(attrs={"placeholder": "Message", "rows": 4}),
        }

    def clean_mobile_no(self):
        val = (self.cleaned_data.get("mobile_no") or "").strip()
        return val

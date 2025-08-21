from django.shortcuts import render

def home(request):
    return render(request, "home.html")
# views.py
from django.shortcuts import render, get_object_or_404
from .models import Therapy

def therapy_list(request):
    therapies = Therapy.objects.all()
    return render(request, 'therapy_list.html', {'therapies': therapies})

def therapy_detail(request, slug):
    therapy = get_object_or_404(Therapy, slug=slug)
    return render(request, 'therapy_detail.html', {'therapy': therapy})

# from django.shortcuts import render, redirect
# from .forms import ApproachFormModelForm

# def approach_form_view(request):
#     if request.method == "POST":
#         form = ApproachFormModelForm(request.POST)
#         if form.is_valid():
#             form.save()   # ✅ Save to database
#             return redirect('thank_you')  # redirect to thank you page or therapy list
#     else:
#         form = ApproachFormModelForm()
#     return render(request, "approach_form.html", {"form": form})


def about(request):
    return render(request, 'about.html')

from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from .models import TherapyDetail   # adjust model name if different
from .forms import ApproachFormModelForm
def approach_form_view(request, detail_id):
    detail = get_object_or_404(TherapyDetail, id=detail_id)

    if request.method == "POST":
        form = ApproachFormModelForm(request.POST)
        if form.is_valid():
            approach = form.save(commit=False)
            approach.therapy_detail = detail
            approach.save()
            # return JSON instead of redirect
            return JsonResponse({"success": True})
        else:
            return JsonResponse({"success": False, "errors": form.errors})
    else:
        form = ApproachFormModelForm()

    return render(request, "approach_form.html", {"form": form, "detail": detail})

def payment_view(request):
    sessions = request.POST.get("no_of_days") or request.GET.get("no_of_days")

    # Convert to int if needed
    try:
        sessions = int(sessions)
    except (TypeError, ValueError):
        sessions = 1  # default if not entered

    # Calculate total
    therapist_fee = 2500
    vehicle_fee = 1500
    counselling_fee = 4500
    total = therapist_fee * sessions + vehicle_fee + counselling_fee

    return render(request, "payment.html", {
        "sessions": sessions,
        "total": total,
    })

def meditation(request):
    return render(request, "meditation.html")

# core/views.py
from django.conf import settings
from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.core.mail import send_mail, EmailMessage
from .forms import ContactForm

def contact_view(request):
    form = ContactForm(request.POST or None)
    if request.method == "POST":
        if form.is_valid():
            obj = form.save()

            # build email to site owner
            subject = f"[DEE PLUS] New contact from {obj.name}"
            body = (
                f"Name   : {obj.name}\n"
                f"Mobile : {obj.mobile_no}\n"
                f"Email  : {obj.email}\n\n"
                f"Message:\n{obj.message}\n"
            )
            # send
            try:
                email = EmailMessage(
                    subject=subject,
                    body=body,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    to=[settings.CONTACT_TO_EMAIL or settings.DEFAULT_FROM_EMAIL],
                    reply_to=[obj.email],
                )
                email.send(fail_silently=True)
            except Exception:
                pass

            # AJAX: return JSON so JS can alert without full reload
            if request.headers.get("x-requested-with") == "XMLHttpRequest":
                return JsonResponse({"ok": True, "msg": "Thanks! We’ve received your message."})

            # non-JS fallback
            return redirect("contact")  # reload clears form

        # invalid
        if request.headers.get("x-requested-with") == "XMLHttpRequest":
            return JsonResponse({"ok": False, "errors": form.errors}, status=400)

    return render(request, "contact.html", {"form": form})

def trial_page(request):
   
    return render(request, "trial.html")


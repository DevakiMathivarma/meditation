from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
     path('therapies/', views.therapy_list, name='therapy_list'),
    path('therapy/<slug:slug>/', views.therapy_detail, name='therapy_detail'),
    path('approach-form/<int:detail_id>/', views.approach_form_view, name='approach_form'),
    path('about/', views.about, name='about'),
    path("payment/", views.payment_view, name="payment"),
     path("meditation/", views.meditation, name="meditation"),
     path("contact/", views.contact_view, name="contact"),
     path("trial/", views.trial_page, name="trial"),
]

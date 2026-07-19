from django.shortcuts import render

def index(request):
    return render(request, 'pages/index.html')

def about(request):
    return render(request, 'pages/about.html')

def services(request):
    return render(request, 'pages/services.html')

def cases(request):
    return render(request, 'pages/cases.html')

def technology(request):
    return render(request, 'pages/technology.html')

def contacts(request):
    return render(request, 'pages/contacts.html')
# Create your views here.

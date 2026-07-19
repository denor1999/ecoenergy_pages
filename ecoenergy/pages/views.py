from django.shortcuts import render

def index(request):
    return render(request, 'index.html')

def about(request):
    return render(request, 'about.html')

def services(request):
    return render(request, 'services.html')

def cases(request):
    return render(request, 'cases.html')

def technology(request):
    return render(request, 'technology.html')

def contacts(request):
    return render(request, 'contacts.html')
# Create your views here.

from inertia import render

def home(request):
    return render(
        request, 'Home',  # Name of the Inertia component
    )
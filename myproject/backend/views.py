from django.http import JsonResponse
import json
import os

def products(request):
    # Get the directory of the current Django project
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    file_path = os.path.join(base_dir, 'backend', 'data', 'available-products.json')

    with open(file_path, 'r') as file:
        data = json.load(file)
    return JsonResponse(data, safe=False)

from django import template
from django.utils.html import escapejs

register = template.Library()

@register.filter
def escape_json(value):
    return escapejs(value)
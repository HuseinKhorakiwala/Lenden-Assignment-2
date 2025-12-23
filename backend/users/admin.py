from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        ("Account Balance", {"fields": ("balance",)}),
    )

    list_display = ("username", "email", "balance", "is_staff", "is_superuser")

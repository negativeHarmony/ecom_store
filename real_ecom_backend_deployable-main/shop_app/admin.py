from django.contrib import admin
from .models import Order, OrderItem, CheckoutSession, Category, Product, Banner

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "status", "total_amount", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("id", "user__username", "payment_reference")


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ("id", "order", "product", "quantity", "unit_price")
    search_fields = ("order__id", "product__name")


@admin.register(CheckoutSession)
class CheckoutSessionAdmin(admin.ModelAdmin):
    list_display = ("checkout_id", "client_reference_id", "status", "amount_cents", "currency", "created_at")
    search_fields = ("checkout_id", "client_reference_id")


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "category", "price", "is_sale")
    list_filter = ("category", "is_sale")
    search_fields = ("name", "brand")
from .models import Cart, CartItem
# Register remaining models
admin.site.register(Cart)
admin.site.register(CartItem)

@admin.register(Banner)
class BannerAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "is_active", "sort_order", "created_at")
    list_filter = ("is_active",)
    search_fields = ("title",)
from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Product, Cart, CartItem, Order, OrderItem, Category, Banner

class productSerializer(serializers.ModelSerializer):
    category = serializers.CharField(source='category.slug', read_only=True)
    class Meta:
        model = Product
        fields = ["id", "name", "slug", "image", "description", "category", "price", "brand", "is_sale", "sale_price"]
        

class ProductDetailSerilaizer(serializers.ModelSerializer):
    similar_products = serializers.SerializerMethodField()
    category = serializers.CharField(source='category.slug', read_only=True)
    class Meta:
        model = Product
        fields = ["id", "name", "slug", "image", "description", "category", "price", "brand", "similar_products", "is_sale", "sale_price"]
    
    def get_similar_products(self, prod):
        similar_products = Product.objects.filter(category=prod.category).exclude(id=prod.id)
        serializer = productSerializer(similar_products, many=True)
        return serializer.data

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    class Meta:
        model = get_user_model()
        fields = [
            'username', 'email', 'password', 'first_name', 'last_name',
            'city', 'state', 'address', 'phone'
        ]

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = get_user_model().objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user


class BannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Banner
        fields = ["id", "title", "subtitle", "image", "cta_text", "cta_link"]
    

class CartItemSerializer(serializers.ModelSerializer):
    product = productSerializer(read_only=True)
    total = serializers.SerializerMethodField()
    #used for cart page 
    class Meta:
        model = CartItem
        fields = ["id", "quantity", "product", "total"]
        
    def get_total(self, cartitem):
        unit_price = cartitem.product.sale_price if getattr(cartitem.product, 'is_sale', False) and cartitem.product.sale_price is not None else cartitem.product.price
        return unit_price * cartitem.quantity

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    cart_total = serializers.SerializerMethodField()
    number_of_items = serializers.SerializerMethodField()
    class Meta:
        model = Cart
        fields = ["id", "cart_code", "items", "cart_total", "created_at", "modified_at", "number_of_items"]
        
    def get_cart_total(self, cart):
        items = cart.items.all()
        cart_total = sum([item.product.price * item.quantity for item in items])
        return cart_total
    
    def get_number_of_items(self, cart):
        items = cart.items.all()
        item_count = sum([item.quantity for item in items])
        return item_count
        
class CartItemCountSerializer(serializers.ModelSerializer):
    num_of_items = serializers.SerializerMethodField()
    class Meta:
        model = Cart
        fields = ["id", "cart_code", "num_of_items"]
        
    def get_num_of_items(self, cart):
        # Use cart.items.all() to get the QuerySet of items to iterate over
        return sum(item.quantity for item in cart.items.all())
        

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "city",
            "state",
            "address",
            "phone",
        ]


class UserProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = [
            "email",
            "first_name",
            "last_name",
            "city",
            "state",
            "address",
            "phone",
        ]


class OrderItemSerializer(serializers.ModelSerializer):
    product = productSerializer(read_only=True)
    class Meta:
        model = OrderItem
        fields = ["id", "product", "quantity", "unit_price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    class Meta:
        model = Order
        fields = [
            "id",
            "status",
            "total_amount",
            "payment_reference",
            "created_at",
            "items",
        ]
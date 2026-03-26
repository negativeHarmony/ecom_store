from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .serializers import (
    productSerializer,
    ProductDetailSerilaizer,
    CartItemSerializer,
    CartItemCountSerializer,
    CartSerializer,
    UserProfileSerializer,
    OrderSerializer,
    CategorySerializer,
    BannerSerializer,
    UserProfileUpdateSerializer,
    RegisterSerializer,
)
from rest_framework import status
from .models import Product, Cart, CartItem, Order, OrderItem, CheckoutSession, Category, Banner
from django.db import transaction
from django.views.decorators.csrf import csrf_exempt
from django.conf import settings
from django.utils.crypto import constant_time_compare
import hmac
import hashlib
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from django.db.models import Q
import requests
import json
# Create your views here.

@api_view(['GET'])
def products(request):
    products = Product.objects.all()
    serializer = productSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def category_products(request, slug):
    slug = (slug or '').strip().lower()
    try:
        cat = Category.objects.get(slug=slug)
    except Category.DoesNotExist:
        return Response({"products": [], "category": slug, "count": 0})
    items = Product.objects.filter(category=cat)
    serializer = productSerializer(items, many=True)
    return Response({"products": serializer.data, "category": slug, "count": len(serializer.data)})


@api_view(['GET'])
def list_categories(request):
    cats = Category.objects.order_by('name')
    serializer = CategorySerializer(cats, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def search(request):
    query = (request.query_params.get('q') or request.query_params.get('query') or '').strip()
    limit = int(request.query_params.get('limit') or 20)
    if not query:
        return Response({"products": [], "suggestions": []})

    # Search in name, brand, description
    base_qs = Product.objects.filter(
        Q(name__icontains=query) | Q(brand__icontains=query) | Q(description__icontains=query)
    )
    products = base_qs[:limit]
    serializer = productSerializer(products, many=True)

    # Suggestions: distinct product names containing the term (limit 8)
    name_suggestions = list(
        base_qs.order_by('name').values_list('name', flat=True).distinct()[:8]
    )
    return Response({
        "products": serializer.data,
        "suggestions": name_suggestions,
    })


@api_view(['GET'])
def cart_recommendations(request):
    cart_code = request.query_params.get('cart_code')
    if not cart_code:
        return Response({"products": []}, status=status.HTTP_400_BAD_REQUEST)
    try:
        cart = Cart.objects.select_related('user').prefetch_related('items__product__category').get(cart_code=cart_code)
    except Cart.DoesNotExist:
        return Response({"products": []})

    item_qs = cart.items.all()
    product_ids_in_cart = list(item_qs.values_list('product_id', flat=True))
    category_ids = list(item_qs.values_list('product__category_id', flat=True))
    if not category_ids:
        return Response({"products": []})

    recs = Product.objects.filter(category_id__in=category_ids).exclude(id__in=product_ids_in_cart)[:12]
    serializer = productSerializer(recs, many=True)
    return Response({"products": serializer.data})


@api_view(['GET'])
def banners(request):
    qs = Banner.objects.filter(is_active=True)
    serializer = BannerSerializer(qs, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def product_detail(request, slug):
    selected_product = Product.objects.get(slug=slug)
    serializer = ProductDetailSerilaizer(selected_product)
    return Response(serializer.data)

@api_view(['POST'])
def add_item(request):
    cart_code = request.data.get("cart_code")
    product_id = request.data.get("product_id")

    if not cart_code or not product_id:
        return Response({"error": "cart_code and product_id are required."}, status=status.HTTP_400_BAD_REQUEST)

    try:
        product = Product.objects.get(id=product_id)
    except Product.DoesNotExist:
        return Response({"error": "Product not found."}, status=status.HTTP_404_NOT_FOUND)

    cart, _ = Cart.objects.get_or_create(cart_code=cart_code)

    cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)

    if not created:
        cart_item.quantity += 1
    else:
        cart_item.quantity = 1
    cart_item.save()
    
    
    return Response(f"successfully added {cart_item.product}", status=status.HTTP_200_OK)

@api_view(['GET'])
def get_cart_count(request):
    cart_code = request.query_params.get("cart_code")
    # Gracefully handle missing or paid carts (e.g., after successful checkout)
    cart = Cart.objects.filter(cart_code=cart_code).first()
    if not cart or cart.paid:
        return Response({
            "id": None,
            "cart_code": cart_code,
            "num_of_items": 0,
        })
    serializer = CartItemCountSerializer(cart)
    return Response(serializer.data)

@api_view(['GET'])
def get_cart(request):
    cart_code = request.query_params.get("cart_code")
    # Filter by unique key only; set paid in defaults to avoid unique constraint errors
    cart, _ = Cart.objects.get_or_create(cart_code=cart_code, defaults={"paid": False})
    serializer = CartSerializer(cart)
    return Response(serializer.data)

@api_view(['DELETE'])
def remove_item(request):
    item_id = request.query_params.get("item_id")
    try:
        item = CartItem.objects.get(pk=item_id)
    except CartItem.DoesNotExist:
        return Response({"error": "Item not found in cart."}, status=status.HTTP_404_NOT_FOUND)
    item_name = item.product.name
    item.delete()
    return Response(f"Successfully deleted {item_name}")
    
    
@api_view(['PATCH'])
def update_CartItem(request):
    item_id = request.data.get("item_id")
    usage = request.data.get("usage")
    if not (usage and item_id):
        return Response(f"no item or usage submitted. Item and Usage returned the following: {item_id} {usage}", status=status.HTTP_404_NOT_FOUND)
    try:
        item_to_update = CartItem.objects.get(pk=item_id)
    except CartItem.DoesNotExist:
        return Response("Item not found", status=status.HTTP_404_NOT_FOUND)
    if usage == "add":
        item_to_update.quantity += 1
        item_to_update.save()
        return Response(f"succesfully updated the item {item_to_update.product.name}", status=status.HTTP_200_OK)
    elif usage == "minus":
        if item_to_update.quantity <= 1:
            product_name = item_to_update.product.name
            item_to_update.delete()
            return Response(f"Removed {product_name} from cart", status=status.HTTP_200_OK)    
        else:
            item_to_update.quantity -= 1
            item_to_update.save()
            return Response(f"Successfully patched the item {item_to_update.product.name}", status=status.HTTP_200_OK)
    else:
        return Response(f"Invalid usage value", status=status.HTTP_400_BAD_REQUEST)        
@api_view(['DELETE'])
def clear_cart(request):
    cart_id = request.data.get("cart_id")
    if not cart_id:
        return Response({"error": "cart_id was not found in the request"}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        cart = Cart.objects.get(pk=cart_id)
        # This is much more efficient. It deletes all items in a single DB query.
        cart.items.all().delete()
        return Response({"message": "Cart has been cleared successfully."}, status=status.HTTP_200_OK)
    except Cart.DoesNotExist:
        return Response({"error": "Cart not found."}, status=status.HTTP_404_NOT_FOUND)
        

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_username(request):
    user = request.user
    return Response({"username": user.username})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def pay_now(request): #cart_id is passed in request to create cart
    try:
        yoco_url = "https://payments.yoco.com/api/checkouts"
        bearer = settings.YOCO_SECRET_KEY
        headers = {
            "Authorization": f"Bearer {bearer}",
            "Content-Type": "application/json"
        }
        cart_id = request.data.get("cart_id")
        if not cart_id:
            return Response({"error": "cart_id is required"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            cart = Cart.objects.prefetch_related("items__product").get(pk=cart_id)
        except Cart.DoesNotExist:
            return Response({"error": "Cart not found"}, status=status.HTTP_404_NOT_FOUND)

        amount_cents = int(sum([item.product.price * item.quantity for item in cart.items.all()]) * 100)
        # Collect contact/shipping
        contact_email = request.data.get('contact_email')
        contact_phone = request.data.get('contact_phone')
        shipping_first_name = request.data.get('shipping_first_name')
        shipping_last_name = request.data.get('shipping_last_name')
        shipping_address = request.data.get('shipping_address')
        shipping_city = request.data.get('shipping_city')
        shipping_state = request.data.get('shipping_state')
        shipping_postal_code = request.data.get('shipping_postal_code')

        user = request.user if request.user and request.user.is_authenticated else None
        if user:
            contact_email = contact_email or getattr(user, 'email', None)
            contact_phone = contact_phone or getattr(user, 'phone', None)
            shipping_address = shipping_address or getattr(user, 'address', None)
            shipping_city = shipping_city or getattr(user, 'city', None)
            shipping_state = shipping_state or getattr(user, 'state', None)

        required = [contact_email, shipping_first_name, shipping_last_name, shipping_address, shipping_city, shipping_postal_code]
        if not all(required):
            return Response({"error": "Missing required contact/shipping fields"}, status=status.HTTP_400_BAD_REQUEST)

        success_url = f"{settings.YOCO_SUCCESS_URL}?paid=1&cart_code={cart.cart_code}"
        data = {
            "amount": amount_cents,
            "currency": "ZAR",
            "successUrl": success_url,
            "cancelUrl": settings.YOCO_CANCEL_URL,
            "clientReferenceId": str(cart.cart_code),
            "metadata": {
                "cart_code": cart.cart_code,
                "user_id": request.user.id if request.user and request.user.is_authenticated else None,
                "contact_email": contact_email,
                "contact_phone": contact_phone,
                "shipping_first_name": shipping_first_name,
                "shipping_last_name": shipping_last_name,
                "shipping_address": shipping_address,
                "shipping_city": shipping_city,
                "shipping_state": shipping_state,
                "shipping_postal_code": shipping_postal_code,
            }
        }
        response = requests.post(yoco_url, headers=headers, data=json.dumps(data))

        #check if the request was successfull
        if response.status_code == 200:
            data = response.json()
            #access the redirect url
            yoco_redirect_url = data['redirectUrl']
            # store checkout session mapping
            CheckoutSession.objects.update_or_create(
                checkout_id=data.get('id'),
                defaults={
                    'client_reference_id': data.get('clientReferenceId'),
                    'cart': cart,
                    'user': request.user if request.user.is_authenticated else None,
                    'amount_cents': amount_cents,
                    'currency': 'ZAR',
                    'status': data.get('status', 'created')
                }
            )
            #return reponse with yoco redirect url
            return Response({"yoco_redirect_url": yoco_redirect_url})
        else:
            return Response({"error": "yoco api call failed"})
    except Exception as e:
        return Response({"error2": str(e)})
    

@api_view(["GET", "PATCH"])
@permission_classes([IsAuthenticated])
def profile(request):
    if request.method == "GET":
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data)
    serializer = UserProfileUpdateSerializer(request.user, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(UserProfileSerializer(request.user).data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def confirm_order(request):
    """
    Temporary order confirmation endpoint (stand-in for a webhook).
    Expects: { "cart_code": string, "payment_reference": string (optional) }
    Creates an Order and OrderItems from the unpaid cart, marks cart as paid.
    """
    cart_code = request.data.get("cart_code")
    payment_reference = request.data.get("payment_reference")

    if not cart_code:
        return Response({"error": "cart_code is required"}, status=status.HTTP_400_BAD_REQUEST)

    try:
        cart = Cart.objects.select_related("user").prefetch_related("items__product").get(cart_code=cart_code, paid=False)
    except Cart.DoesNotExist:
        return Response({"error": "Cart not found or already paid"}, status=status.HTTP_404_NOT_FOUND)

    if cart.items.count() == 0:
        return Response({"error": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)

    with transaction.atomic():
        items = list(cart.items.all())
        total_amount = sum([item.product.price * item.quantity for item in items])

        order = Order.objects.create(
            user=request.user,
            cart=cart,
            status="PAID",
            total_amount=total_amount,
            payment_reference=payment_reference,
        )

        order_items = []
        for ci in items:
            order_items.append(OrderItem(
                order=order,
                product=ci.product,
                quantity=ci.quantity,
                unit_price=ci.product.price,
            ))
        OrderItem.objects.bulk_create(order_items)

        cart.paid = True
        cart.user = cart.user or request.user
        cart.save(update_fields=["paid", "user", "modified_at"])

    serializer = OrderSerializer(order)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@csrf_exempt
@api_view(["POST"])  # DRF still handles JSON parsing; CSRF exempted
def yoco_webhook(request):
    """
    Handle Yoco webhook events.
    Docs: [Create Checkout and Webhooks](https://developer.yoco.com/checkout-api-reference/)
    We expect JSON body with fields like: id, status, amount, currency, paymentId, clientReferenceId, metadata.
    Signature verification: if Yoco sends a signature header (e.g., X-Yoco-Signature), verify using YOCO_WEBHOOK_SECRET.
    """
    try:
        payload = request.body
        signature_header = request.headers.get('X-Yoco-Signature')
        webhook_secret = getattr(settings, 'YOCO_WEBHOOK_SECRET', '')

        if webhook_secret and signature_header:
            digest = hmac.new(webhook_secret.encode('utf-8'), msg=payload, digestmod=hashlib.sha256).hexdigest()
            if not constant_time_compare(digest, signature_header):
                return Response({"error": "Invalid signature"}, status=status.HTTP_400_BAD_REQUEST)

        event = json.loads(payload.decode('utf-8'))
        data = event.get('payload') or event  # Yoco may nest details under payload
        event_type = event.get('type')  # e.g., payment.succeeded
        # Prefer checkoutId from metadata to reconcile with our stored CheckoutSession
        checkout_id = (
            (data.get('metadata') or {}).get('checkoutId')
            or data.get('checkoutId')
            or event.get('checkoutId')
            or data.get('id')  # beware: may be event id in some payloads
        )
        status_str = data.get('status') or event.get('status')
        client_ref = (
            data.get('clientReferenceId')
            or (data.get('metadata') or {}).get('cart_code')
        )

        # Update session record
        session = None
        if checkout_id:
            session, _ = CheckoutSession.objects.update_or_create(
                checkout_id=checkout_id,
                defaults={
                    'client_reference_id': client_ref,
                    'status': status_str or 'unknown',
                    'amount_cents': event.get('amount') or 0,
                    'currency': event.get('currency') or 'ZAR',
                }
            )

        # If completed, create Order from cart
        is_success = False
        if event_type in ('payment.succeeded', 'checkout.completed'):
            is_success = True
        elif (status_str or '').lower() in ('completed', 'succeeded', 'processing', 'paid'):
            is_success = True

        if is_success:
            cart = None
            if client_ref:
                try:
                    cart = Cart.objects.prefetch_related('items__product').get(cart_code=client_ref)
                except Cart.DoesNotExist:
                    pass
            # Fallback: resolve cart from stored checkout session
            if not cart and session and session.cart_id:
                try:
                    cart = Cart.objects.prefetch_related('items__product').get(pk=session.cart_id)
                except Cart.DoesNotExist:
                    cart = None
            if cart and not cart.paid and cart.items.exists():
                with transaction.atomic():
                    items = list(cart.items.all())
                    total_amount = sum([i.product.price * i.quantity for i in items])
                    # Resolve user from session, cart, or metadata
                    user_obj = None
                    if session and session.user:
                        user_obj = session.user
                    elif cart and cart.user:
                        user_obj = cart.user
                    else:
                        meta = event.get('metadata') or {}
                        uid = meta.get('user_id')
                        if uid:
                            try:
                                user_obj = get_user_model().objects.get(pk=uid)
                            except get_user_model().DoesNotExist:
                                user_obj = None

                    order = Order.objects.create(
                        user=user_obj,
                        cart=cart,
                        status="PAID",
                        total_amount=total_amount,
                        payment_reference=event.get('paymentId'),
                    )
                    OrderItem.objects.bulk_create([
                        OrderItem(order=order, product=i.product, quantity=i.quantity, unit_price=i.product.price)
                        for i in items
                    ])
                    cart.paid = True
                    if session and session.user and not cart.user:
                        cart.user = session.user
                    cart.save(update_fields=["paid", "user", "modified_at"])

        return Response({"status": "ok"})
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({"id": user.id, "username": user.username, "email": user.email}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_orders(request):
    orders = Order.objects.filter(user=request.user).order_by('-created_at')
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)
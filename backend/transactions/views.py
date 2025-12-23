
from django.views.decorators.csrf import ensure_csrf_cookie
from django.http import JsonResponse

from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator


from users.models import User
from .models import Transaction
from .serializers import TransactionSerializer

@method_decorator(csrf_exempt, name='dispatch')
class TransferView(APIView):
    permission_classes = []

   


    @transaction.atomic
    def post(self, request):
        sender = request.user
        receiver_id = request.data.get('receiver_id')
        amount = request.data.get('amount')

        if not receiver_id or not amount:
            return Response(
                {"error": "receiver_id and amount are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            amount = Decimal(amount)
        except:
            return Response(
                {"error": "Invalid amount"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if amount <= 0:
            return Response(
                {"error": "Amount must be positive"},
                status=status.HTTP_400_BAD_REQUEST
            )

        receiver = get_object_or_404(User, id=receiver_id)

        if sender.balance < amount:
            return Response(
                {"error": "Insufficient balance"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # ---- ATOMIC TRANSACTION ----
        sender.balance -= amount
        receiver.balance += amount

        sender.save()
        receiver.save()

        transaction_record = Transaction.objects.create(
            sender=sender,
            receiver=receiver,
            amount=amount,
            success=True
        )
        # ----------------------------

        return Response(
            {
                "message": "Transfer successful",
                "transaction": TransactionSerializer(transaction_record).data,
                "new_balance": sender.balance
            },
            status=status.HTTP_200_OK
        )

@method_decorator(csrf_exempt, name='dispatch')
class TransactionHistoryView(APIView):
    permission_classes = []

    def get(self, request):
        user = request.user

        transactions = (
            Transaction.objects.filter(sender=user)
            | Transaction.objects.filter(receiver=user)
        ).order_by('-timestamp')

        serializer = TransactionSerializer(transactions, many=True)
        return Response(serializer.data)

@ensure_csrf_cookie
def csrf_token(request):
    return JsonResponse({"detail": "CSRF cookie set"})

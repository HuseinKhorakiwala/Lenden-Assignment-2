from .views import transfer_funds

urlpatterns = [
    path("transfer/", transfer_funds),
    path("history/", TransactionHistoryView.as_view()),
]

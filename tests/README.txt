Optional developer tests (NOT needed to build the APK).
Run:  cd www && python3 -m http.server 8765   then   python3 tests/accounting_e2e.py
Needs: python3, playwright (chromium).
Checks balances, project profit = received - expenses - labour, statements not counted until collected, salary/advance logic.

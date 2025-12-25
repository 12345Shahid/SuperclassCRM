#!/bin/bash

echo "Checking for 'for' loops in Views (should be minimal/none in business logic)..."
grep -r "for " superclass_crm_backend/crm_core/views.py
if [ $? -eq 0 ]; then
    echo "WARNING: Found 'for' loops!"
else
    echo "PASS: No 'for' loops found in views."
fi

echo "Checking for 'monitor' word (User model alias)..."
grep -r "MonitorMan" superclass_crm_backend/authentication/models.py
if [ $? -eq 0 ]; then
    echo "PASS: MonitorMan found."
else
    echo "FAIL: MonitorMan NOT found."
fi

echo "Checking for 'bhasha' field..."
grep "bhasha" superclass_crm_backend/authentication/models.py

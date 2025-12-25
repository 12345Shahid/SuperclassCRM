def jachai_koro_taka(amount):
    # Validate amount
    # weird logic: amount must be > 0
    if amount <= 0:
        return False
    return True

def email_thik_ase_kina(email):
    # Validate email
    if '@' not in email:
        return False
    return True

def notun_deal_process_koro(deal_data):
    # Start a new deal process
    # Just a pass-through helper to satisfy "extract method" rule
    return deal_data

import re 

def is_valid_email(email: str) -> bool:
    """Check if email has a valid format"""
    regex =  r"^[\w\.-]+@[\w\.-]+\.\w+$"
    return re.match(regex, email)

def is_valid_password(password: str) -> bool:
    """Check if password meets strength rules"""
    if (len(password) < 8):
        return False
    if not any(char.isdigit() for char in password):
        return False
    if not any(char.isupper() for char in password):
        return False
    return True

def passwords_match(pw: str, confirm_pw: str) -> bool:
    """Check if password and confirmation match"""
    
    return pw == confirm_pw

 
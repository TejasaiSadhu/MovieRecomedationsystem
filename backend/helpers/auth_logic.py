import os
import json
from helpers.utils import is_valid_email, hash_password, verify_password

# Absolute path to backend folder
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
USERS_FILE = os.path.join(BASE_DIR, "users.json")


def load_users():
    # If file doesn't exist, return empty list
    if not os.path.exists(USERS_FILE):
        return []

    # If file exists but is empty
    if os.stat(USERS_FILE).st_size == 0:
        return []

    with open(USERS_FILE, "r") as f:
        return json.load(f)


def save_users(users):
    print("SAVING USERS TO FILE:", USERS_FILE)
    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=2)


def register_user(data):
    print("REGISTER API HIT:", data)

    # frontend sends `name`, not `fullName`
    full_name = data.get("name") or data.get("fullName") or data.get("full_name")
    email = data.get("email", "").lower().strip()
    password = data.get("password")

    if not full_name or not email or not password:
        return {"success": False, "message": "All fields are required"}

    if not is_valid_email(email):
        return {"success": False, "message": "Invalid email format"}

    users = load_users()
    print("USERS BEFORE REGISTER:", users)

    if any(u["email"] == email for u in users):
        return {"success": False, "message": "User already exists"}

    users.append({
        "full_name": full_name.strip().title(),
        "email": email,
        "password": hash_password(password)
    })

    print("USERS AFTER REGISTER:", users)
    save_users(users)

    return {"success": True, "message": "Registration successful"}

def login_user(data):
    print("LOGIN API HIT:", data)

    email = data.get("email", "").lower().strip()
    password = data.get("password")

    if not email or not password:
        return {"success": False, "message": "Email and password are required"}

    users = load_users()
    print("USERS LOADED FOR LOGIN:", users)

    user = next((u for u in users if u["email"] == email), None)

    if not user:
        return {"success": False, "message": "User not found"}

    if not verify_password(password, user["password"]):
        return {"success": False, "message": "Invalid password"}

    return {
        "success": True,
        "message": "Login successful",
        "user": {
            "email": user["email"],
            "full_name": user["full_name"]
        }
    }

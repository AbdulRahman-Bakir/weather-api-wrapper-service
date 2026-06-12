from functools import wraps

from flask import session, redirect, url_for, jsonify


def api_login_required(view_func):
    @wraps(view_func)
    def wrapper(*args, **kargs):
        if "user_id" not in session:
            return jsonify({"error":"Authentication required"}), 401
        return view_func(*args, **kargs)
    return wrapper

def page_login_required(view_func):
    @wraps(view_func)
    def wrapper(*args, **kargs):
        if "user_id" not in session:
            return redirect(url_for("auth.render_login_page"))
        return view_func(*args, **kargs)
    return wrapper


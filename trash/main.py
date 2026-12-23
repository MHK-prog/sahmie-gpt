def analyze_quota_pace(remaining_pct: float, remaining_days: int, total_days: int = 7) -> dict:
    """
    بررسی وضعیت مصرف سهمیه و محاسبه آهنگ مصرف روزانه.
    """
    # مدیریت حالت‌های مرزی (جلوگیری از تقسیم بر صفر)
    if remaining_days <= 0:
        return {
            "daily_burn_rate": None,
            "allowed_daily_rate": 0.0,
            "is_on_track": remaining_pct >= 0,
            "status": "دوره به پایان رسیده است"
        }

    used_days = total_days - remaining_days
    used_pct = 100.0 - remaining_pct

    # اگر روز اوله و هنوز روزی نگذشته
    daily_burn_rate = (used_pct / used_days) if used_days > 0 else 0.0
    allowed_daily_rate = remaining_pct / remaining_days

    # اگر آهنگ مصرف فعلی کمتر یا مساوی با سهمیه مجاز در روز باشه، وضعیت سبزه
    is_on_track = daily_burn_rate <= allowed_daily_rate

    return {
        "daily_burn_rate": round(daily_burn_rate, 2),
        "allowed_daily_rate": round(allowed_daily_rate, 2),
        "is_on_track": is_on_track
    }

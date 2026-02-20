from fastapi import APIRouter

router = APIRouter(prefix="/api/users", tags=["users"])

# /api/usersにGETリクエストが来た場合の処理
@router.get("/")
def read_users():
    return [
        {"id": 1, "name": "Taro"},
        {"id": 2, "name": "Hanako"},
    ]

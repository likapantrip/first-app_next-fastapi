from fastapi import APIRouter

router = APIRouter(prefix="/api/health", tags=["health"])

# /api/healthにGETリクエストが来た場合の処理
@router.get("/")
def read_health():
    return {"status": "OK"}

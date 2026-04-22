from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from services.stream_service import StreamService
from pydantic import BaseModel

router = APIRouter()
stream_service = StreamService()

class FaultRequest(BaseModel):
    fault_type: str

@router.post("/train")
async def train_models():
    # Trigger model training pipeline
    return {"message": "Model training initiated"}

@router.post("/inject-fault")
async def inject_fault(request: FaultRequest):
    stream_service.inject_fault(request.fault_type)
    return {"message": f"Fault {request.fault_type} injected"}

@router.post("/reset")
async def reset_simulation():
    stream_service.reset()
    return {"message": "Simulation reset"}

@router.post("/heal")
async def heal_system():
    stream_service.heal()
    return {"message": "System healing initiated"}

@router.websocket("/ws/stream")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Stream logic runs in background, websocket sends data
            data = await stream_service.get_next_data_point()
            await websocket.send_json(data)
    except WebSocketDisconnect:
        print("Client disconnected")

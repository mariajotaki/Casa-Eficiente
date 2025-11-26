
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useEnergy } from '@/hooks/use-energy-store';
import type { Room } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HousePlanProps {
  rooms: Room[];
  selectedRoomId: string | null;
  setSelectedRoomId: (id: string | null) => void;
}

type ResizeDirection = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';

export function HousePlan({ rooms, selectedRoomId, setSelectedRoomId }: HousePlanProps) {
  const { updateRoom, deleteRoom } = useEnergy();
  const [draggingRoom, setDraggingRoom] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const [resizingRoom, setResizingRoom] = useState<{ id: string, direction: ResizeDirection, startX: number, startY: number, startWidth: number, startHeight: number, startRoomX: number, startRoomY: number } | null>(null);


  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, room: Room) => {
    // Prevent dragging when clicking a resize handle
    if ((e.target as HTMLElement).dataset.resize) {
      return;
    }
    e.preventDefault();
    const target = e.currentTarget as HTMLDivElement;
    const rect = target.getBoundingClientRect();
    setDraggingRoom({
      id: room.id,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    });
    setSelectedRoomId(room.id);
  };
  
  const handleResizeStart = (e: React.MouseEvent<HTMLDivElement>, room: Room, direction: ResizeDirection) => {
    e.preventDefault();
    e.stopPropagation();
    setResizingRoom({
      id: room.id,
      direction,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: room.width,
      startHeight: room.height,
      startRoomX: room.x,
      startRoomY: room.y,
    });
    setSelectedRoomId(room.id);
  };


  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = document.getElementById('house-plan-canvas');
    if (!canvas) return;
    const canvasRect = canvas.getBoundingClientRect();

    if (draggingRoom) {
      const newX = e.clientX - canvasRect.left - draggingRoom.offsetX;
      const newY = e.clientY - canvasRect.top - draggingRoom.offsetY;
      updateRoom(draggingRoom.id, { x: newX, y: newY });
    } else if (resizingRoom) {
        const dx = e.clientX - resizingRoom.startX;
        const dy = e.clientY - resizingRoom.startY;
        
        let newX = resizingRoom.startRoomX;
        let newY = resizingRoom.startRoomY;
        let newWidth = resizingRoom.startWidth;
        let newHeight = resizingRoom.startHeight;

        if (resizingRoom.direction.includes('Right')) {
            newWidth = resizingRoom.startWidth + dx;
        } else if (resizingRoom.direction.includes('Left')) {
            newWidth = resizingRoom.startWidth - dx;
            newX = resizingRoom.startRoomX + dx;
        }

        if (resizingRoom.direction.includes('Bottom')) {
            newHeight = resizingRoom.startHeight + dy;
        } else if (resizingRoom.direction.includes('Top')) {
            newHeight = resizingRoom.startHeight - dy;
            newY = resizingRoom.startRoomY + dy;
        }
        
        // Prevent negative dimensions
        if (newWidth < 50) {
            newWidth = 50;
            if (resizingRoom.direction.includes('Left')) {
                newX = resizingRoom.startRoomX + resizingRoom.startWidth - 50;
            }
        }
        if (newHeight < 50) {
            newHeight = 50;
            if (resizingRoom.direction.includes('Top')) {
                newY = resizingRoom.startRoomY + resizingRoom.startHeight - 50;
            }
        }

        updateRoom(resizingRoom.id, { x: newX, y: newY, width: newWidth, height: newHeight });
    }
  }, [draggingRoom, resizingRoom, updateRoom]);

  const handleMouseUp = useCallback(() => {
    setDraggingRoom(null);
    setResizingRoom(null);
  }, []);

  useEffect(() => {
    if (draggingRoom || resizingRoom) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingRoom, resizingRoom, handleMouseMove, handleMouseUp]);
  
  const handleDelete = (e: React.MouseEvent, roomId: string) => {
    e.stopPropagation();
    if (confirm("Tem certeza que deseja excluir este cômodo e todos os seus eletrodomésticos?")) {
      if(selectedRoomId === roomId) {
        setSelectedRoomId(null);
      }
      deleteRoom(roomId);
    }
  };
  
  const resizeHandles: ResizeDirection[] = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'];


  return (
    <div id="house-plan-canvas" className="w-full h-full relative" onClick={() => setSelectedRoomId(null)}>
      {rooms.map(room => (
        <div
          key={room.id}
          id={`room-${room.id}`}
          className={cn(
            "group absolute p-2 flex items-center justify-center transition-colors duration-200 ease-in-out",
            {
              "bg-primary/80 border-2 border-accent text-primary-foreground shadow-lg": selectedRoomId === room.id,
              "bg-primary/50 text-primary-foreground": selectedRoomId !== room.id
            },
            !resizingRoom ? "cursor-grab" : ""
          )}
          style={{
            left: room.x,
            top: room.y,
            width: room.width,
            height: room.height,
          }}
          onMouseDown={e => handleMouseDown(e, room)}
          onClick={e => {e.stopPropagation(); setSelectedRoomId(room.id);}}
        >
          <span className="font-semibold select-none">{room.name}</span>
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => handleDelete(e, room.id)}
            aria-label={`Excluir ${room.name}`}
          >
            <Trash className="h-4 w-4" />
          </Button>

           {selectedRoomId === room.id && resizeHandles.map(dir => (
            <div
                key={dir}
                data-resize={dir}
                onMouseDown={(e) => handleResizeStart(e, room, dir)}
                className={cn(
                    "absolute w-3 h-3 bg-accent border-2 border-white rounded-full",
                    {
                        "top-[-6px] left-[-6px] cursor-nwse-resize": dir === 'topLeft',
                        "top-[-6px] right-[-6px] cursor-nesw-resize": dir === 'topRight',
                        "bottom-[-6px] left-[-6px] cursor-nesw-resize": dir === 'bottomLeft',
                        "bottom-[-6px] right-[-6px] cursor-nwse-resize": dir === 'bottomRight',
                    }
                )}
            />
           ))}
        </div>
      ))}
      {rooms.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground text-center p-4">
            <p className="text-lg font-medium">Nenhum cômodo adicionado ainda.</p>
            <p className="mt-1">Clique em "Adicionar Cômodo" para começar a montar sua planta.</p>
        </div>
      )}
    </div>
  );
}

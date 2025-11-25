"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useEnergy } from '@/hooks/use-energy-store';
import type { Room } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HousePlanProps {
  selectedRoomId: string | null;
  setSelectedRoomId: (id: string | null) => void;
}

export function HousePlan({ selectedRoomId, setSelectedRoomId }: HousePlanProps) {
  const { rooms, updateRoom, deleteRoom } = useEnergy();
  const [draggingRoom, setDraggingRoom] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, room: Room) => {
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

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!draggingRoom) return;

    const canvas = document.getElementById('house-plan-canvas');
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    const newX = e.clientX - canvasRect.left - draggingRoom.offsetX;
    const newY = e.clientY - canvasRect.top - draggingRoom.offsetY;

    // We can update the UI directly for performance and batch the final update
    const roomElement = document.getElementById(`room-${draggingRoom.id}`);
    if (roomElement) {
        roomElement.style.left = `${newX}px`;
        roomElement.style.top = `${newY}px`;
    }
  }, [draggingRoom]);

  const handleMouseUp = useCallback((e: MouseEvent) => {
    if (!draggingRoom) return;

    const canvas = document.getElementById('house-plan-canvas');
    if (!canvas) return;
    const canvasRect = canvas.getBoundingClientRect();
    
    const newX = e.clientX - canvasRect.left - draggingRoom.offsetX;
    const newY = e.clientY - canvasRect.top - draggingRoom.offsetY;

    updateRoom(draggingRoom.id, { x: newX, y: newY });
    setDraggingRoom(null);
  }, [draggingRoom, updateRoom]);

  useEffect(() => {
    if (draggingRoom) {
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
  }, [draggingRoom, handleMouseMove, handleMouseUp]);

  const handleDelete = (e: React.MouseEvent, roomId: string) => {
    e.stopPropagation();
    if (confirm("Tem certeza que deseja excluir este cômodo e todos os seus eletrodomésticos?")) {
      if(selectedRoomId === roomId) {
        setSelectedRoomId(null);
      }
      deleteRoom(roomId);
    }
  };


  return (
    <div id="house-plan-canvas" className="w-full h-full relative" onClick={() => setSelectedRoomId(null)}>
      {rooms.map(room => (
        <div
          key={room.id}
          id={`room-${room.id}`}
          className={cn(
            "group absolute cursor-grab rounded-lg p-2 flex items-center justify-center transition-colors duration-200 ease-in-out",
            {
              "bg-primary/80 border-2 border-accent text-primary-foreground shadow-lg": selectedRoomId === room.id,
              "bg-primary/50 text-primary-foreground": selectedRoomId !== room.id
            }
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

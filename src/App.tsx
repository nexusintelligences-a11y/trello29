import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import { FiltersProvider } from "@/contexts/FiltersContext";
import { Sidebar } from "@/components/Sidebar";
import Index from "./pages/Index";
import Boards from "./pages/Boards";
import Templates from "./pages/Templates";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { Board as BoardType } from "@/types/kanban";
import { initialBoard } from "@/data/mockData";

const queryClient = new QueryClient();

const BoardWrapper = ({ 
  boards, 
  onUpdateBoard 
}: { 
  boards: BoardType[]; 
  onUpdateBoard: (board: BoardType) => void;
}) => {
  const { boardId } = useParams();
  const board = boards.find(b => b.id === boardId);
  
  if (!board) {
    return <NotFound />;
  }
  
  return <Index key={board.id} board={board} onUpdateBoard={onUpdateBoard} />;
};

const AppContent = () => {
  const [boards, setBoards] = useState<BoardType[]>([
    { ...initialBoard, starred: false },
  ]);

  const handleCreateBoard = (title: string): string => {
    const newBoard: BoardType = {
      id: `board-${Date.now()}`,
      title,
      lists: [],
      starred: false,
    };
    setBoards(prev => [...prev, newBoard]);
    return newBoard.id;
  };

  const handleUpdateBoard = (updatedBoard: BoardType) => {
    setBoards(prev => prev.map(b => b.id === updatedBoard.id ? updatedBoard : b));
  };

  const handleSelectBoard = (boardId: string) => {
    // Navigation is handled by React Router
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64">
        <Routes>
          <Route 
            path="/" 
            element={
              <Boards 
                boards={boards} 
                onCreateBoard={handleCreateBoard}
                onSelectBoard={handleSelectBoard}
              />
            } 
          />
          <Route 
            path="/board/:boardId" 
            element={<BoardWrapper boards={boards} onUpdateBoard={handleUpdateBoard} />} 
          />
          <Route path="/templates" element={<Templates />} />
          <Route path="/home" element={<Home />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <FiltersProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppContent />
        </BrowserRouter>
      </FiltersProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

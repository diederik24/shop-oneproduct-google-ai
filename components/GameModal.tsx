import React, { useRef, useEffect, useState } from 'react';
import { X, Trophy, Play, Gift, RotateCcw, Gem } from 'lucide-react';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type GameState = 'start' | 'playing' | 'won' | 'lost';
type ClawState = 'swinging' | 'shooting' | 'retracting';

interface GameObject {
  id: number;
  x: number;
  y: number;
  radius: number;
  type: 'gift' | 'diamond' | 'coal';
  value: number;
  weight: number; // 1 = fast, higher = slower
  visible: boolean;
  color: string;
}

const GameModal: React.FC<GameModalProps> = ({ isOpen, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  
  // UI State
  const [gameState, setGameState] = useState<GameState>('start');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  
  // Game Logic Refs
  const stateRef = useRef<GameState>('start');
  const clawRef = useRef({
    x: 0, 
    y: 60, // Origin Y
    angle: Math.PI / 2, // Straight down initially
    angleSpeed: 0.03,
    angleDir: 1, // 1 or -1
    length: 30,
    minLength: 30,
    maxLength: 0, // Set on init based on height
    status: 'swinging' as ClawState,
    grabbedObject: null as GameObject | null,
    speed: 10
  });
  
  const objectsRef = useRef<GameObject[]>([]);
  const scoreRef = useRef(0);
  const timeRef = useRef(0); // Timestamp for timer logic

  const navigate = useNavigate();

  // Constants
  const WIN_SCORE = 500;
  const GAME_DURATION = 45; // seconds

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset logic when opening
      if (stateRef.current === 'start') {
        drawPreview();
      }
    } else {
      document.body.style.overflow = 'unset';
      cancelAnimationFrame(requestRef.current);
    }
    return () => { 
      document.body.style.overflow = 'unset'; 
      cancelAnimationFrame(requestRef.current);
    };
  }, [isOpen]);

  // Handle Input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.code === 'Space') {
        e.preventDefault();
        triggerClaw();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const drawPreview = () => {
     // Optional: draw a static frame so canvas isn't empty
     if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if(ctx) {
            ctx.fillStyle = '#1a1a1a';
            ctx.fillRect(0,0, canvasRef.current.width, canvasRef.current.height);
        }
     }
  };

  const initGame = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Generate Objects
    const objects: GameObject[] = [];
    
    // Helper to check overlap
    const checkOverlap = (x: number, y: number, r: number) => {
        return objects.some(o => Math.hypot(o.x - x, o.y - y) < (o.radius + r + 10));
    }

    // Spawn Diamonds (Small, high value, fast)
    for(let i=0; i<3; i++) {
        let x, y;
        do {
            x = Math.random() * (canvas.width - 60) + 30;
            y = Math.random() * (canvas.height - 250) + 150;
        } while(checkOverlap(x,y, 15));
        
        objects.push({
            id: Math.random(), x, y, radius: 15, type: 'diamond', value: 150, weight: 1.5, visible: true, color: '#00ffff'
        });
    }

    // Spawn Gifts (Medium/Large, high value, medium weight)
    for(let i=0; i<5; i++) {
        let x, y, r, val, w;
        const isLarge = Math.random() > 0.5;
        r = isLarge ? 35 : 25;
        val = isLarge ? 100 : 50;
        w = isLarge ? 5 : 3;

        do {
            x = Math.random() * (canvas.width - 80) + 40;
            y = Math.random() * (canvas.height - 250) + 150;
        } while(checkOverlap(x,y, r));

        objects.push({
            id: Math.random(), x, y, radius: r, type: 'gift', value: val, weight: w, visible: true, color: '#D42E2E'
        });
    }

    // Spawn Coal (Medium, low value, heavy)
    for(let i=0; i<4; i++) {
        let x, y;
        do {
            x = Math.random() * (canvas.width - 60) + 30;
            y = Math.random() * (canvas.height - 250) + 150;
        } while(checkOverlap(x,y, 25));

        objects.push({
            id: Math.random(), x, y, radius: 25, type: 'coal', value: 10, weight: 8, visible: true, color: '#333'
        });
    }

    objectsRef.current = objects;
    
    // Reset Claw
    clawRef.current = {
        x: canvas.width / 2,
        y: 60,
        angle: Math.PI / 2,
        angleSpeed: 0.025, // Swing speed
        angleDir: 1,
        length: 40,
        minLength: 40,
        maxLength: Math.sqrt(Math.pow(canvas.width, 2) + Math.pow(canvas.height, 2)),
        status: 'swinging',
        grabbedObject: null,
        speed: 12
    };

    setScore(0);
    scoreRef.current = 0;
    setTimeLeft(GAME_DURATION);
    timeRef.current = Date.now();
    
    setGameState('playing');
    stateRef.current = 'playing';

    cancelAnimationFrame(requestRef.current);
    requestRef.current = requestAnimationFrame(gameLoop);
  };

  const triggerClaw = () => {
      if (stateRef.current !== 'playing') {
          if (stateRef.current === 'start' || stateRef.current === 'lost') initGame();
          return;
      }
      if (clawRef.current.status === 'swinging') {
          clawRef.current.status = 'shooting';
      }
  };

  const gameLoop = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Time Logic
    if (stateRef.current === 'playing') {
        const now = Date.now();
        if (now - timeRef.current >= 1000) {
            setTimeLeft(prev => {
                if (prev <= 1) {
                     stateRef.current = 'lost';
                     setGameState('lost');
                     return 0;
                }
                return prev - 1;
            });
            timeRef.current = now;
        }
    }

    // --- UPDATE PHYSICS ---
    const claw = clawRef.current;

    if (stateRef.current === 'playing') {
        // Swinging
        if (claw.status === 'swinging') {
            claw.angle += claw.angleSpeed * claw.angleDir;
            if (claw.angle < 0.2 || claw.angle > Math.PI - 0.2) {
                claw.angleDir *= -1;
            }
        } 
        // Shooting
        else if (claw.status === 'shooting') {
            claw.length += claw.speed;
            
            // Check Bounds
            if (claw.length > claw.maxLength || claw.length * Math.cos(claw.angle) + claw.x < 0 || claw.length * Math.cos(claw.angle) + claw.x > canvas.width || claw.length * Math.sin(claw.angle) + claw.y > canvas.height) {
                claw.status = 'retracting';
            }

            // Check Collision
            const clawX = claw.x + Math.cos(claw.angle) * claw.length;
            const clawY = claw.y + Math.sin(claw.angle) * claw.length;

            for (const obj of objectsRef.current) {
                if (obj.visible) {
                    const dist = Math.hypot(clawX - obj.x, clawY - obj.y);
                    if (dist < obj.radius + 5) {
                        claw.status = 'retracting';
                        claw.grabbedObject = obj;
                        obj.visible = false; // Hide from ground, attached to claw
                        break;
                    }
                }
            }
        } 
        // Retracting
        else if (claw.status === 'retracting') {
            const weight = claw.grabbedObject ? claw.grabbedObject.weight : 1;
            const retractSpeed = claw.speed / weight; // Heavier = Slower
            claw.length -= retractSpeed;

            if (claw.length <= claw.minLength) {
                claw.length = claw.minLength;
                claw.status = 'swinging';
                
                if (claw.grabbedObject) {
                    scoreRef.current += claw.grabbedObject.value;
                    setScore(scoreRef.current);
                    
                    // Check Win
                    if (scoreRef.current >= WIN_SCORE) {
                        stateRef.current = 'won';
                        setGameState('won');
                    }
                    
                    // Remove object permanently or mark collected
                    // It's already invisible, so we just clear reference
                    claw.grabbedObject = null;
                }
            }
        }
    }

    // --- DRAW ---
    // Background
    ctx.fillStyle = '#1e1e1e'; // Deep underground
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Top Sky/Snow area
    ctx.fillStyle = '#f8f8f8';
    ctx.fillRect(0, 0, canvas.width, 80);
    
    // Ground Line
    ctx.fillStyle = '#e5e5e5';
    ctx.beginPath();
    ctx.moveTo(0, 80);
    ctx.lineTo(canvas.width, 80);
    ctx.stroke();

    // Machine Base (Santa Sleigh / Pivot)
    ctx.fillStyle = '#D42E2E';
    ctx.beginPath();
    ctx.arc(claw.x, claw.y, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'white'; // Inner dot
    ctx.beginPath();
    ctx.arc(claw.x, claw.y, 5, 0, Math.PI * 2);
    ctx.fill();

    // Rope Line
    const endX = claw.x + Math.cos(claw.angle) * claw.length;
    const endY = claw.y + Math.sin(claw.angle) * claw.length;

    ctx.strokeStyle = '#555';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(claw.x, claw.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    // The Claw Itself (Trident shape)
    ctx.save();
    ctx.translate(endX, endY);
    ctx.rotate(claw.angle - Math.PI/2);
    
    ctx.fillStyle = '#999';
    // Draw grabber jaws
    if (claw.grabbedObject) {
        // Closed claw holding object
        ctx.beginPath();
        ctx.arc(0, 10, 8, 0, Math.PI, false);
        ctx.fill();
    } else {
        // Open claw
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(-5, 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(5, 15);
        ctx.stroke();
    }
    ctx.restore();

    // Draw Objects on Ground
    objectsRef.current.forEach(obj => {
        if (!obj.visible) return;
        drawObject(ctx, obj.x, obj.y, obj);
    });

    // Draw Grabbed Object (attached to claw)
    if (claw.grabbedObject) {
        drawObject(ctx, endX, endY + claw.grabbedObject.radius/2, claw.grabbedObject);
    }

    if (stateRef.current === 'playing' || (stateRef.current !== 'start' && stateRef.current !== 'won')) {
       requestRef.current = requestAnimationFrame(gameLoop);
    }
  };

  const drawObject = (ctx: CanvasRenderingContext2D, x: number, y: number, obj: GameObject) => {
      ctx.save();
      ctx.translate(x, y);
      
      if (obj.type === 'gift') {
          // Gift Box
          ctx.fillStyle = obj.color;
          ctx.fillRect(-obj.radius, -obj.radius, obj.radius*2, obj.radius*2);
          // Ribbon
          ctx.fillStyle = '#FFD700'; // Gold
          ctx.fillRect(-obj.radius, -5, obj.radius*2, 10);
          ctx.fillRect(-5, -obj.radius, 10, obj.radius*2);
      } else if (obj.type === 'diamond') {
          // Diamond Shape
          ctx.fillStyle = obj.color;
          ctx.beginPath();
          ctx.moveTo(0, -obj.radius);
          ctx.lineTo(obj.radius, 0);
          ctx.lineTo(0, obj.radius);
          ctx.lineTo(-obj.radius, 0);
          ctx.fill();
          // Shine
          ctx.fillStyle = 'rgba(255,255,255,0.5)';
          ctx.beginPath();
          ctx.moveTo(0, -obj.radius);
          ctx.lineTo(obj.radius/2, -obj.radius/2);
          ctx.lineTo(0, 0);
          ctx.fill();
      } else if (obj.type === 'coal') {
          // Coal Rock
          ctx.fillStyle = obj.color;
          ctx.beginPath();
          ctx.arc(0, 0, obj.radius, 0, Math.PI * 2);
          ctx.fill();
          // Details
          ctx.fillStyle = '#444';
          ctx.beginPath();
          ctx.arc(-5, -5, 5, 0, Math.PI * 2);
          ctx.fill();
      }

      ctx.restore();
  }

  const handleInput = (e: React.SyntheticEvent) => {
    e.preventDefault();
    triggerClaw();
  };

  const copyCode = () => {
    navigator.clipboard.writeText("KERST20");
    alert("Code KERST20 gekopieerd! Je 20% Korting is geactiveerd.");
    onClose();
    navigate('/product/lumixmas-pro');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800 h-[80vh] flex flex-col">
        
        {/* Header UI */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20 pointer-events-none bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white font-bold bg-black/60 px-3 py-1 rounded-full border border-white/10">
                <Trophy className="text-yellow-400" size={16} />
                <span>{score} / {WIN_SCORE} pts</span>
            </div>
            {gameState === 'playing' && (
                <div className={`flex items-center gap-2 font-bold px-3 py-1 rounded-full border border-white/10 ${timeLeft < 10 ? 'bg-red-600 animate-pulse text-white' : 'bg-black/60 text-white'}`}>
                    <span>⏰ {timeLeft}s</span>
                </div>
            )}
          </div>
          
          <button onClick={onClose} className="bg-white/10 p-2 rounded-full text-white pointer-events-auto hover:bg-white/20">
            <X size={20} />
          </button>
        </div>

        {/* Start Screen */}
        {gameState === 'start' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-8 bg-black/70 backdrop-blur-[2px]">
            <Gem size={64} className="text-accent mb-6 animate-pulse" />
            <h2 className="text-3xl font-bold text-white mb-2">Santa's Gift Grabber</h2>
            <p className="text-gray-300 mb-8 max-w-[250px]">
              Verzamel <strong className="text-yellow-400">{WIN_SCORE} punten</strong> aan cadeaus binnen {GAME_DURATION} seconden om je korting te winnen!
            </p>
            <p className="text-sm text-gray-400 mb-8 grid grid-cols-3 gap-2 w-full">
                <span className="flex flex-col items-center"><span className="text-2xl">🎁</span><span className="text-xs">50-100pt</span></span>
                <span className="flex flex-col items-center"><span className="text-2xl">💎</span><span className="text-xs">150pt</span></span>
                <span className="flex flex-col items-center"><span className="text-2xl">🪨</span><span className="text-xs">10pt</span></span>
            </p>

            <Button onClick={initGame} className="w-full text-lg py-4 bg-accent hover:bg-red-600 shadow-xl animate-bounce">
              <Play size={20} className="mr-2" /> Start Spel
            </Button>
          </div>
        )}

        {/* Game Over Screen */}
        {gameState === 'lost' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-8 bg-black/80">
            <h2 className="text-4xl font-bold text-white mb-2">Tijd is op!</h2>
            <p className="text-gray-400 mb-4">
              Je scoorde {score} punten. Je had {WIN_SCORE} nodig.
            </p>
            <div className="space-y-4 w-full mt-4">
              <Button onClick={initGame} className="w-full text-lg py-4 bg-white text-black hover:bg-gray-200">
                <RotateCcw size={20} className="mr-2" /> Nog eens proberen
              </Button>
            </div>
          </div>
        )}

        {/* Win Screen */}
        {gameState === 'won' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-b from-green-900 to-gray-900">
            <div className="animate-bounce mb-6">
               <Gift size={80} className="text-yellow-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">GEWONNEN!</h2>
            <p className="text-gray-200 mb-6">
              Je hebt genoeg punten verzameld!
            </p>
            
            <div className="bg-white text-gray-900 p-4 rounded-xl font-mono text-xl font-bold tracking-widest mb-6 border-2 border-dashed border-gray-400 shadow-lg transform rotate-[-2deg]">
              KERST20
            </div>
            
            <Button onClick={copyCode} className="w-full text-lg py-4 bg-green-600 hover:bg-green-700 mb-3 shadow-green-900/50 shadow-lg">
              20% Korting Claimen
            </Button>
          </div>
        )}

        {/* Canvas Layer */}
        <canvas
          ref={canvasRef}
          onMouseDown={handleInput}
          onTouchStart={handleInput}
          className="w-full h-full touch-none cursor-pointer block bg-[#1a1a1a]"
        />

        {/* Mobile controls overlay (invisible but clickable area) */}
        {gameState === 'playing' && (
            <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none">
                <span className="text-white/50 text-sm font-bold uppercase tracking-widest animate-pulse">
                    Tik op scherm (of spatie) om te grijpen
                </span>
            </div>
        )}
      </div>
    </div>
  );
};

export default GameModal;
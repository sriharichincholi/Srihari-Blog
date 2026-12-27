import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Gamepad2, Bot, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

interface TetrisCanvasProps {
  darkMode: boolean;
}

const COLS = 10;
const ROWS = 20;

// Standard Tetrominoes: I, J, L, O, S, T, Z
const SHAPES = [
  [[1, 1, 1, 1]], // I
  [[1, 0, 0], [1, 1, 1]], // J
  [[0, 0, 1], [1, 1, 1]], // L
  [[1, 1], [1, 1]], // O
  [[0, 1, 1], [1, 1, 0]], // S
  [[0, 1, 0], [1, 1, 1]], // T
  [[1, 1, 0], [0, 1, 1]], // Z
];

type Grid = number[][];
type Mode = 'auto' | 'manual';

function createGrid(): Grid {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

function rotateMatrix(matrix: number[][]): number[][] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const rotated: number[][] = Array.from({ length: cols }, () => Array(rows).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rotated[c][rows - 1 - r] = matrix[r][c];
    }
  }
  return rotated;
}

function isValidMove(grid: Grid, piece: number[][], x: number, y: number): boolean {
  for (let r = 0; r < piece.length; r++) {
    for (let c = 0; c < piece[r].length; c++) {
      if (piece[r][c]) {
        const newX = x + c;
        const newY = y + r;
        if (newX < 0 || newX >= COLS || newY >= ROWS) return false;
        if (newY >= 0 && grid[newY][newX]) return false;
      }
    }
  }
  return true;
}

function evaluateBoard(grid: Grid): number {
  let aggregateHeight = 0;
  let completeLines = 0;
  let holes = 0;
  let bumpiness = 0;

  const columnHeights = new Array(COLS).fill(0);

  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      if (grid[r][c]) {
        columnHeights[c] = ROWS - r;
        break;
      }
    }
  }

  for (let r = 0; r < ROWS; r++) {
    if (grid[r].every(cell => cell > 0)) {
      completeLines++;
    }
  }

  for (let c = 0; c < COLS; c++) {
    let blockFound = false;
    for (let r = 0; r < ROWS; r++) {
      if (grid[r][c]) {
        blockFound = true;
      } else if (blockFound) {
        holes++;
      }
    }
  }

  for (let c = 0; c < COLS - 1; c++) {
    bumpiness += Math.abs(columnHeights[c] - columnHeights[c + 1]);
  }

  for (let c = 0; c < COLS; c++) {
    aggregateHeight += columnHeights[c];
  }

  return (-0.51 * aggregateHeight) + (0.76 * completeLines) - (0.35 * holes) - (0.18 * bumpiness);
}

function findBestMove(grid: Grid, shapeIndex: number): { x: number; rotationCount: number } {
  let bestScore = -Infinity;
  let bestX = 0;
  let bestRot = 0;

  let currentPiece = SHAPES[shapeIndex];

  for (let rot = 0; rot < 4; rot++) {
    const pieceWidth = currentPiece[0].length;
    for (let x = 0; x <= COLS - pieceWidth; x++) {
      if (isValidMove(grid, currentPiece, x, 0)) {
        // Drop piece
        let y = 0;
        while (isValidMove(grid, currentPiece, x, y + 1)) {
          y++;
        }

        // Simulate board
        const tempGrid = grid.map(row => [...row]);
        for (let r = 0; r < currentPiece.length; r++) {
          for (let c = 0; c < currentPiece[r].length; c++) {
            if (currentPiece[r][c] && y + r >= 0) {
              tempGrid[y + r][x + c] = shapeIndex + 1;
            }
          }
        }

        const score = evaluateBoard(tempGrid);
        if (score > bestScore) {
          bestScore = score;
          bestX = x;
          bestRot = rot;
        }
      }
    }
    currentPiece = rotateMatrix(currentPiece);
  }

  return { x: bestX, rotationCount: bestRot };
}

export const TetrisCanvas: React.FC<TetrisCanvasProps> = ({ darkMode }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<Mode>('auto');

  // Exposed to the on-screen touch controls; wired up inside the game effect.
  const inputRef = useRef<{
    left: () => void;
    right: () => void;
    rotate: () => void;
    softDrop: () => void;
    hardDrop: () => void;
  }>({
    left: () => {},
    right: () => {},
    rotate: () => {},
    softDrop: () => {},
    hardDrop: () => {},
  });

  const triggerLeft = useCallback(() => inputRef.current.left(), []);
  const triggerRight = useCallback(() => inputRef.current.right(), []);
  const triggerRotate = useCallback(() => inputRef.current.rotate(), []);
  const triggerSoftDrop = useCallback(() => inputRef.current.softDrop(), []);
  const triggerHardDrop = useCallback(() => inputRef.current.hardDrop(), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let lastTime = performance.now();
    let dropCounter = 0;
    const dropInterval = mode === 'manual' ? 550 : 120; // manual play is much more forgiving

    let grid = createGrid();
    let clearingRows: number[] = [];
    let clearFlashTimer = 0;
    let gameOverFlash = 0;

    let currentShapeIndex = Math.floor(Math.random() * SHAPES.length);
    let currentPiece = SHAPES[currentShapeIndex];
    let currentX = Math.floor((COLS - currentPiece[0].length) / 2);
    let currentY = 0;
    let targetMove = { x: currentX, rotationCount: 0 };

    const resetGame = () => {
      grid = createGrid();
      clearingRows = [];
      gameOverFlash = 0;
      spawnNewPiece();
    };

    const spawnNewPiece = () => {
      currentShapeIndex = Math.floor(Math.random() * SHAPES.length);
      currentPiece = SHAPES[currentShapeIndex];

      if (mode === 'auto') {
        targetMove = findBestMove(grid, currentShapeIndex);
        for (let i = 0; i < targetMove.rotationCount; i++) {
          currentPiece = rotateMatrix(currentPiece);
        }
        currentX = Math.max(0, Math.min(targetMove.x, COLS - currentPiece[0].length));
      } else {
        currentX = Math.floor((COLS - currentPiece[0].length) / 2);
      }
      currentY = 0;

      if (!isValidMove(grid, currentPiece, currentX, currentY)) {
        if (mode === 'manual') {
          gameOverFlash = 60;
        } else {
          resetGame();
        }
      }
    };

    const handleLineClears = () => {
      const fullRows: number[] = [];
      for (let r = 0; r < ROWS; r++) {
        if (grid[r].every(cell => cell > 0)) {
          fullRows.push(r);
        }
      }

      if (fullRows.length > 0) {
        clearingRows = fullRows;
        clearFlashTimer = 4; // flash duration frames
      } else {
        spawnNewPiece();
      }
    };

    const lockPiece = () => {
      for (let r = 0; r < currentPiece.length; r++) {
        for (let c = 0; c < currentPiece[r].length; c++) {
          if (currentPiece[r][c] && currentY + r >= 0) {
            grid[currentY + r][currentX + c] = currentShapeIndex + 1;
          }
        }
      }
      handleLineClears();
    };

    // --- Manual player controls ---
    inputRef.current.left = () => {
      if (mode !== 'manual' || gameOverFlash || clearingRows.length) return;
      if (isValidMove(grid, currentPiece, currentX - 1, currentY)) currentX--;
    };
    inputRef.current.right = () => {
      if (mode !== 'manual' || gameOverFlash || clearingRows.length) return;
      if (isValidMove(grid, currentPiece, currentX + 1, currentY)) currentX++;
    };
    inputRef.current.rotate = () => {
      if (mode !== 'manual' || gameOverFlash || clearingRows.length) return;
      const rotated = rotateMatrix(currentPiece);
      // Simple wall-kick: try original spot, then nudge left/right/up.
      const kicks = [0, -1, 1, -2, 2];
      for (const k of kicks) {
        if (isValidMove(grid, rotated, currentX + k, currentY)) {
          currentPiece = rotated;
          currentX += k;
          return;
        }
      }
    };
    inputRef.current.softDrop = () => {
      if (mode !== 'manual' || gameOverFlash || clearingRows.length) return;
      if (isValidMove(grid, currentPiece, currentX, currentY + 1)) {
        currentY++;
      } else {
        lockPiece();
      }
    };
    inputRef.current.hardDrop = () => {
      if (mode !== 'manual' || gameOverFlash || clearingRows.length) return;
      while (isValidMove(grid, currentPiece, currentX, currentY + 1)) {
        currentY++;
      }
      lockPiece();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'manual') return;
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          inputRef.current.left();
          break;
        case 'ArrowRight':
          e.preventDefault();
          inputRef.current.right();
          break;
        case 'ArrowUp':
          e.preventDefault();
          inputRef.current.rotate();
          break;
        case 'ArrowDown':
          e.preventDefault();
          inputRef.current.softDrop();
          break;
        case ' ':
          e.preventDefault();
          inputRef.current.hardDrop();
          break;
      }
    };

    if (mode === 'manual') {
      window.addEventListener('keydown', handleKeyDown);
    }

    spawnNewPiece();

    const update = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (gameOverFlash > 0) {
        gameOverFlash--;
        if (gameOverFlash === 0) resetGame();
      } else if (clearingRows.length > 0) {
        clearFlashTimer--;
        if (clearFlashTimer <= 0) {
          // Process actual clear
          const newGrid = grid.filter((_, idx) => !clearingRows.includes(idx));
          while (newGrid.length < ROWS) {
            newGrid.unshift(Array(COLS).fill(0));
          }
          grid = newGrid;
          clearingRows = [];
          spawnNewPiece();
        }
      } else {
        dropCounter += delta;
        if (dropCounter > dropInterval) {
          dropCounter = 0;

          if (mode === 'auto') {
            // Move x closer to the AI's chosen target column.
            if (currentX < targetMove.x && isValidMove(grid, currentPiece, currentX + 1, currentY)) {
              currentX++;
            } else if (currentX > targetMove.x && isValidMove(grid, currentPiece, currentX - 1, currentY)) {
              currentX--;
            }
          }

          if (isValidMove(grid, currentPiece, currentX, currentY + 1)) {
            currentY++;
          } else {
            lockPiece();
          }
        }
      }

      // Draw
      draw();
      animId = requestAnimationFrame(update);
    };

    const draw = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const cellW = width / COLS;
      const cellH = height / ROWS;

      // Background
      ctx.fillStyle = darkMode ? '#050705' : '#f8fafc';
      ctx.fillRect(0, 0, width, height);

      // Grid Lines
      ctx.strokeStyle = darkMode ? 'rgba(0, 255, 102, 0.08)' : 'rgba(139, 92, 246, 0.1)';
      ctx.lineWidth = 1;
      for (let c = 0; c <= COLS; c++) {
        ctx.beginPath();
        ctx.moveTo(c * cellW, 0);
        ctx.lineTo(c * cellW, height);
        ctx.stroke();
      }
      for (let r = 0; r <= ROWS; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * cellH);
        ctx.lineTo(width, r * cellH);
        ctx.stroke();
      }

      // Colors
      const manualAccent = darkMode ? '#fbbf24' : '#d97706';
      const activeStroke = mode === 'manual' ? manualAccent : (darkMode ? '#00ff66' : '#8b5cf6');
      const activeFill = mode === 'manual'
        ? (darkMode ? 'rgba(251, 191, 36, 0.25)' : 'rgba(217, 119, 6, 0.2)')
        : (darkMode ? 'rgba(0, 255, 102, 0.25)' : 'rgba(139, 92, 246, 0.2)');
      const lockedStroke = darkMode ? '#00cc52' : '#7c3aed';
      const lockedFill = darkMode ? 'rgba(0, 204, 82, 0.15)' : 'rgba(124, 58, 237, 0.15)';

      // Draw Grid Blocks
      for (let r = 0; r < ROWS; r++) {
        const isClearing = clearingRows.includes(r);
        for (let c = 0; c < COLS; c++) {
          if (grid[r][c]) {
            if (isClearing) {
              ctx.fillStyle = darkMode ? '#ffffff' : '#a78bfa';
              ctx.fillRect(c * cellW + 1, r * cellH + 1, cellW - 2, cellH - 2);
            } else {
              ctx.fillStyle = lockedFill;
              ctx.fillRect(c * cellW + 1, r * cellH + 1, cellW - 2, cellH - 2);
              ctx.strokeStyle = lockedStroke;
              ctx.strokeRect(c * cellW + 1.5, r * cellH + 1.5, cellW - 3, cellH - 3);
            }
          }
        }
      }

      // Draw Current Falling Piece
      if (clearingRows.length === 0 && gameOverFlash === 0) {
        for (let r = 0; r < currentPiece.length; r++) {
          for (let c = 0; c < currentPiece[r].length; c++) {
            if (currentPiece[r][c]) {
              const px = (currentX + c) * cellW;
              const py = (currentY + r) * cellH;

              ctx.fillStyle = activeFill;
              ctx.fillRect(px + 1, py + 1, cellW - 2, cellH - 2);
              ctx.strokeStyle = activeStroke;
              ctx.strokeRect(px + 1.5, py + 1.5, cellW - 3, cellH - 3);
            }
          }
        }
      }

      if (gameOverFlash > 0) {
        ctx.fillStyle = darkMode ? 'rgba(5,7,5,0.55)' : 'rgba(248,250,252,0.6)';
        ctx.fillRect(0, 0, width, height);
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      animId = requestAnimationFrame(update);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [darkMode, mode]);

  const isManual = mode === 'manual';

  return (
    <div className={`relative w-full h-[380px] md:h-[420px] rounded border p-4 flex flex-col justify-between overflow-hidden shadow-2xl backdrop-blur transition-colors duration-500 ${
      darkMode
        ? isManual ? 'bg-[#050705]/90 border-amber-500/30 text-amber-300' : 'bg-[#050705]/90 border-emerald-500/30 text-emerald-400'
        : isManual ? 'bg-white/90 border-amber-300 text-amber-700' : 'bg-white/90 border-violet-200 text-violet-700'
    }`}>
      {/* Top Header Label + Play/Auto Toggle */}
      <div className={`flex items-center justify-between gap-2 text-[11px] font-mono border-b pb-2 mb-2 transition-colors duration-500 ${
        isManual ? 'border-amber-500/20' : 'border-emerald-500/20'
      }`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2 h-2 rounded-full animate-pulse shrink-0 ${isManual ? 'bg-amber-400' : 'bg-emerald-500'}`}></span>
          <span className="font-bold tracking-wider truncate">TETRIS_ENGINE</span>
        </div>

        <button
          onClick={() => setMode(m => (m === 'auto' ? 'manual' : 'auto'))}
          className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[10px] font-semibold tracking-wide cursor-pointer transition-all duration-300 shrink-0 ${
            isManual
              ? darkMode
                ? 'border-amber-400/70 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                : 'border-amber-500 bg-amber-100 text-amber-700 hover:bg-amber-200'
              : darkMode
                ? 'border-emerald-500/40 bg-emerald-500/5 text-gray-300 hover:border-emerald-400 hover:text-emerald-300'
                : 'border-violet-200 bg-violet-50 text-gray-600 hover:border-violet-400 hover:text-violet-700'
          }`}
          aria-pressed={isManual}
          title={isManual ? 'Switch to autonomous mode' : 'Take control of the game'}
        >
          {isManual ? <Gamepad2 size={12} /> : <Bot size={12} />}
          <span>{isManual ? 'YOU: PLAYING' : 'TAP TO PLAY'}</span>
        </button>
      </div>

      {/* Canvas Area */}
      <div ref={containerRef} className="relative flex-1 w-full my-1 rounded overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* On-screen touch controls, only while playing manually */}
        {isManual && (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-2 pointer-events-none select-none">
            <div className="grid grid-cols-3 gap-1 pointer-events-auto">
              <span />
              <TetrisButton darkMode={darkMode} onPress={triggerRotate} label="Rotate">
                <ArrowUp size={14} />
              </TetrisButton>
              <span />
              <TetrisButton darkMode={darkMode} onPress={triggerLeft} label="Left">
                <ArrowLeft size={14} />
              </TetrisButton>
              <TetrisButton darkMode={darkMode} onPress={triggerSoftDrop} label="Soft drop">
                <ArrowDown size={14} />
              </TetrisButton>
              <TetrisButton darkMode={darkMode} onPress={triggerRight} label="Right">
                <ArrowRight size={14} />
              </TetrisButton>
            </div>
            <button
              onClick={triggerHardDrop}
              className={`pointer-events-auto px-3 py-2 rounded-lg border font-mono text-[10px] font-bold tracking-wide transition-colors ${
                darkMode
                  ? 'border-amber-400/60 bg-black/70 text-amber-300 hover:bg-amber-500/20'
                  : 'border-amber-400 bg-white/80 text-amber-700 hover:bg-amber-100'
              }`}
              aria-label="Hard drop"
            >
              DROP
            </button>
          </div>
        )}
      </div>

      {/* Bottom Status Footer */}
      <div className={`flex items-center justify-between text-[10px] font-mono pt-2 mt-1 border-t transition-colors duration-500 ${
        isManual ? 'border-amber-500/20' : 'border-emerald-500/20'
      } text-gray-400`}>
        <span>{isManual ? 'STATUS: MANUAL CONTROL' : 'STATUS: AUTONOMOUS'}</span>
        <span>{isManual ? 'KEYS: ← → ↑ ↓ / SPACE' : 'CLEAR: RUNNING'}</span>
      </div>
    </div>
  );
};

const TetrisButton: React.FC<{ darkMode: boolean; onPress: () => void; label: string; children: React.ReactNode }> = ({
  darkMode,
  onPress,
  label,
  children,
}) => (
  <button
    onClick={onPress}
    aria-label={label}
    className={`flex items-center justify-center w-8 h-8 rounded-lg border backdrop-blur transition-colors active:scale-95 ${
      darkMode
        ? 'border-amber-400/50 bg-black/70 text-amber-300 hover:bg-amber-500/20'
        : 'border-amber-400/70 bg-white/80 text-amber-700 hover:bg-amber-100'
    }`}
  >
    {children}
  </button>
);

import { useState, useEffect, useCallback, useRef } from 'react';

const ROWS = 20;
const COLS = 10;
const CELL_SIZE = 20;
const GAME_SPEED = 500;

type Cell = number;
type Board = Cell[][];
type Piece = number[][];
type PieceType = 0 | 1 | 2 | 3 | 4 | 5 | 6;

const PIECES: Piece[] = [
  [[1, 1, 1, 1]], // I - Cyan
  [[1, 1], [1, 1]], // O - Yellow
  [[0, 1, 0], [1, 1, 1]], // T - Purple
  [[1, 1, 0], [0, 1, 1]], // S - Green
  [[0, 1, 1], [1, 1, 0]], // Z - Red
  [[1, 0, 0], [1, 1, 1]], // L - Orange
  [[0, 0, 1], [1, 1, 1]], // J - Blue
];

// Each piece type has its own color (index matches PIECES array)
const PIECE_COLORS = ['#00ffff', '#ffff00', '#a000f0', '#00ff00', '#ff0000', '#ff8800', '#0000ff'];
const EMPTY_COLOR = '#000';

function createEmptyBoard(): Board {
  return Array(ROWS).fill(null).map(() => Array(COLS).fill(0));
}

function rotatePiece(piece: Piece): Piece {
  const rows = piece.length;
  const cols = piece[0].length;
  const rotated: Piece = Array(cols).fill(null).map(() => Array(rows).fill(0));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rotated[c][rows - 1 - r] = piece[r][c];
    }
  }
  return rotated;
}

export function TetrisGame() {
  const [board, setBoard] = useState<Board>(createEmptyBoard());
  const [currentPieceType, setCurrentPieceType] = useState<PieceType>(Math.floor(Math.random() * PIECES.length) as PieceType);
  const [currentPiece, setCurrentPiece] = useState<Piece>(PIECES[currentPieceType]);
  const [position, setPosition] = useState({ x: 3, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(GAME_SPEED);
  const gameLoopRef = useRef<number | null>(null);

  const checkCollision = useCallback((piece: Piece, pos: { x: number; y: number }, currentBoard: Board) => {
    for (let r = 0; r < piece.length; r++) {
      for (let c = 0; c < piece[r].length; c++) {
        if (piece[r][c]) {
          const newY = pos.y + r;
          const newX = pos.x + c;

          if (newY >= ROWS || newX < 0 || newX >= COLS || (newY >= 0 && currentBoard[newY][newX])) {
            return true;
          }
        }
      }
    }
    return false;
  }, []);

  const mergePiece = useCallback((piece: Piece, pos: { x: number; y: number }, pieceType: PieceType, currentBoard: Board): Board => {
    const newBoard = currentBoard.map(row => [...row]);

    for (let r = 0; r < piece.length; r++) {
      for (let c = 0; c < piece[r].length; c++) {
        if (piece[r][c] && pos.y + r >= 0) {
          newBoard[pos.y + r][pos.x + c] = pieceType + 1; // Store piece type + 1 (0 is empty)
        }
      }
    }
    return newBoard;
  }, []);

  const clearLines = useCallback((currentBoard: Board): { newBoard: Board; linesCleared: number } => {
    let linesCleared = 0;
    const newBoard = currentBoard.filter(row => {
      if (row.every(cell => cell !== 0)) {
        linesCleared++;
        return false;
      }
      return true;
    });

    while (newBoard.length < ROWS) {
      newBoard.unshift(Array(COLS).fill(0));
    }

    return { newBoard, linesCleared };
  }, []);

  const spawnNewPiece = useCallback(() => {
    const newPieceType = Math.floor(Math.random() * PIECES.length) as PieceType;
    const newPiece = PIECES[newPieceType];
    const newPos = { x: 3, y: 0 };

    if (checkCollision(newPiece, newPos, board)) {
      setGameOver(true);
      return;
    }

    setCurrentPieceType(newPieceType);
    setCurrentPiece(newPiece);
    setPosition(newPos);
  }, [board, checkCollision]);

  const moveDown = useCallback(() => {
    if (gameOver || isPaused) return;

    const newPos = { x: position.x, y: position.y + 1 };

    if (checkCollision(currentPiece, newPos, board)) {
      const mergedBoard = mergePiece(currentPiece, position, currentPieceType, board);
      const { newBoard, linesCleared } = clearLines(mergedBoard);

      setBoard(newBoard);
      setScore(s => s + linesCleared * 100 + 10);
      spawnNewPiece();
    } else {
      setPosition(newPos);
    }
  }, [position, currentPiece, board, gameOver, isPaused, checkCollision, mergePiece, clearLines, currentPieceType, spawnNewPiece]);

  const moveHorizontal = useCallback((dir: number) => {
    if (gameOver || isPaused) return;

    const newPos = { x: position.x + dir, y: position.y };
    if (!checkCollision(currentPiece, newPos, board)) {
      setPosition(newPos);
    }
  }, [position, currentPiece, board, gameOver, isPaused, checkCollision]);

  const rotate = useCallback(() => {
    if (gameOver || isPaused) return;

    const rotated = rotatePiece(currentPiece);
    if (!checkCollision(rotated, position, board)) {
      setCurrentPiece(rotated);
    }
  }, [currentPiece, position, board, gameOver, isPaused, checkCollision]);

  const hardDrop = useCallback(() => {
    if (gameOver || isPaused) return;

    let newPos = { ...position };
    while (!checkCollision(currentPiece, { x: newPos.x, y: newPos.y + 1 }, board)) {
      newPos.y++;
    }

    const mergedBoard = mergePiece(currentPiece, newPos, currentPieceType, board);
    const { newBoard, linesCleared } = clearLines(mergedBoard);

    setBoard(newBoard);
    setScore(s => s + linesCleared * 100 + 20);
    spawnNewPiece();
  }, [position, currentPiece, board, gameOver, isPaused, checkCollision, mergePiece, clearLines, currentPieceType, spawnNewPiece]);

  const resetGame = useCallback(() => {
    const newPieceType = Math.floor(Math.random() * PIECES.length) as PieceType;
    setBoard(createEmptyBoard());
    setCurrentPieceType(newPieceType);
    setCurrentPiece(PIECES[newPieceType]);
    setPosition({ x: 3, y: 0 });
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    setSpeed(GAME_SPEED);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameOver) return;

      if (e.key === ' ') {
        e.preventDefault();
        setIsPaused(p => !p);
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          moveHorizontal(-1);
          break;
        case 'ArrowRight':
          moveHorizontal(1);
          break;
        case 'ArrowDown':
          moveDown();
          break;
        case 'ArrowUp':
          rotate();
          break;
        case 's':
        case 'S':
          hardDrop();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameOver, moveHorizontal, moveDown, rotate, hardDrop]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    gameLoopRef.current = window.setInterval(() => {
      moveDown();
    }, speed);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveDown, speed, gameOver, isPaused]);

  const displayBoard = mergePiece(currentPiece, position, currentPieceType, board);

  return (
    <div style={{ padding: '12px', fontFamily: 'var(--pixel)', userSelect: 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
        <div>Score: {score}</div>
        <div>{isPaused ? '[PAUSED]' : gameOver ? '' : '[PLAYING]'}</div>
      </div>

      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: COLS * CELL_SIZE,
            height: ROWS * CELL_SIZE,
            border: '2px solid #000',
            position: 'relative',
            background: '#000',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: `repeat(${COLS}, ${CELL_SIZE}px)`,
            gridTemplateRows: `repeat(${ROWS}, ${CELL_SIZE}px)`,
          }}
        >
          {displayBoard.map((row, r) =>
            row.map((cell, c) => {
              const colorIndex = cell > 0 ? cell - 1 : -1;
              const cellColor = colorIndex >= 0 ? PIECE_COLORS[colorIndex] : EMPTY_COLOR;

              return (
                <div
                  key={`${r}-${c}`}
                  style={{
                    width: CELL_SIZE,
                    height: CELL_SIZE,
                    background: cellColor,
                    border: cell ? '1px solid rgba(255,255,255,0.2)' : 'none',
                  }}
                />
              );
            })
          )}
        </div>

        {gameOver && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(0, 0, 0, 0.9)',
              border: '3px solid #ff0000',
              padding: '20px 30px',
              textAlign: 'center',
              zIndex: 100,
            }}
          >
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff0000', marginBottom: '12px' }}>
              GAME OVER
            </div>
            <div style={{ fontSize: '1rem', color: '#fff', marginBottom: '12px' }}>
              Final Score: {score}
            </div>
            <button
              onClick={resetGame}
              style={{
                padding: '8px 16px',
                fontFamily: 'var(--pixel)',
                fontSize: '0.9rem',
                background: '#c0c0c0',
                border: '2px outset #fff',
                cursor: 'pointer',
              }}
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      <div style={{ marginTop: '12px', fontSize: '0.75rem', color: '#555' }}>
        <div>← → : Move  |  ↑ : Rotate</div>
        <div>↓ : Soft drop  |  S : Hard drop</div>
        <div>SPACE : Pause</div>
      </div>
    </div>
  );
}

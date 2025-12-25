'use client';

import { useState, useEffect } from 'react';

interface Question {
    question: string;
    answers: string[];
}

interface TriviaGameProps {
    questions: Question[];
}

function TriviaGame({ questions }: TriviaGameProps) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [revealedAnswers, setRevealedAnswers] = useState<number[]>([]);
    const [strikes, setStrikes] = useState(0);
    const [round, setRound] = useState(1);
    const [isWinner, setIsWinner] = useState(false);
    const [gameOver, setGameOver] = useState(false);

    const currentQuestion = questions[currentQuestionIndex];

    // Generar puntajes simulados para las respuestas (de mayor a menor)
    const generateScores = (count: number): number[] => {
        const scores: number[] = [];
        let total = 100;
        for (let i = 0; i < count; i++) {
            const score = i === count - 1 ? total : Math.floor(Math.random() * (total - (count - i - 1) * 5)) + 5;
            scores.push(score);
            total -= score;
        }
        return scores.sort((a, b) => b - a);
    };

    const scores = generateScores(currentQuestion?.answers.length || 0);

    const handleRevealAnswer = (index: number) => {
        if (!revealedAnswers.includes(index)) {
            setRevealedAnswers([...revealedAnswers, index]);
        }
    };

    const handleStrike = () => {
        if (strikes < 3) {
            const newStrikes = strikes + 1;
            setStrikes(newStrikes);
            if (newStrikes >= 3) {
                setGameOver(true);
            }
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setRevealedAnswers([]);
            setStrikes(0);
            setIsWinner(false);
            setGameOver(false);
            if ((currentQuestionIndex + 1) % 5 === 0) {
                setRound(round + 1);
            }
        }
    };

    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
            setRevealedAnswers([]);
            setStrikes(0);
            setIsWinner(false);
            setGameOver(false);
        }
    };

    const handleShowAll = () => {
        setRevealedAnswers(currentQuestion.answers.map((_, i) => i));
        setIsWinner(true);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            <div className="relative w-full max-w-7xl aspect-video bg-black border-[20px] border-yellow-400 rounded-lg shadow-2xl">
                {/* Bombillas en el borde */}
                <div className="absolute -top-[10px] left-0 right-0 flex justify-around pointer-events-none">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div
                            key={i}
                            className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)] animate-pulse"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        />
                    ))}
                </div>
                <div className="absolute -bottom-[10px] left-0 right-0 flex justify-around pointer-events-none">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div
                            key={i}
                            className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)] animate-pulse"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        />
                    ))}
                </div>
                <div className="absolute -left-[10px] top-0 bottom-0 flex flex-col justify-around pointer-events-none">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={i}
                            className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)] animate-pulse"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        />
                    ))}
                </div>
                <div className="absolute -right-[10px] top-0 bottom-0 flex flex-col justify-around pointer-events-none">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div
                            key={i}
                            className="w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)] animate-pulse"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        />
                    ))}
                </div>

                {/* Contenido principal */}
                <div className="relative h-full flex flex-col p-8">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                            6
                        </div>
                        <div className="text-center flex-1">
                            <h2 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-2">
                                {currentQuestion?.question}
                            </h2>
                            {isWinner && (
                                <h3 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2">
                                    ¡GANADOR!
                                </h3>
                            )}
                        </div>
                        <div className="w-24 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold text-center px-2">
                            SANTA MARIA<br />M SCHOOL
                        </div>
                    </div>

                    {/* Respuestas */}
                    <div className="flex-1 flex flex-col justify-center space-y-4">
                        {currentQuestion?.answers.map((answer, index) => {
                            const isRevealed = revealedAnswers.includes(index);
                            return (
                                <div
                                    key={index}
                                    className="flex items-center justify-between text-white text-2xl md:text-3xl font-bold cursor-pointer hover:bg-gray-900 p-2 rounded transition-all"
                                    onClick={() => handleRevealAnswer(index)}
                                >
                                    <span className="flex items-center gap-4">
                                        <span className="text-yellow-400">{index + 1}.</span>
                                        <span className={isRevealed ? 'opacity-100' : 'opacity-0'}>
                                            {answer}
                                        </span>
                                    </span>
                                    {isRevealed && (
                                        <span className="text-yellow-400">
                                            {scores[index]}
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Footer con controles */}
                    <div className="flex justify-between items-end mt-4">
                        <div className="flex flex-col items-start">
                            {/* Contador vertical */}
                            {/* <div className="flex flex-col space-y-1 mb-4">
                                {[15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((num) => (
                                    <div
                                        key={num}
                                        className={`text-lg font-bold ${num > 10 ? 'text-red-500' : num > 5 ? 'text-yellow-500' : 'text-green-500'
                                            }`}
                                    >
                                        {num}
                                    </div>
                                ))}
                            </div> */}
                            {/* Cajas vacías */}
                            {/* <div className="flex gap-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-12 h-12 bg-gray-800 border-2 border-gray-700" />
                                ))}
                            </div> */}
                        </div>

                        <div className="flex flex-col items-center gap-4">
                            {/* Strikes */}
                            <div className="flex flex-col items-center gap-2">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className={`text-6xl font-bold ${i <= strikes ? 'text-red-600' : 'text-transparent'
                                            }`}
                                    >
                                        ✗
                                    </div>
                                ))}
                                {gameOver && (
                                    <div className="text-red-600 text-2xl font-bold">Perdiste</div>
                                )}
                            </div>

                            {/* Controles */}
                            <div className="flex gap-4">
                                <button
                                    onClick={handlePreviousQuestion}
                                    disabled={currentQuestionIndex === 0}
                                    className="px-6 py-2 bg-blue-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                                >
                                    Anterior
                                </button>
                                <button
                                    onClick={handleStrike}
                                    disabled={strikes >= 3}
                                    className="px-6 py-2 bg-red-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700"
                                >
                                    Strike
                                </button>
                                <button
                                    onClick={handleShowAll}
                                    className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                                >
                                    Mostrar Todo
                                </button>
                                <button
                                    onClick={handleNextQuestion}
                                    disabled={currentQuestionIndex >= questions.length - 1}
                                    className="px-6 py-2 bg-blue-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                                >
                                    Siguiente
                                </button>
                            </div>
                        </div>

                        {/* Indicador de ronda */}
                        <div className="text-4xl font-bold text-blue-400">
                            {round}° round
                        </div>
                    </div>
                </div>

                {/* Texto de fondo "100 MEXICANOS DIJERON" */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                    <div className="text-9xl font-black text-green-800 transform -rotate-12">
                        100 MEXICANOS DIJERON
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function CienMexicanos() {
    const [questions, setQuestions] = useState<Question[]>([]);

    useEffect(() => {
        // Parsear el archivo markdown
        fetch('/cienmexicanos/trivia.md')
            .then((res) => res.text())
            .then((text) => {
                const parsedQuestions: Question[] = [];
                const lines = text.split('\n');
                let currentQuestion: Question | null = null;

                for (const line of lines) {
                    if (line.startsWith('### ')) {
                        if (currentQuestion) {
                            parsedQuestions.push(currentQuestion);
                        }
                        currentQuestion = {
                            question: line.replace('### ', '').trim(),
                            answers: [],
                        };
                    } else if (line.startsWith('- ') && currentQuestion) {
                        currentQuestion.answers.push(line.replace('- ', '').trim());
                    }
                }

                if (currentQuestion) {
                    parsedQuestions.push(currentQuestion);
                }

                setQuestions(parsedQuestions);
            })
            .catch((err) => {
                console.error('Error loading trivia:', err);
                // Fallback: usar datos hardcodeados si falla la carga
                setQuestions([
                    {
                        question: 'Algo que prendes y apagas todos los días',
                        answers: ['Luz', 'Televisión', 'Computadora', 'Radio/Estereo'],
                    },
                ]);
            });
    }, []);

    if (questions.length === 0) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="text-white text-2xl">Cargando trivia...</div>
            </div>
        );
    }

    return <TriviaGame questions={questions} />;
}

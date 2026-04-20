"use client";

import { useState, useEffect, useRef } from "react";
import Character from "./character";

function generateEnemy() {
    const isBoss = Math.random() < 0.3;

    if (isBoss) {
        return {
            name: "Draegor, o Devastador",
            life: 150,
            maxLife: 150,
            defending: false
        };
    }

    const life = Math.floor(Math.random() * 40) + 80;

    return {
        name: "Goblin Sombrio",
        life: life,
        maxLife: life,
        defending: false
    };
}

export default function GameManager() {
    const [heroName, setHeroName] = useState("");
    const [gameStarted, setGameStarted] = useState(false);

    const [hero, setHero] = useState({
        name: "Herói",
        life: 100,
        maxLife: 100,
        potions: 3,
        defending: false
    });

    const [enemy, setEnemy] = useState(generateEnemy());

    const [isHeroTurn, setIsHeroTurn] = useState(true);
    const [log, setLog] = useState([]);
    const [gameOver, setGameOver] = useState(false);

    const logEndRef = useRef(null);

    useEffect(() => {
        logEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [log]);

    function startGame() {
        const name = heroName.trim() || "Herói";

        const newEnemy = generateEnemy();

        setHero((prev) => ({ ...prev, name }));
        setEnemy(newEnemy);

        setGameStarted(true);
        setLog([`Um inimigo apareceu: ${newEnemy.name} (${newEnemy.life} HP)`]);
    }

    function addLog(message) {
        setLog((prev) => [...prev, message]);
    }

    function calculateDamage(base, isDefending) {
        let damage = Math.floor(Math.random() * base) + 5;
        if (isDefending) damage = Math.floor(damage / 2);
        return damage;
    }

    function handleHeroAction(action) {
        if (!isHeroTurn || gameOver) return;

        let newHero = { ...hero };
        let newEnemy = { ...enemy };

        switch (action) {
            case "attack":
                const damage = calculateDamage(20, enemy.defending);
                newEnemy.life = Math.max(0, enemy.life - damage);
                addLog(`${hero.name} causou ${damage} de dano`);
                break;

            case "defense":
                newHero.defending = true;
                addLog(`${hero.name} está se defendendo`);
                break;

            case "usePotion":
                if (hero.potions > 0) {
                    const heal = 20;
                    newHero.life = Math.min(hero.maxLife, hero.life + heal);
                    newHero.potions -= 1;
                    addLog(`${hero.name} recuperou ${heal} de vida`);
                } else {
                    addLog("Sem poções");
                    return;
                }
                break;

            case "flee":
                addLog(`${hero.name} fugiu`);
                resetGame();
                return;
        }

        setHero(newHero);
        setEnemy(newEnemy);
        setIsHeroTurn(false);

        setTimeout(() => enemyTurn(newHero, newEnemy), 800);
    }

    function enemyTurn(currentHero, currentEnemy) {
        if (gameOver) return;

        let newHero = { ...currentHero };
        let newEnemy = { ...currentEnemy };

        newEnemy.defending = false;

        if (Math.random() < 0.7) {
            const damage = calculateDamage(15, newHero.defending);
            newHero.life = Math.max(0, newHero.life - damage);
            addLog(`${newEnemy.name} causou ${damage} de dano`);
        } else {
            newEnemy.defending = true;
            addLog(`${newEnemy.name} está se defendendo`);
        }

        newHero.defending = false;

        setHero(newHero);
        setEnemy(newEnemy);
        setIsHeroTurn(true);

        checkGameOver(newHero, newEnemy);
    }

    function checkGameOver(heroData, enemyData) {
        if (heroData.life <= 0) {
            addLog("Você perdeu");
            setGameOver(true);
        } else if (enemyData.life <= 0) {
            addLog("Você venceu");
            setGameOver(true);
        }
    }

    function resetGame() {
        const newEnemy = generateEnemy();

        setHero({
            name: heroName.trim() || "Herói",
            life: 100,
            maxLife: 100,
            potions: 3,
            defending: false
        });

        setEnemy(newEnemy);
        setIsHeroTurn(true);
        setGameOver(false);
        setLog([
            `Um novo inimigo apareceu: ${newEnemy.name} (${newEnemy.life} HP)`
        ]);
    }

    if (!gameStarted) {
        return (
            <div className="start-screen">
                <h1>Digite o nome do seu Herói</h1>
                <input
                    value={heroName}
                    onChange={(e) => setHeroName(e.target.value)}
                />
                <button onClick={() => startGame()}>
                    Iniciar
                </button>
            </div>
        );
    }

    return (
        <div className="game-container">
            <Character
                data={hero}
                isHero={true}
                onAction={handleHeroAction}
                isHeroTurn={isHeroTurn}
            />

            <Character data={enemy} isHero={false} />

            <div className="log-container">
                <h2>Log</h2>
                <div className="log-box">
                    {log.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}
                    <div ref={logEndRef} />
                </div>

                <button onClick={resetGame}>Reiniciar</button>
            </div>
        </div>
    );
}
export default function Character({ data, isHero, onAction, isHeroTurn }) {
    const lifePercent = Math.max(0, Math.min(100, (data.life / data.maxLife) * 100));

    return (
        <div className="character">
            <div className="life-bar">
                <div
                    className="life-fill"
                    style={{ width: lifePercent + "%" }}
                ></div>
                <span className="life-text">
                    {data.life} / {data.maxLife}
                </span>
            </div>

            <div className="sprite">
                <img
                    src={isHero ? "/hero.png" : "/villain.png"}
                    alt="personagem"
                />
            </div>

            <h1>
                {data.name}
            </h1>

            {isHero && onAction && (
                <div className="actions">
                    <button disabled={!isHeroTurn} onClick={() => onAction("attack")}>
                        Atacar
                    </button>

                    <button disabled={!isHeroTurn} onClick={() => onAction("defense")}>
                        Defender
                    </button>

                    <button disabled={!isHeroTurn} onClick={() => onAction("usePotion")}>
                        Usar Poção ({data.potions})
                    </button>

                    <button disabled={!isHeroTurn} onClick={() => onAction("flee")}>
                        Correr
                    </button>
                </div>
            )}
        </div>
    );
}
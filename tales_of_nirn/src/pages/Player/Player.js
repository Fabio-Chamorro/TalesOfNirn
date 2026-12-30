import "./Player.css";
import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";

const abilityScores = [
    ["Strength", "Strength", "Athletics"],
    ["Agility", "Agility", "Acrobatics", "Sleight of Hand", "Stealth"],
    ["Endurance", "Endurance"],
    ["Intelligence", "Intelligence", "Arcana", "History", "Investigation", "Nature", "Religion"],
    ["Willpower", "Willpower", "Animal Handling", "Insight", "Medicine", "Perception", "Survival"],
    ["Personality", "Personality", "Deception", "Intimidation", "Performance", "Persuasion"]
];

function Field({ label, className = "", ...props }) {
    return <label className={`sheet-field ${className}`}>
        <span>{label}</span>
        <input {...props} />
    </label>;
}

function Box({ title, className = "", children }) {
    return <section className={`sheet-box ${className}`}>
        {title && <h2>{title}</h2>}
        {children}
    </section>;
}

export function Player({ editable = false }) {
    const { name: charName } = useParams();
    const formRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();
        const endpoint = process.env.REACT_APP_CHARACTER_API_URL || "/api/characters";

        fetch(`${endpoint}?name=${encodeURIComponent(charName || "")}`, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error(`Character API request failed: ${response.status}`);
                return response.json();
            })
            .then((payload) => {
                const character = payload.character || payload.data || payload;
                const normalized = Object.fromEntries(
                    Object.entries(character).map(([key, value]) => [
                        key.toLowerCase().replace(/[^a-z0-9]/g, ""),
                        value
                    ])
                );

                formRef.current?.querySelectorAll("[data-api-field]").forEach((field) => {
                    const key = field.dataset.apiField.toLowerCase().replace(/[^a-z0-9]/g, "");
                    const value = normalized[key];
                    if (value === undefined || value === null) return;

                    if (field.type === "checkbox") field.checked = Boolean(value);
                    else field.value = value;
                });
            })
            .catch((error) => {
                if (error.name !== "AbortError") console.error(error);
            });

        return () => controller.abort();
    }, [charName]);

    return <form ref={formRef} className={`character-sheet ${editable ? "sheet-editable" : "sheet-read-only"}`} onSubmit={(event) => event.preventDefault()}>
        <fieldset disabled={!editable}>
        <header className="sheet-header">
            <div className="sheet-logo"><strong>DELVEBOUND</strong><small>Character Sheet</small></div>
            <div className="sheet-identity">
                <div className="sheet-row">
                    <Field label="Character Name" data-api-field="characterName" />
                    <Field label="Class & Level" data-api-field="classLevel" />
                    <Field label="Background" data-api-field="background" />
                    <Field label="Player Name" data-api-field="playerName" />
                </div>
                <div className="sheet-row">
                    <Field label="Race" data-api-field="race" />
                    <Field label="Alignment" data-api-field="alignment" />
                    <Field label="Experience Points" data-api-field="experiencePoints" />
                </div>
            </div>
        </header>

        <div className="sheet-grid">
            <aside className="ability-column">
                {abilityScores.map(([name, ability, ...skills]) =>
                    <Box key={name} className="ability-box">
                        <div className="ability-name">{name}</div>
                        <input className="ability-score" aria-label={`${name} score`} data-api-field={`${name}Score`} />
                        <input className="ability-modifier" aria-label={`${name} modifier`} data-api-field={`${name}Modifier`} />
                        <label className="save-line"><input type="checkbox" data-api-field={`${name}SavingThrow`} /> Saving Throw</label>
                        {skills.map((skill) => <label className="skill-line" key={skill}>
                            <input type="checkbox" data-api-field={`${name}${skill}`} /> <span>{skill}</span>
                        </label>)}
                    </Box>
                )}
                <Box title="Passive Perception" className="compact-box"><input data-api-field="passivePerception" /></Box>
                <Box title="Proficiency Bonus" className="compact-box"><input data-api-field="proficiencyBonus" /></Box>
                <Box title="Luck" className="compact-box"><input data-api-field="luck" /></Box>
            </aside>

            <section className="center-column">
                <Box title="Armor Class" className="vital-box"><input data-api-field="armorClass" /></Box>
                <Box title="Initiative" className="vital-box"><input data-api-field="initiative" /></Box>
                <Box title="Speed" className="vital-box"><input data-api-field="speed" /></Box>
                <Box title="Current Hit Points" className="hit-box"><input data-api-field="currentHitPoints" /></Box>
                <Box title="Temporary Hit Points" className="hit-box"><input data-api-field="temporaryHitPoints" /></Box>
                <div className="death-row">
                    <Box title="Hit Dice"><input data-api-field="hitDice" /></Box>
                    <Box title="Death Saves">
                        <div>Successes <input type="checkbox" /><input type="checkbox" /><input type="checkbox" /></div>
                        <div>Failures <input type="checkbox" /><input type="checkbox" /><input type="checkbox" /></div>
                    </Box>
                </div>
                <Box title="Attacks & Spellcasting" className="attacks-box">
                    <div className="attack-head"><span>Name</span><span>Atk Bonus</span><span>Damage/Type</span></div>
                    {[1, 2, 3, 4, 5].map((item) => <div className="attack-row" key={item}>
                        <input aria-label={`Attack ${item} name`} data-api-field={`attack${item}Name`} />
                        <input aria-label={`Attack ${item} bonus`} data-api-field={`attack${item}Bonus`} />
                        <input aria-label={`Attack ${item} damage`} data-api-field={`attack${item}Damage`} />
                    </div>)}
                </Box>
                <Box title="Equipment & Valuables" className="large-box">
                    <textarea aria-label="Equipment and valuables" data-api-field="equipmentAndValuables" />
                </Box>
            </section>

            <aside className="details-column">
                <Box title="Personality Traits" className="large-box"><textarea data-api-field="personalityTraits" /></Box>
                <Box title="Ideals" className="large-box"><textarea data-api-field="ideals" /></Box>
                <Box title="Bonds" className="large-box"><textarea data-api-field="bonds" /></Box>
                <Box title="Flaws" className="large-box"><textarea data-api-field="flaws" /></Box>
                <Box title="Proficiencies & Languages" className="large-box"><textarea data-api-field="proficienciesAndLanguages" /></Box>
                <Box title="Features & Traits" className="large-box"><textarea data-api-field="featuresAndTraits" /></Box>
            </aside>
        </div>

        </fieldset>
        {editable && <button className="sheet-save" type="submit">Save Character</button>}
    </form>;
}
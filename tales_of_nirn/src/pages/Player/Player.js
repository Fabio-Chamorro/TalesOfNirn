import "./Player.css";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const abilityScores = [
    ["Strength", "Strength", "Athletics"],
    ["Agility", "Agility", "Acrobatics", "Sleight of Hand", "Stealth"],
    ["Endurance", "Endurance"],
    ["Intelligence", "Intelligence", "Arcana", "History", "Investigation", "Nature", "Religion"],
    ["Willpower", "Willpower", "Animal Handling", "Insight", "Medicine", "Perception", "Survival"],
    ["Personality", "Personality", "Deception", "Intimidation", "Performance", "Persuasion"]
];

const races = [
    "High Elf",
    "Argonian",
    "Wood Elf",
    "Breton",
    "Dark Elf",
    "Imperial",
    "Khajiit",
    "Nord",
    "Orc",
    "Redguard"
];

function Field({ label, className = "", ...props }) {
    return <label className={`sheet-field ${className}`}>
        <span>{label}</span>
        <input {...props} />
    </label>;
}

function SelectField({ label, options, className = "", ...props }) {
    return <label className={`sheet-field ${className}`}>
        <span>{label}</span>
        <select {...props}>
            <option value="">Select race</option>
            {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
    </label>;
}

function Box({ title, className = "", children }) {
    return <section className={`sheet-box ${className}`}>
        {title && <h2>{title}</h2>}
        {children}
    </section>;
}

export function Player({ editable = false }) {
    const { charName } = useParams();
    const [normName, setNormName] = useState();
    setNormName(charName?.toLowerCase().replace(/[^a-z0-9]/gi, ''));
    const formRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        fetch(`/api/characters?name=${encodeURIComponent(normName || "")}`, { signal: controller.signal })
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
                </div>
                <div className="sheet-row">
                    <SelectField
                        label="Race"
                        data-api-field="race"
                        options={races}
                    />
                    <Field label="Alignment" data-api-field="alignment" />
                    <Field label="Player Name" data-api-field="playerName" />
                </div>
            </div>
        </header>

        <div className="sheet-grid">
            <aside className="ability-column">
                {abilityScores.map(([name, ability, ...skills]) =>
                    <Box key={name} className="ability-box">
                        <div className="ability-name">{name}</div>
                        <div className="ability-values">
                            <input id="ability-modifier" className="ability-score" aria-label={`${name} score`} data-api-field={`${name}Score`} />
                            <input id="ability-score" className="ability-modifier" aria-label={`${name} modifier`} data-api-field={`${name}Modifier`} />
                        </div>
                        <div className="ability-options">
                            <label className="save-line"><input type="checkbox" data-api-field={`${name}SavingThrow`} /> Saving Throw</label>
                            {skills.map((skill) => <label className="skill-line" key={skill}>
                                <input type="checkbox" data-api-field={`${name}${skill}`} /> <span>{skill}</span>
                                <input type="text" className="skill-value" aria-label={`${skill} value`} data-api-field={`${name}${skill}Value`} />
                            </label>)}
                        </div>
                    </Box>
                )}
                <div className="compact-row">
                    <Box title="Passive Perception" className="compact-box"><input data-api-field="passivePerception" /></Box>
                    <Box title="Proficiency Bonus" className="compact-box"><input data-api-field="proficiencyBonus" /></Box>
                </div>
            </aside>

            <section className="center-column">
                <div className="combat-summary">
                    <Box title="Conditions" className="combat-box"><textarea data-api-field="conditions" /></Box>
                    <Box title="Armor Class" className="vital-box combat-box"><input data-api-field="armorClass" /></Box>
                    <Box title="Boons" className="combat-box"><textarea data-api-field="boons" /></Box>
                </div>
                <div className="movement-summary">
                    <Box title="Initiative" className="vital-box"><input data-api-field="initiative" /></Box>
                    <Box title="Speed" className="vital-box"><input data-api-field="speed" /></Box>
                </div>
                <Box title="Hit Points" className="hit-box">
                    <div className="hit-point-fields">
                        <label>Current<input data-api-field="currentHitPoints" /></label>
                        <label>Maximum<input data-api-field="maximumHitPoints" /></label>
                        <label>Temporary<input data-api-field="temporaryHitPoints" /></label>
                    </div>
                </Box>
                <div className="death-row">
                    <Box title="Magicka" className="magicka-box">
                        <div className="magicka-fields">
                            <label>Current<input data-api-field="currentMagicka" /></label>
                            <label>Maximum<input data-api-field="maximumMagicka" /></label>
                            <label>Regen<input data-api-field="magickaRegen" /></label>
                        </div>
                    </Box>
                    <Box title="Death Saves">
                        <div className="death-save-row">
                            <span>Successes</span>
                            <div className="death-save-markers success-markers">
                                <input type="checkbox" aria-label="Success 1" />
                                <input type="checkbox" aria-label="Success 2" />
                                <input type="checkbox" aria-label="Success 3" />
                            </div>
                        </div>
                        <div className="death-save-row">
                            <span>Failures</span>
                            <div className="death-save-markers failure-markers">
                                <input type="checkbox" aria-label="Failure 1" />
                                <input type="checkbox" aria-label="Failure 2" />
                                <input type="checkbox" aria-label="Failure 3" />
                            </div>
                        </div>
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
                <Box title="Class Abilities & Feature Tracker" className="feature-tracker-box">
                    <div className="feature-tracker-fields">
                        {[1, 2, 3, 4, 5].map((item) => <div className="feature-tracker-row" key={item}>
                            <input aria-label={`Feature ${item}`} data-api-field={`feature${item}`} />
                            <div className="feature-tracker-markers">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((marker) =>
                                    <input type="checkbox" aria-label={`Feature ${item} use ${marker}`} key={marker} data-api-field={`feature${item}Used${marker}`} />
                                )}
                            </div>
                        </div>)}
                    </div>
                </Box>
                <Box title="Features & Traits" className="large-box features-traits-box"><textarea data-api-field="featuresAndTraits" /></Box>
            </section>

            <aside className="details-column">
                <Box className="luck-box">
                    <label className="luck-check">
                        <span>Luck</span>
                        <input type="checkbox" data-api-field="luck" />
                    </label>
                </Box>
                <Box title="Personality Traits" className="large-box"><textarea data-api-field="personalityTraits" /></Box>
                <Box title="Ideals" className="large-box"><textarea data-api-field="ideals" /></Box>
                <Box title="Bonds" className="large-box"><textarea data-api-field="bonds" /></Box>
                <Box title="Flaws" className="large-box"><textarea data-api-field="flaws" /></Box>
                <Box title="Proficiencies & Languages" className="large-box"><textarea data-api-field="proficienciesAndLanguages" /></Box>
                <Box title="Equipment & Valuables" className="large-box">
                    <textarea aria-label="Equipment and valuables" data-api-field="equipmentAndValuables" />
                </Box>
                <Box title="Septims" className="septims-box">
                    <input aria-label="Septims" data-api-field="septims" />
                </Box>
            </aside>
        </div>

        </fieldset>
        {editable && <button className="sheet-save" type="submit">Save Character</button>}
    </form>;
}
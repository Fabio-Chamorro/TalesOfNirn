import { useState } from "react";

export function NameNormalizer(name) {
    const [normalizedName, setNormalizedName] = name.toLowerCase();
    setNormalizedName(normalizedName.replace(/[^a-z0-9]/gi, ''));
    return normalizedName;
}
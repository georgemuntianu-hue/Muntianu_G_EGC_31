    float wave = 0.5 + 0.5 * sin(
        6.2831853 * (d * uFrequency - uTime * uSpeed * 0.25));

    // Margine dur?, pentru compara?ie:
    // float inside = step(d, uRadius);

    // Margine neted?, cu l??imea controlat? de uSoftness.
    float inside = 1.0 - smoothstep(
        uRadius - uSoftness,
        uRadius + uSoftness,
        d);